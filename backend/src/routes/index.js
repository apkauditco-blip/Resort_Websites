const express = require('express');
const authRoutes = require('./auth.routes');
const bookingRoutes = require('./booking.routes');

const router = express.Router();

// Mount Auth routes on /auth
router.use('/auth', authRoutes);

// Mount Bookings routes on /bookings
router.use('/bookings', bookingRoutes);

// Health check endpoint
router.get('/health', (req, res) => {
  res.status(200).json({ success: true, message: 'Azure Sands API Server is healthy and online.' });
});

module.exports = router;
