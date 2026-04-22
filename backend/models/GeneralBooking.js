const mongoose = require('mongoose');

/**
 * GeneralBooking — stores hotel, train, and homestay bookings
 * (Flight bookings use the separate Booking model)
 */
const generalBookingSchema = new mongoose.Schema({
  userId:    { type: String, required: true },         // JWT user id (string for mock compat)
  type:      { type: String, required: true, enum: ['hotel','train','homestay'] },
  name:      { type: String, required: true },          // hotel/train/homestay name
  date:      { type: String, required: true },          // travel / check-in date (YYYY-MM-DD)
  fareType:  { type: String, default: 'Regular' },
  city:      { type: String },                          // hotel / homestay city
  from:      { type: String },                          // train from
  to:        { type: String },                          // train to
  roomType:  { type: String },                          // hotel / homestay room
  nights:    { type: Number },                          // hotel / homestay nights
  seatNumber:{ type: String },                          // train seat
  price:     { type: Number, default: 0 },              // discounted price paid
  status:    { type: String, default: 'CONFIRMED', enum: ['CONFIRMED','CANCELLED'] },
}, { timestamps: true });

module.exports = mongoose.model('GeneralBooking', generalBookingSchema);
