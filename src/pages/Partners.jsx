import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import Button from "../components/Button"; // ✅ shared button
import "./Partners.css";
import AOS from "aos";
import "aos/dist/aos.css";

export default function Partners() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: "ease-out-cubic",
    });
  }, []);

  const flashCards = [
    {
      id: 1,
      title: "Local Developers & Entrepreneurs",
      text:
        "Builders with traction and ideas ready to scale.\n" +
        "We connect them with the right partners, capital, and guidance.",
    },
    {
      id: 2,
      title: "International Investors",
      text:
        "For investors exploring Kenya’s high-growth sectors.\n" +
        "We provide insight, vetted opportunities, and trusted on-ground support.",
    },
    {
      id: 3,
      title: "Organisations & NGOs",
      text:
        "Long-term partners driving sustainable development.\n" +
        "We support collaboration across infrastructure, real estate, and impact projects.",
    },
  ];

  const bulletPoints = [
    "Strategic opportunity scouting",
    "Deal structuring & negotiation support",
    "Transparent reporting & due diligence guidance",
    "Regulatory support through partner legal firms",
  ];

  const [revealHeader, setRevealHeader] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const container = document.querySelector(".partners-hero-frame");
      if (!container) return;

      const rect = container.getBoundingClientRect();
      setRevealHeader(rect.top <= 80);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="partners-page page-with-header">
      {/* ===== HEADER ===== */}
      <Header hideLink="partners" revealHeader={revealHeader} />

      {/* ===== HERO ===== */}
      <section className="partners-hero">
        <div className="container">
          <div
            className="partners-hero-frame flash-hover"
            data-aos="bounce-in"
          >
            <div className="hero-title-wrapper" data-aos="fade-down">
              <h1 className="partners-hero-title">
                Partnerships & Investment
              </h1>
            </div>

            <div
              className="hero-subtitle-wrapper"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              <p className="partners-hero-subtitle">
                We connect serious investors with grounded opportunities across
                Kenya’s business and property landscape.
              </p>
            </div>

            <div
              className="hero-tagline-wrapper"
              data-aos="fade-up"
              data-aos-delay="400"
            >
              <p className="partners-hero-tagline">
                Where Vision Meets Opportunity
              </p>
            </div>

            {/* ✅ Shared Button */}
            <div className="hero-cta" data-aos="zoom-in" data-aos-delay="600">
              <Button href="/contact" variant="light" size="md">
                Explore Opportunities
              </Button>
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
          <h2 className="section-title" data-aos="bounce-in">
            What We Bring to The Table
          </h2>

          <ul className="bullet-list">
            {bulletPoints.map((point, idx) => (
              <li
                key={idx}
                data-aos="bounce-in"
                data-aos-delay={200 + idx * 150}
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
