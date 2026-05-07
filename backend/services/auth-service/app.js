const express = require("express");
const jwt = require("jsonwebtoken");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const users = [];
const SECRET = "secret123";

app.post("/signup", (req, res) => {
  users.push(req.body);
  res.json({ msg: "User created" });
});

app.post("/login", (req, res) => {
  const user = users.find(u => u.email === req.body.email);

  if (!user) return res.status(401).json({ msg: "User not found" });

  const token = jwt.sign({ email: user.email }, SECRET);

  res.json({ token, name: user.name });
});

app.listen(5000, () => console.log("Auth service running"));