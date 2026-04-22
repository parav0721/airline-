const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  flightId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Flight",
  },
  passengers: {
    type: Number,
    default: 1,
  },
  status: {
    type: String,
    default: "CONFIRMED",
  },
}, { timestamps: true });

module.exports = mongoose.model("Booking", bookingSchema);