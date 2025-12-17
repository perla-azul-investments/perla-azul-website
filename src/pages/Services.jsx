import React, { useEffect } from "react";
import Header from "../components/Header";
import Button from "../components/Button"; // ✅ shared button
import ventureImg from "../assets/images/venture-partnership.png";
import propertyImg from "../assets/images/property-brokerage.png";
import mergerImg from "../assets/images/mergers-collaboration.png";
import "./Services.css";
import AOS from "aos";
import "aos/dist/aos.css";

export default function Services() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: "ease-out-cubic",
    });
  }, []);

  const services = [
    {
      id: 1,
      title: "Venture Partnership",
      description:
        "We bring entrepreneurs and investors together, helping them find the right fit and grow great ideas into successful ventures.",
      image: ventureImg,
    },
    {
      id: 2,
      title: "Property Brokerage",
      description:
        "Whether you're buying, selling, or investing, we help you find properties that align with your goals, from residential to commercial spaces.",
      image: propertyImg,
    },
    {
      id: 3,
      title: "Mergers & Strategic Collaborations",
      description:
        "We guide organisations through mergers, acquisitions, and partnerships with clarity, trust, and a focus on long-term value.",
      image: mergerImg,
    },
  ];

  return (
    <div className="services-page page-with-header">
      {/* ===== HEADER ===== */}
      <Header hideLink="services" />

      {/* ===== HERO SECTION ===== */}
      <section className="services-hero">
        <div className="container">
          <div className="services-hero-frame flash-hover" data-aos="bounce-in">
            <div className="hero-title-wrapper" data-aos="fade-down">
              <h1 className="about-hero-title">
                Our Services at Perla Azul Investments Ltd
              </h1>
            </div>
            <div className="hero-subtitle-wrapper" data-aos="fade-up" data-aos-delay="200">
              <p className="about-hero-subtitle">
                Your trusted partner in venture partnerships and property brokerage
              </p>
            </div>
            <div className="hero-tagline-wrapper" data-aos="fade-up" data-aos-delay="400">
              <p className="about-hero-tagline">
                Building Partnerships, Creating Value
              </p>
            </div>

            {/* ✅ Shared Button */}
            <div className="about-hero-cta" data-aos="zoom-in" data-aos-delay="600">
              <Button href="/contact" variant="light" size="md">
                Partner With Us Today
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ===== SERVICES SECTIONS / CARDS ===== */}
      {services.map((service, index) => (
        <section
          key={service.id}
          className={`about-section py-5 ${index % 2 !== 0 ? "bg-light" : ""}`}
        >
          <div className="container">
            <div className="row align-items-center gap-4">
              {/* IMAGE */}
              <div
                className={`col-12 col-md-5 ${index % 2 !== 0 ? "order-md-2" : ""}`}
                data-aos="fade-right"
                data-aos-offset="200"
                data-aos-delay={index * 200}
              >
                <img
                  src={service.image}
                  alt={service.title}
                  className="about-img rounded flash-hover"
                />
              </div>

              {/* TEXT */}
              <div
                className="col-12 col-md"
                data-aos="fade-left"
                data-aos-offset="200"
                data-aos-delay={index * 300}
              >
                <h2 className="section-title">{service.title}</h2>
                <p className="about-text">{service.description}</p>
              </div>
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}
