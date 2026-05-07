const express = require("express");
const router = express.Router();
const Booking = require("../models/Booking");
const auth = require("../middleware/auth");


// 🔐 CREATE BOOKING
router.post("/", auth, async (req, res) => {
  const booking = new Booking({
    userEmail: req.user.email,
    type: req.body.type,
    details: req.body.details,
    price: req.body.price
  });

  await booking.save();
  res.json({ message: "Booking saved" });
});


// 🔐 GET USER BOOKINGS
router.get("/", auth, async (req, res) => {
  const bookings = await Booking.find({ userEmail: req.user.email });
  res.json(bookings);
});

module.exports = router;