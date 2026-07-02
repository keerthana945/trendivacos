import express from 'express';
const router = express.Router();
import {
  createBooking,
  getBookings,
  getBookingById,
  updateBooking,
  cancelBooking,
  getBookingsByUser,
  getAvailableTimeSlots
} from '../controllers/bookingController.js';
import {
  protect,
  admin
} from '../middleware/authMiddleware.js';
// Public routes
router.route('/available-slots').post(getAvailableTimeSlots);
// Admin routes (must come before parameterized routes)
router.route('/all').get(protect, admin, getBookings);
router.route('/:id/status').put(protect, admin, updateBooking);
// Protected routes
router.route('/').post(protect, createBooking).get(protect, getBookingsByUser);
router.route('/:id').get(protect, getBookingById).put(protect, updateBooking);
router.route('/:id/cancel').put(protect, cancelBooking);
export default router;
