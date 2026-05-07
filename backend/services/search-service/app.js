const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.json([
    { from: "Delhi", to: "Mumbai", price: 5000 },
    { from: "Chandigarh", to: "Goa", price: 7000 }
  ]);
});

app.listen(5001, () => console.log("Search service"));