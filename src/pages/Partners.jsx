import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import "./Partners.css";
import AOS from "aos";
import "aos/dist/aos.css";

export default function Partners() {
  // ===== INITIALIZE AOS =====
  useEffect(() => {
    AOS.init({
      duration: 1000, // smooth duration for animations
      once: true,     // only animate once
      easing: "ease-out-cubic"
    });
  }, []);

  // ===== FLASH CARDS DATA =====
  const flashCards = [
    {
      id: 1,
      title: "Local Developers & Entrepreneurs",
      text: "Builders with traction and ideas ready to scale.\nWe connect them with the right partners, capital, and guidance."
    },
    {
      id: 2,
      title: "International Investors",
      text: "For investors exploring Kenya’s high-growth sectors.\nWe provide insight, vetted opportunities, and trusted on-ground support."
    },
    {
      id: 3,
      title: "Organisations & NGOs",
      text: "Long-term partners driving sustainable development.\nWe support collaboration across infrastructure, real estate, and impact projects."
    }
  ];

  // ===== WHAT WE BRING BULLETS =====
  const bulletPoints = [
    "Strategic opportunity scouting",
    "Deal structuring & negotiation support",
    "Transparent reporting & due diligence guidance",
    "Regulatory support through partner legal firms"
  ];

  // ===== STATE TO TRACK SCROLL FOR HEADER REVEAL =====
  const [revealHeader, setRevealHeader] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const container = document.querySelector(".partners-hero-frame");
      if (!container) return;

      const rect = container.getBoundingClientRect();
      // Show header only after top of container is in viewport
      if (rect.top <= 80) setRevealHeader(true);
      else setRevealHeader(false);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="partners-page page-with-header">

      {/* ===== HEADER ===== */}
      <Header hideLink="partners" revealHeader={revealHeader} />

      {/* ===== HERO SECTION ===== */}
      <section className="partners-hero">
        <div className="container">
          <div
            className="partners-hero-frame flash-hover" // bounce hover effect
            data-aos="bounce-in"
            data-aos-duration="1200"
          >
            {/* Hero title */}
            <div className="hero-title-wrapper" data-aos="fade-down" data-aos-delay="0">
              <h1 className="partners-hero-title">
                Partnerships & Investment
              </h1>
            </div>

            {/* Hero subtitle */}
            <div className="hero-subtitle-wrapper" data-aos="fade-up" data-aos-delay="200">
              <p className="partners-hero-subtitle">
                We connect serious investors with grounded opportunities across Kenya’s business and property landscape.
                Built on transparency, strategy, and relationships that last.
              </p>
            </div>

            {/* Hero tagline */}
            <div className="hero-tagline-wrapper" data-aos="fade-up" data-aos-delay="400">
              <p className="partners-hero-tagline">Where Vision Meets Opportunity</p>
            </div>

            {/* CTA Button */}
            <div className="hero-cta" data-aos="zoom-in" data-aos-delay="600">
              <a href="/contact" className="cta-btn">Explore Opportunities</a>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FLASH CARDS ===== */}
      <section className="flash-cards-section">
        <div className="container">
          {flashCards.map((card, index) => (
            <div
              key={card.id}
              className="flash-card"
              data-aos="fade-right"
              data-aos-offset="200"
              data-aos-delay={index * 200}
            >
              <h3 className="flash-card-title">{card.title}</h3>
              <p className="flash-card-text">{card.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== WHAT WE BRING ===== */}
      <section className="what-we-bring flash-hover">
        <div className="container">
          <h2 className="section-title" data-aos="bounce-in" data-aos-delay="0">
            What We Bring to The Table
          </h2>

          <ul className="bullet-list">
            {bulletPoints.map((point, idx) => (
              <li
                key={idx}
                data-aos="bounce-in"
                data-aos-delay={200 + idx * 200} // stagger bullets
              >
                {point}
              </li>
            ))}
          </ul>
        </div>
      </section>

    </div>
  );
}
