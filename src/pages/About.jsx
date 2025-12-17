import React, { useEffect } from "react";
import Header from "../components/Header";
import Button from "../components/Button"; // ✅ IMPORT BUTTON
import whoAreWeImg from "../assets/images/Who are we image.png";
import ourVisionImg from "../assets/images/Our vision image.png";
import ourMissionImg from "../assets/images/Our mission image.png";
import "./About.css";
import AOS from "aos";
import "aos/dist/aos.css";

export default function About() {
  // ===== INITIALIZE AOS =====
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: "ease-out-cubic",
    });
  }, []);

  return (
    <div className="about-page page-with-header">
      {/* ===== HEADER ===== */}
      <Header />

      {/* ===== HERO SECTION ===== */}
      <section className="about-hero">
        <div className="container">
          <div className="about-hero-frame flash-hover" data-aos="bounce-in">
            <div className="hero-title-wrapper" data-aos="fade-down">
              <h1 className="about-hero-title">
                About Perla Azul Investments Ltd
              </h1>
            </div>

            <div
              className="hero-subtitle-wrapper"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              <p className="about-hero-subtitle">
                Your trusted partner in venture partnerships and property
                brokerage
              </p>
            </div>

            <div
              className="hero-tagline-wrapper"
              data-aos="fade-up"
              data-aos-delay="400"
            >
              <p className="about-hero-tagline">
                Building Partnerships, Creating Value
              </p>
            </div>

            {/* ===== CTA BUTTON (REUSABLE COMPONENT) ===== */}
            <div
              className="about-hero-cta"
              data-aos="zoom-in"
              data-aos-delay="600"
            >
              <Button href="/contact" variant="light" size="md">
                Partner With Us Today
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ===== WHO WE ARE ===== */}
      <section className="about-section py-5" data-aos="fade-up">
        <div className="container">
          <div className="row align-items-center gap-4">
            <div className="col-12 col-md-5" data-aos="fade-right">
              <img
                src={whoAreWeImg}
                alt="Who We Are"
                className="about-img rounded flash-hover"
              />
            </div>
            <div className="col-12 col-md" data-aos="fade-left">
              <h2 className="section-title">Who We Are</h2>
              <p className="about-text">
                Perla Azul Investments Ltd connects local and international
                investors to high-value venture opportunities, property deals,
                and strategic collaborations that deliver long-term,
                sustainable growth.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== OUR VISION ===== */}
      <section className="about-section py-5 bg-light" data-aos="fade-up">
        <div className="container">
          <div className="row align-items-center gap-4">
            <div className="col-12 col-md" data-aos="fade-right">
              <h2 className="section-title">Our Vision</h2>
              <p className="about-text">
                To be a leading investment and property brokerage firm in
                Africa, recognised for integrity, innovation, and results.
              </p>
            </div>
            <div className="col-12 col-md-5" data-aos="fade-left">
              <img
                src={ourVisionImg}
                alt="Our Vision"
                className="about-img rounded flash-hover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ===== OUR MISSION ===== */}
      <section className="about-section py-5" data-aos="fade-up">
        <div className="container">
          <div className="row align-items-center gap-4">
            <div className="col-12 col-md-5" data-aos="fade-right">
              <img
                src={ourMissionImg}
                alt="Our Mission"
                className="about-img rounded flash-hover"
              />
            </div>
            <div className="col-12 col-md" data-aos="fade-left">
              <h2 className="section-title">Our Mission</h2>
              <p className="about-text">
                To empower investors and businesses through strategic
                partnerships and property ventures that promote sustainable
                growth.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
