import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import whoAreWeImg from "../assets/Who are we image.png";
import ourVisionImg from "../assets/Our vision image.png";
import ourMissionImg from "../assets/Our mission image.png";

export default function About() {
  return (
    <div className="about-page">
      {/* Header */}
      <Header />

      {/* Hero / Banner Section */}
      <section className="about-hero">
        <div className="container">
          <div className="about-hero-content">
            <h1 className="about-hero-title">About Perla Azul Investments ltd</h1>
            <p className="about-hero-subtitle">Your Trusted partner in venture partnership and property brokerage</p>
            <p className="about-hero-tagline">Building Partnerships, Creating Value</p>
            <div className="about-hero-cta">
              <a href="#contact" className="cta-btn">Partner With Us Today</a>
            </div>
          </div>
        </div>
      </section>

      {/* Who We Are Section - Inside Hero Background */}
      <section className="about-hero" style={{ paddingTop: '2rem', paddingBottom: '4rem' }}>
        <div className="container">
          <div className="row align-items-center gap-4">
            <div className="col-12 col-md-5">
              <img 
                src={whoAreWeImg} 
                alt="Who We Are" 
                className="about-img rounded"
              />
            </div>
            <div className="col-12 col-md">
              <h2 className="section-title" style={{ color: 'white' }}>Who We Are</h2>
              <p className="about-text" style={{ color: '#e0e0e0' }}>
                Perla Azul Investments Ltd connects local and international investors to high-value venture opportunities, property deals, and strategic collaborations that deliver long-term, sustainable growth.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Vision Section */}
      <section className="about-section our-vision py-5 bg-light">
        <div className="container">
          <div className="row align-items-center gap-4">
            <div className="col-12 col-md">
              <h2 className="section-title">Our Vision</h2>
              <p className="about-text">
                To be a leading investment and property brokerage firm in Africa, recognised for integrity, innovation and results
              </p>
            </div>
            <div className="col-12 col-md-5">
              <img 
                src={ourVisionImg} 
                alt="Our Vision" 
                className="about-img rounded"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Mission Section */}
      <section className="about-section our-mission py-5">
        <div className="container">
          <div className="row align-items-center gap-4">
            <div className="col-12 col-md-5">
              <img 
                src={ourMissionImg} 
                alt="Our Mission" 
                className="about-img rounded"
              />
            </div>
            <div className="col-12 col-md">
              <h2 className="section-title">Our Mission</h2>
              <p className="about-text">
                To empower investors and businesses through strategic partnerships and property ventures that promote sustainable growth
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}
