const Booking = require('../models/booking.model');

class BookingRepository {
  async findAll() {
    return Booking.find().sort({ createdAt: -1 });
  }

  async findById(id) {
    return Booking.findById(id);
  }

  async create(bookingData) {
    const booking = new Booking(bookingData);
    return booking.save();
  }

  async updateStatus(id, updateData) {
    return Booking.findByIdAndUpdate(
      id,
      { $set: updateData },
      { new: true, runValidators: true }
    );
  }

  async delete(id) {
    return Booking.findByIdAndDelete(id);
  }
}

module.exports = new BookingRepository();
