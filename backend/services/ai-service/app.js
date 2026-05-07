const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/api/ai", (req, res) => {
  res.json({ reply: "Plan: Visit Goa, stay 3 days, enjoy beaches." });
});

app.listen(5005, () => console.log("AI running"));