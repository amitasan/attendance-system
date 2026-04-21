import React from "react";

function Navbar() {
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userId");
    window.location.href = "/";
  };

  return (
    <div style={{
      background: "#333",
      color: "white",
      padding: "10px",
      display: "flex",
      justifyContent: "space-between"
    }}>
      <h3>Attendance System</h3>
      <button onClick={logout} style={{ cursor: "pointer" }}>
        Logout
      </button>
    </div>
  );
}

export default Navbar;