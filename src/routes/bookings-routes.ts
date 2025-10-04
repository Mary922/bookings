import express from 'express';
import { createBooking } from '../controllers/bookings-controller';

const router = express.Router();

router.post('/bookings/reserve', createBooking);

export default router;