import React from "react";

import Navbar from "../components/common/Navbar";

import "./Home.css";

function Home() {
  return (
    <div className="home">

      <Navbar />

      <section className="hero">

        <div className="overlay"></div>

        <div className="hero-content">

          <h1>
            Find Your Perfect Land Without Middlemen
          </h1>

          <p>
            Buy, Sell and Manage Lands Easily with LandEase
          </p>

          <div className="hero-buttons">

            <button className="explore-btn">
              Explore Lands
            </button>

            <button className="sell-btn">
              Sell Your Land
            </button>

          </div>

        </div>

      </section>

    </div>
  );
}

export default Home;