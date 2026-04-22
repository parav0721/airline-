const express = require('express');
const router = express.Router();
const { createBooking, getMyBookings, cancelBooking } = require('../controllers/bookingController');
const { authenticate } = require('../middleware/auth');

// All booking routes require authentication
router.use(authenticate);

// POST   /api/bookings       — create booking
router.post('/', createBooking);

// GET    /api/bookings       — get user's bookings
router.get('/my', getMyBookings);

// DELETE /api/bookings/:id   — cancel booking
router.delete('/:id', cancelBooking);

module.exports = router;
