require("dotenv").config();

const http = require("http");
const { Server } = require("socket.io");

const app = require("./app");
const sequelize = require("./config/database");

// Register Models
require("./models/message.model");
require("./models/user.model");

const PORT = process.env.PORT || 5000;

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"],
    credentials: true,
  },
});

// Make io available throughout the app
app.set("io", io);

const sendOnlineCount = () => {
  const count = io.engine.clientsCount;

  console.log(`🟢 Online Users: ${count}`);

  io.emit("onlineUsers", count);
};

// Socket.io Connection
io.on("connection", (socket) => {
  console.log(`✅ User Connected: ${socket.id}`);

  // Send updated count to everyone
  sendOnlineCount();

  // Client requests the current online count
  socket.on("getOnlineUsers", () => {
    socket.emit("onlineUsers", io.engine.clientsCount);
  });

  socket.on("disconnect", () => {
    console.log(`❌ User Disconnected: ${socket.id}`);

    setTimeout(() => {
      sendOnlineCount();
    }, 50);
  });
});

// Database Connection
sequelize
  .authenticate()
  .then(async () => {
    console.log("✅ MySQL Connected Successfully");

    await sequelize.sync();

    console.log("✅ Database Synced");

    server.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
      console.log("✅ Socket.io Server Ready");
    });
  })
  .catch((err) => {
    console.error("❌ Database Connection Failed:", err.message);
  });