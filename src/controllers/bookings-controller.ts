import { Request, Response } from "express";
import { bookSeat } from "../modules/booking";



export const createBooking = async (req: Request, res: Response) => {

    const { eventId, userId } = req.body;


    try {
        // овербукинга не произойдёт только при условии, если единственной точкой букинга будет метод bookSeat.
        // если в таблицу bookings в момент транзакции попадёт новая запись, то возможна ситуация с бронированием 
        // несуществующего места
        const booking = await bookSeat(eventId, userId);
        res.status(201).json({
            success: true,
            booking,
        });
    } catch (err: any) {

        if (err.message === 'Sold out') {
            return res.status(409).json({ success: false, error: 'Sold out' });
        }
        if (err.message === 'User already booked') {
            return res.status(409).json({ success: false, error: 'Already booked' });
        }
        if (err.message === 'Please retry') {
            return res.status(503).json({ success: false, error: 'Please retry' });
        }
        
        console.error(err);
        return res.status(500).json({ success: false, error: 'Internal error' });
    }

}