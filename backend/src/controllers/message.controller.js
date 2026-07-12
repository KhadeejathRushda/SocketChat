const Message = require("../models/message.model");

// GET /messages
const getMessages = async (req, res) => {
  try {
    const messages = await Message.findAll({
      order: [["timestamp", "ASC"]],
    });

    res.status(200).json(messages);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch messages",
      error: error.message,
    });
  }
};

// POST /messages
const sendMessage = async (req, res) => {
  try {
    const { username, message } = req.body;

    if (!username || !message) {
      return res.status(400).json({
        success: false,
        message: "Username and message are required.",
      });
    }

    const newMessage = await Message.create({
      username,
      message,
    });

    // Broadcast message to all connected clients
    const io = req.app.get("io");
    io.emit("newMessage", newMessage);

    res.status(201).json({
      success: true,
      data: newMessage,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to send message",
      error: error.message,
    });
  }
};

module.exports = {
  getMessages,
  sendMessage,
};