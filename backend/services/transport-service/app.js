const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

app.get("/api/transport", (req, res) => {
  res.json([
    { type: "Bus", from: "Delhi", to: "Chandigarh", price: 800 },
    { type: "Cab", from: "Delhi", to: "Agra", price: 2500 }
  ]);
});

app.listen(5004, () => console.log("Transport running"));