import { sequelize } from "../connection.js";
import { initBookingsModel } from "../models/bookings.model.js";
import { EventModel, initEventsModel } from "../models/events.model.js";

async function seedEvents() {
    try {
        initEventsModel(sequelize);
        initBookingsModel(sequelize);
        await sequelize.sync({force: true});

        const initialEvents = [
            {
                name: 'Концерт классической музыки',
                total_seats: 150
            },
            {
                name: 'Воркшоп по веб-разработке',
                total_seats: 30
            },
            {
                name: 'Выставка современного искусства',
                total_seats: 80
            },
            {
                name: 'Мастер-класс по кулинарии',
                total_seats: 25
            },
            {
                name: 'Киберспортивный турнир',
                total_seats: 100
            },
            {
                name: 'Поэтический вечер',
                total_seats: 50
            },
            {
                name: 'Бизнес-конференция',
                total_seats: 200
            },
            {
                name: 'Йога на открытом воздухе',
                total_seats: 40
            },
            {
                name: 'Кинопоказ под открытым небом',
                total_seats: 120
            },
            {
                name: 'Научный фестиваль',
                total_seats: 300
            },
            {
                name: 'Танцевальный мастер-класс',
                total_seats: 35
            },
            {
                name: 'Фотография для начинающих',
                total_seats: 20
            },
            {
                name: 'Рок-концерт',
                total_seats: 500
            },
            {
                name: 'Литературный клуб',
                total_seats: 15
            },
            {
                name: 'Спортивный марафон',
                total_seats: 1000
            },
            {
                name: 'Театральная постановка',
                total_seats: 120
            },
            {
                name: 'IT-хакатон',
                total_seats: 80
            },
            {
                name: 'Фестиваль еды',
                total_seats: 250
            },
            {
                name: 'Астрономические наблюдения',
                total_seats: 60
            },
            {
                name: 'Благотворительный аукцион',
                total_seats: 75
            }
        ];

        await EventModel.bulkCreate(initialEvents);
        console.log('События успешно созданы.');

    } catch (error) {
        console.error('Ошибка при создании событий:', error);
    } finally {
        await sequelize.close();
    }
}
seedEvents();
