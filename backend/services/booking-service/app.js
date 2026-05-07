const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const Booking = require("./models/Booking");
const auth = require("./middleware/auth");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/bookingDB");

// CREATE BOOKING
app.post("/book", auth, async (req, res) => {
  const booking = new Booking({
    email: req.user.email,
    ...req.body
  });

  await booking.save();
  res.json({ msg: "Booked successfully" });
});

// GET BOOKINGS
app.get("/bookings", auth, async (req, res) => {
  const data = await Booking.find({ email: req.user.email });
  res.json(data);
});

app.listen(5001, () => console.log("Booking service running"));