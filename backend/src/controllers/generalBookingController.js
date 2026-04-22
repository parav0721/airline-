const GeneralBooking = require('../../models/GeneralBooking');
const { generalBookings: mockGeneralBookings } = require('../data/store');
const { successResponse, errorResponse } = require('../utils/helpers');

const isMock = process.env.MOCK_DB === 'true';

/**
 * POST /api/general-bookings
 * Create hotel / train / homestay booking
 */
const createGeneralBooking = async (req, res, next) => {
  try {
    const { type, name, date, fareType, city, from, to, roomType, nights, seatNumber, price } = req.body;

    if (!type || !name || !date) {
      return errorResponse(res, 'type, name, and date are required.', 400);
    }

    if (isMock) {
      const newBooking = {
        _id: `GBK-${Date.now()}`,
        userId: req.user.id,
        type, name, date,
        fareType: fareType || 'Regular',
        city: city || null,
        from: from || null,
        to: to || null,
        roomType: roomType || null,
        nights: nights || null,
        seatNumber: seatNumber || null,
        price: price || 0,
        status: 'CONFIRMED',
        createdAt: new Date().toISOString(),
      };
      mockGeneralBookings.unshift(newBooking);
      return successResponse(res, { booking: newBooking }, 'Booking confirmed!', 201);
    }

    const newBooking = await GeneralBooking.create({
      userId: req.user.id,
      type, name, date,
      fareType: fareType || 'Regular',
      city, from, to, roomType,
      nights: nights || null,
      seatNumber: seatNumber || null,
      price: price || 0,
      status: 'CONFIRMED',
    });

    return successResponse(res, { booking: newBooking }, 'Booking confirmed!', 201);
  } catch (err) {
    next(err);
  }
};

/**
 * GET /api/general-bookings/my
 * Get all hotel/train/homestay bookings for the logged-in user
 */
const getMyGeneralBookings = async (req, res, next) => {
  try {
    if (isMock) {
      const userBookings = mockGeneralBookings.filter(b => b.userId === req.user.id);
      return successResponse(res, { data: userBookings });
    }

    const bookings = await GeneralBooking.find({ userId: req.user.id }).sort({ createdAt: -1 });
    return successResponse(res, { data: bookings });
  } catch (err) {
    next(err);
  }
};

/**
 * DELETE /api/general-bookings/:id
 * Cancel a general booking
 */
const cancelGeneralBooking = async (req, res, next) => {
  try {
    if (isMock) {
      const booking = mockGeneralBookings.find(
        b => b._id === req.params.id && b.userId === req.user.id
      );
      if (!booking) return errorResponse(res, 'Booking not found or unauthorized.', 404);
      if (booking.status === 'CANCELLED') return errorResponse(res, 'Already cancelled.', 400);
      booking.status = 'CANCELLED';
      return successResponse(res, { booking }, 'Booking cancelled successfully.');
    }

    const booking = await GeneralBooking.findOne({ _id: req.params.id, userId: req.user.id });
    if (!booking) return errorResponse(res, 'Booking not found or unauthorized.', 404);
    if (booking.status === 'CANCELLED') return errorResponse(res, 'Already cancelled.', 400);

    booking.status = 'CANCELLED';
    await booking.save();
    return successResponse(res, { booking }, 'Booking cancelled successfully.');
  } catch (err) {
    next(err);
  }
};

module.exports = { createGeneralBooking, getMyGeneralBookings, cancelGeneralBooking };
