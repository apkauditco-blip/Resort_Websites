const express = require('express');
const bookingController = require('../controllers/booking.controller');
const validate = require('../middlewares/validation.middleware');
const bookingValidation = require('../validations/booking.validation');
const { protect, restrictTo } = require('../middlewares/auth.middleware');

const router = express.Router();

// Public: Submit a booking/inquiry
router.post('/', validate(bookingValidation.create), bookingController.createBooking);

// Protected: Get all bookings (Clearance: admin, staff)
router.get('/', protect, restrictTo('admin', 'staff'), bookingController.getAllBookings);

// Protected: Get booking details by ID
router.get('/:id', protect, bookingController.getBookingById);

// Protected: Update booking/payment status (Clearance: admin)
router.patch('/:id', protect, restrictTo('admin'), validate(bookingValidation.updateStatus), bookingController.updateBookingStatus);

// Protected: Delete reservation record (Clearance: admin)
router.delete('/:id', protect, restrictTo('admin'), bookingController.deleteBooking);

module.exports = router;
