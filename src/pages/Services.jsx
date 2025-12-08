import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ventureImg from "../assets/Who are we image.png";
import propertyImg from "../assets/Our vision image.png";
import mergerImg from "../assets/Our mission image.png";

export default function Services() {
  const services = [
    {
      id: 1,
      title: "Venture Partnership",
      description: "We bring entrepreneurs and investors together, helping them find the right fit and grow great ideas into successful ventures",
      image: ventureImg
    },
    {
      id: 2,
      title: "Property Brokerage",
      description: "Whether you're buying, selling, or investing, we help you find properties that feel right for your goals — from homes to commercial spaces.",
      image: propertyImg
    },
    {
      id: 3,
      title: "Mergers & Strategic Collaborations",
      description: "We guide organisations through mergers, acquisitions, and partnerships with care, clarity, and a focus on creating value for everyone involved.",
      image: mergerImg
    }
  ];

  return (
    <div className="services-page">
      {/* Header */}
      <Header />

      {/* Hero / Banner Section */}
      <section className="services-hero">
        <div className="container">
          <div className="services-hero-content">
            <h1 className="services-hero-title">Our Services At Perla Azul Investments ltd</h1>
            <p className="services-hero-subtitle">Your Trusted partner in venture partnership and property brokerage</p>
            <p className="services-hero-tagline">Building Partnerships, Creating Value</p>
            <div className="services-hero-cta">
              <a href="/contact" className="cta-btn">Partner With Us Today</a>
            </div>
          </div>
        </div>
      </section>

      {/* Services Details Section */}
      <section className="services-details py-5">
        <div className="container">
          {services.map((service, index) => (
            <div key={service.id} className={`service-item mb-5 ${index % 2 === 0 ? 'even' : 'odd'}`}>
              <div className="row align-items-center gap-4">
                {index % 2 === 0 ? (
                  <>
                    <div className="col-12 col-md-5">
                      <img 
                        src={service.image} 
                        alt={service.title} 
                        className="service-img rounded"
                      />
                    </div>
                    <div className="col-12 col-md">
                      <h2 className="service-item-title">{service.title}</h2>
                      <p className="service-item-text">{service.description}</p>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="col-12 col-md">
                      <h2 className="service-item-title">{service.title}</h2>
                      <p className="service-item-text">{service.description}</p>
                    </div>
                    <div className="col-12 col-md-5">
                      <img 
                        src={service.image} 
                        alt={service.title} 
                        className="service-img rounded"
                      />
                    </div>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}
