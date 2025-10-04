import { sequelize } from "../database/connection";
import { EventModel } from "../database/models/events.model";
import { BookingModel } from "../database/models/bookings.model";


export async function bookSeat(eventId: number, userId: string) {
    return sequelize.transaction(
        {
            //repeatable read по умолчанию в innodb
        },
        async (t) => {
            // 1) лочим событие: последовательность по одному eventId
            const event = await EventModel.findByPk(eventId, {
                transaction: t,
                lock: t.LOCK.UPDATE,
            });

            if (!event) throw new Error('Event not found');


            const already = await BookingModel.findOne({
                where: {
                    event_id: eventId,
                    user_id: userId
                },
                transaction: t,
                lock: t.LOCK.SHARE, // на всякий случай защитим от изменений
            });

            if (already) throw new Error('User already booked');


            //лок на запись строки в events гарантирует, что все транзакции будут висеть в очереди до снятия лока, 
            //поэтому результат выборки всегда будет предсказуемым
            const taken = await BookingModel.count({ where: { event_id: eventId }, transaction: t });

            if (taken >= event.total_seats) {
                throw new Error('Sold out');
            }


            //уникальный индекс дополнительно исключи повторы
            const booking = await BookingModel.create({ event_id: eventId, user_id: userId }, { transaction: t });
            return booking;
        }
    ).catch((err: any) => {

        // если вдруг словили исключение с уникальным индексом
        if (err?.name === 'SequelizeUniqueConstraintError' || err?.original?.errno === 1062) {
            throw new Error('User already booked');
        }

        // обработаем дедлоки и таймауты
        if (err?.original?.errno === 1213 ||
            err?.original?.errno === 1205) {
            throw new Error('Please retry');
        }
        
        throw err;
    });
}