const Booking = require('../../models/Booking');
const Flight = require('../../models/Flight');
const { bookings: mockBookings, flights: mockFlights } = require('../data/store');
const { successResponse, errorResponse } = require('../utils/helpers');

const isMock = process.env.MOCK_DB === 'true';

/**
 * POST /api/bookings
 * Create a new booking (requires auth)
 */
const createBooking = async (req, res, next) => {
  try {
    const { flightId, passengers = 1 } = req.body;
    const numPassengers = parseInt(passengers);

    if (isMock) {
      // Support both mock id and potential _id field
      const flight = mockFlights.find(f => f.id === flightId || f._id === flightId);
      if (!flight) return errorResponse(res, 'Flight not found.', 404);

      if (flight.seatsAvailable < numPassengers) {
        return errorResponse(res, 'Not enough seats available.', 400);
      }

      // Reduce available seats
      flight.seatsAvailable -= numPassengers;

      const newBooking = {
        _id: `BK-${Date.now()}`,
        userId: req.user.id,
        flightId: { ...flight }, // embed full flight snapshot
        passengers: numPassengers,
        status: 'CONFIRMED',
        createdAt: new Date().toISOString(),
      };
      mockBookings.unshift(newBooking);
      return successResponse(res, { booking: newBooking }, 'Booking confirmed!', 201);
    }

    // Real MongoDB path
    const flight = await Flight.findById(flightId);
    if (!flight) return errorResponse(res, 'Flight not found.', 404);

    if (flight.seatsAvailable < numPassengers) {
      return errorResponse(res, 'Not enough seats available.', 400);
    }

    const newBooking = await Booking.create({
      userId: req.user.id,
      flightId,
      passengers: numPassengers,
      status: 'CONFIRMED',
    });

    // Reduce seat count
    flight.seatsAvailable -= numPassengers;
    await flight.save();

    return successResponse(res, { booking: newBooking }, 'Booking confirmed!', 201);
  } catch (err) {
    next(err);
  }
};

/**
 * GET /api/bookings/my
 * Get all bookings for current user (requires auth)
 */
const getMyBookings = async (req, res, next) => {
  try {
    if (isMock) {
      const userBookings = mockBookings.filter(b => b.userId === req.user.id);
      return successResponse(res, { data: userBookings });
    }

    const bookings = await Booking.find({ userId: req.user.id })
      .populate('flightId')
      .sort({ createdAt: -1 });

    return successResponse(res, { data: bookings });
  } catch (err) {
    next(err);
  }
};

/**
 * DELETE /api/bookings/:id
 * Cancel a booking (requires auth)
 */
const cancelBooking = async (req, res, next) => {
  try {
    if (isMock) {
      const booking = mockBookings.find(b => b._id === req.params.id && b.userId === req.user.id);
      if (!booking) return errorResponse(res, 'Booking not found or unauthorized.', 404);
      if (booking.status === 'CANCELLED') return errorResponse(res, 'Booking is already cancelled.', 400);

      booking.status = 'CANCELLED';

      // Restore seats
      const flight = mockFlights.find(f => f.id === (booking.flightId?.id || booking.flightId));
      if (flight) flight.seatsAvailable += booking.passengers;

      return successResponse(res, { booking }, 'Booking cancelled successfully.');
    }

    const booking = await Booking.findOne({ _id: req.params.id, userId: req.user.id });
    if (!booking) return errorResponse(res, 'Booking not found or unauthorized.', 404);

    if (booking.status === 'CANCELLED') {
      return errorResponse(res, 'Booking is already cancelled.', 400);
    }

    booking.status = 'CANCELLED';
    await booking.save();

    // Restore seats
    const flight = await Flight.findById(booking.flightId);
    if (flight) {
      flight.seatsAvailable += booking.passengers;
      await flight.save();
    }

    return successResponse(res, { booking }, 'Booking cancelled successfully.');
  } catch (err) {
    next(err);
  }
};

module.exports = { createBooking, getMyBookings, cancelBooking };
