const express = require("express");
const cors = require("cors");
const { createProxyMiddleware } = require("http-proxy-middleware");

const app = express();
app.use(cors());

// routes
app.use("/api/auth", createProxyMiddleware({ target: "http://localhost:5000", changeOrigin: true }));
app.use("/api/booking", createProxyMiddleware({ target: "http://localhost:5001", changeOrigin: true }));
app.use("/api/flights", createProxyMiddleware({ target: "http://localhost:5002", changeOrigin: true }));
app.use("/api/hotels", createProxyMiddleware({ target: "http://localhost:5003", changeOrigin: true }));
app.use("/api/transport", createProxyMiddleware({ target: "http://localhost:5004", changeOrigin: true }));
app.use("/api/ai", createProxyMiddleware({ target: "http://localhost:5005", changeOrigin: true }));

app.listen(4000, () => console.log("API Gateway running on 4000"));