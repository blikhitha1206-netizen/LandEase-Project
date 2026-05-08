import React from "react";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">

      <div className="logo">
        LandEase
      </div>

      <div className="nav-links">
        <a href="/">Home</a>
        <a href="/">Lands</a>
        <a href="/">About</a>
        <a href="/">Contact</a>
      </div>

      <button className="nav-btn">
        Login
      </button>

    </nav>
  );
}

export default Navbar;