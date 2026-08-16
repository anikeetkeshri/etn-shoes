import React from "react";
// import heroall from "./images/heroall.png";
import shopreal from "./images/shopreal.jpg"
import { FaArrowRight } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const Hero = () => {

  const navigate = useNavigate();

  return (
    <section className="hero">

      {/* Left Side */}

      <div className="hero-left">

        <span className="hero-tag">
          PREMIUM FOOTWEAR • BAGS • ACCESSORIES
        </span>

        <h1>
          EVERY <span>STEP.</span>
          <br />
          EVERY STYLE.
        </h1>

        <p>
          Discover premium footwear, bags and accessories
          crafted for comfort, confidence and everyday style.
        </p>

        <button className="hero-btn" onClick={() => navigate("/shop")}>
          Explore Collection
          <FaArrowRight />
        </button>

        {/* Brand Trust */}

        <div className="hero-stats">

          <div className="stat">
            <h2>25+</h2>
            <span>Years</span>
          </div>

          <div className="stat">
            <h2>20K+</h2>
            <span>Happy Customers</span>
          </div>

          <div className="stat">
            <h2>500+</h2>
            <span>Products</span>
          </div>

        </div>

      </div>

      {/* Right Side */}

      <div className="hero-right">

        <div className="hero-circle"></div>

        <img src={shopreal} alt="ETN Products" />

      </div>

    </section>
  );
};

export default Hero;