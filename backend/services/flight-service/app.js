const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

app.get("/api/flights", (req, res) => {
  res.json([
    { from: "Delhi", to: "Mumbai", price: 5000 },
    { from: "Chandigarh", to: "Goa", price: 7000 }
  ]);
});

app.listen(5002, () => console.log("Flight running"));