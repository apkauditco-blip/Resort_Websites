const bookingService = require('../services/booking.service');
const catchAsync = require('../utils/catchAsync');

class BookingController {
  createBooking = catchAsync(async (req, res) => {
    const booking = await bookingService.createBooking(req.body);
    return res.status(201).json({
      success: true,
      message: 'Booking created successfully.',
      data: booking,
    });
  });

  getAllBookings = catchAsync(async (req, res) => {
    const bookings = await bookingService.getAllBookings();
    return res.status(200).json({
      success: true,
      data: bookings,
    });
  });

  getBookingById = catchAsync(async (req, res) => {
    const { id } = req.params;
    const booking = await bookingService.getBookingById(id);
    return res.status(200).json({
      success: true,
      data: booking,
    });
  });

  updateBookingStatus = catchAsync(async (req, res) => {
    const { id } = req.params;
    const booking = await bookingService.updateBookingStatus(id, req.body);
    return res.status(200).json({
      success: true,
      message: 'Booking status updated successfully.',
      data: booking,
    });
  });

  deleteBooking = catchAsync(async (req, res) => {
    const { id } = req.params;
    await bookingService.deleteBooking(id);
    return res.status(200).json({
      success: true,
      message: 'Booking deleted successfully.',
    });
  });
}

module.exports = new BookingController();
