import React from "react";
import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>Find Your Dream Land 🏡</h1>
        <p>Buy, sell, and explore lands easily on LandEase</p>

        <div className="search-box">
          <input type="text" placeholder="Enter location..." />
          <input type="text" placeholder="Budget (₹)" />
          <button>Search</button>
        </div>
      </div>
    </section>
  );
};

export default Hero;