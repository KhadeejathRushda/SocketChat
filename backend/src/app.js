const express = require("express");
const cors = require("cors");

const messageRoutes = require("./routes/message.routes");
const userRoutes = require("./routes/user.routes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Health Check
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "SocketChat Backend is Running 🚀",
  });
});

// API Routes
app.use("/api", messageRoutes);
app.use("/api", userRoutes);

module.exports = app;