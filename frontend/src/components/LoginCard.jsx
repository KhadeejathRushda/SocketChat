import { useState } from "react";
import axios from "axios";

function LoginCard({ onJoin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async () => {
    try {
      await axios.post("http://localhost:5000/api/register", {
        username,
        password,
      });

      alert("Registration Successful! Please Login.");
    } catch (error) {
      alert(error.response?.data?.message || "Registration Failed");
    }
  };

  const handleLogin = async () => {
    try {
      const response = await axios.post("http://localhost:5000/api/login", {
        username,
        password,
      });

      onJoin(response.data.data.username);
    } catch (error) {
      alert(error.response?.data?.message || "Login Failed");
    }
  };

  return (
    <div className="login-card">
      <h2>Welcome to SocketChat</h2>
      <p>Login or Register to continue</p>

      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={handleLogin}>Login</button>

      <button
        onClick={handleRegister}
        style={{ marginTop: "12px", background: "#91B8DE" }}
      >
        Register
      </button>
    </div>
  );
}

export default LoginCard;