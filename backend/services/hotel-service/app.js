const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

app.get("/api/hotels", (req, res) => {
  res.json([
    { name: "Taj Hotel", location: "Mumbai", price: 8000 },
    { name: "Leela Palace", location: "Delhi", price: 9500 }
  ]);
});

app.listen(5003, () => console.log("Hotel running"));