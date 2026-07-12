import { useEffect, useRef, useState } from "react";
import socket from "../socket";
import { getMessages } from "../services/api";
import MessageInput from "./MessageInput";

function ChatWindow({ username }) {
  const [messages, setMessages] = useState([]);
  const [onlineUsers, setOnlineUsers] = useState(0);

  const messagesEndRef = useRef(null);

  const fetchMessages = async () => {
    try {
      const response = await getMessages();
      setMessages(response.data);
    } catch (error) {
      console.error("Failed to fetch messages:", error);
    }
  };

  useEffect(() => {
    fetchMessages();

    if (!socket.connected) {
      socket.connect();
    }

    const handleNewMessage = (newMessage) => {
      setMessages((prev) => [...prev, newMessage]);
    };

    const handleOnlineUsers = (count) => {
      console.log("🟢 Online Users:", count);
      setOnlineUsers(count);
    };

    socket.on("newMessage", handleNewMessage);
    socket.on("onlineUsers", handleOnlineUsers);

    // Request the latest online user count
    socket.emit("getOnlineUsers");

    return () => {
      socket.off("newMessage", handleNewMessage);
      socket.off("onlineUsers", handleOnlineUsers);
    };
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  return (
    <div className="chat-container">
      <div className="chat-header">
        <div>
          <h2>💬 General Chat</h2>
          <p>🟢 {onlineUsers} Online</p>
        </div>
      </div>

      <div className="messages-container">
        {messages.length === 0 ? (
          <p style={{ textAlign: "center", color: "#6b7280" }}>
            No messages yet.
          </p>
        ) : (
          <>
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`message ${
                  msg.username === username ? "sent" : "received"
                }`}
              >
                <div className="message-top">
                  <span className="username">
                    {msg.username === username ? "You" : msg.username}
                  </span>

                  <span className="time">
                    {new Date(msg.timestamp).toLocaleTimeString("en-IN", {
                      timeZone: "Asia/Kolkata",
                      hour: "2-digit",
                      minute: "2-digit",
                      hour12: true,
                    })}
                  </span>
                </div>

                <div className="bubble">{msg.message}</div>
              </div>
            ))}

            <div ref={messagesEndRef} />
          </>
        )}
      </div>

      <MessageInput
        username={username}
        onMessageSent={() => {}}
      />
    </div>
  );
}

export default ChatWindow;