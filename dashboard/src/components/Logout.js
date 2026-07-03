import React, { useState } from "react";
import "../index.css";

const Logout = () => {
  const [open, setOpen] = useState(false);

  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    window.location.href = "http://localhost:3000/signin";
  };

  return (
    <div className="user-menu">
      <div
        className="user-profile"
        onClick={() => setOpen(!open)}
      >
        <div className="user-avatar">
          {user?.name ? user.name.charAt(0).toUpperCase() : "U"}
        </div>

        <span className="user-name">
          {user?.name || "USER"}
        </span>

        <span className="arrow">&#9662;</span>
      </div>

      {open && (
        <div className="logout-dropdown">

    <button> My Profile</button>

    <button> My Account</button>

    <button> My Orders</button>

    <button> Funds</button>

    <button> Settings</button>

    <button> Help & Support</button>

    <button
      className="logout-btn"
      onClick={handleLogout}
    >  Logout
    </button>

  </div>
)}
    </div>
  );
};

export default Logout;