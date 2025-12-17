import React, { useEffect, useState } from "react";
import skylineImg from "../assets/images/Nairobi skyline image.png";
import "./Hero.css";

export default function Hero() {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    // Slight delay after header fades in
    setTimeout(() => setAnimate(true), 400);
  }, []);

  return (
    <section
      className={`hero-section ${animate ? "fade-slide" : ""}`}
      style={{ backgroundImage: `url(${skylineImg})` }}
    >
      <div className="hero-overlay" />

      <div className="container-fluid hero-container">
        <div className="row">

          {/* LEFT COLUMN */}
          <div className="col-12 col-lg-6 hero-left">
            <p className="hero-description">
              Perla Azul Investments Ltd connects local and international investors 
              to high-value venture opportunities, property deals, and strategic 
              collaborations that deliver long-term, sustainable growth.
            </p>
            <p className="hero-tagline">
              Trusted insights. Global reach. Transparent partnerships.
            </p>
          </div>

          {/* RIGHT COLUMN */}
          <div className="col-12 col-lg-6 hero-right">
            <h1 className="hero-title">
              Empowering Growth Through Strategic Partnerships &amp; Property Investments
            </h1>
            <div className="cta-wrapper">
              <a href="#contact" className="cta-btn">
                Partner With Us Today
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
