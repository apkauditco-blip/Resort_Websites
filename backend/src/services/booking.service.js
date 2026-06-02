const bookingRepository = require('../repositories/booking.repository');

class BookingService {
  // Simple pricing mapper based on rooms
  calculatePrice(roomType, checkIn, checkOut, guests) {
    const prices = {
      villa: 450,
      suite: 320,
      cottage: 220,
      general: 0,
    };
    
    const pricePerNight = prices[roomType] || 0;
    if (pricePerNight === 0) return 0;

    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const timeDiff = end.getTime() - start.getTime();
    const nights = Math.max(1, Math.ceil(timeDiff / (1000 * 3600 * 24)));

    return pricePerNight * nights;
  }

  async createBooking(bookingData) {
    const totalPrice = this.calculatePrice(
      bookingData.roomType,
      bookingData.checkIn,
      bookingData.checkOut,
      bookingData.guests
    );

    const booking = await bookingRepository.create({
      ...bookingData,
      totalPrice,
    });

    return booking;
  }

  async getAllBookings() {
    return bookingRepository.findAll();
  }

  async getBookingById(id) {
    const booking = await bookingRepository.findById(id);
    if (!booking) {
      throw new Error('Booking record not found.');
    }
    return booking;
  }

  async updateBookingStatus(id, updateData) {
    const booking = await bookingRepository.findById(id);
    if (!booking) {
      throw new Error('Booking record not found.');
    }
    return bookingRepository.updateStatus(id, updateData);
  }

  async deleteBooking(id) {
    const booking = await bookingRepository.findById(id);
    if (!booking) {
      throw new Error('Booking record not found.');
    }
    return bookingRepository.delete(id);
  }
}

module.exports = new BookingService();
