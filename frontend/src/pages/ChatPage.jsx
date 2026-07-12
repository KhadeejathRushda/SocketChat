import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import LoginCard from "../components/LoginCard";
import ChatWindow from "../components/ChatWindow";
import socket from "../socket";

function ChatPage() {
  const [username, setUsername] = useState("");

  // Restore login for the current browser tab only
  useEffect(() => {
    const savedUser = sessionStorage.getItem("username");

    if (savedUser) {
      setUsername(savedUser);
    }
  }, []);

  // Save username for the current browser tab
  const handleJoin = (name) => {
    sessionStorage.setItem("username", name);

    // Reconnect socket if it was disconnected
    if (!socket.connected) {
      socket.connect();
    }

    setUsername(name);
  };

  // Logout
  const handleLogout = () => {
    // Disconnect socket immediately
    socket.disconnect();

    sessionStorage.removeItem("username");
    setUsername("");
  };

  return (
    <>
      <Navbar
        username={username}
        onLogout={handleLogout}
      />

      {!username ? (
        <LoginCard onJoin={handleJoin} />
      ) : (
        <ChatWindow username={username} />
      )}
    </>
  );
}

export default ChatPage;