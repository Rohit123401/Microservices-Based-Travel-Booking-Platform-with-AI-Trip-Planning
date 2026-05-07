const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  email: String,
  type: String,
  details: Object,
  price: Number
});

module.exports = mongoose.model("Booking", bookingSchema);