function Navbar({ username, onLogout }) {
  return (
    <header className="navbar">
      <div>
        <h1>💬 SocketChat</h1>
        <p>Real-Time Chat Application</p>
      </div>

      {username && (
        <div className="navbar-right">
          <span style={{ marginRight: "15px", fontWeight: "600" }}>
            👋 {username}
          </span>

          <button
            onClick={onLogout}
            style={{
              padding: "8px 16px",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              background: "#ef4444",
              color: "#fff",
              fontWeight: "600",
            }}
          >
            Logout
          </button>
        </div>
      )}
    </header>
  );
}

export default Navbar;