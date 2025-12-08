import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function Contact() {
  const [formData, setFormData] = React.useState({
    name: "",
    email: "",
    message: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    // Handle form submission here
    alert("Thank you for your message! We will get back to you soon.");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div className="contact-page">
      {/* Header */}
      <Header />

      {/* Hero Section */}
      <section className="contact-hero">
        <div className="container">
          <h1 className="contact-title">Contact Us</h1>
          <p className="contact-subtitle">We'd love to hear from you. Get in touch with us today.</p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="contact-content py-5">
        <div className="container">
          <div className="row gap-4">
            {/* Contact Form */}
            <div className="col-12 col-lg-6">
              <div className="contact-card">
                <h2 className="section-title mb-4">Send us a Message</h2>
                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label htmlFor="name" className="form-label">Full Name</label>
                    <input
                      type="text"
                      className="form-control"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="email" className="form-label">Email Address</label>
                    <input
                      type="email"
                      className="form-control"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="message" className="form-label">Message</label>
                    <textarea
                      className="form-control"
                      id="message"
                      name="message"
                      rows="5"
                      value={formData.message}
                      onChange={handleChange}
                      required
                    ></textarea>
                  </div>
                  <button type="submit" className="cta-btn">Send Message</button>
                </form>
              </div>
            </div>

            {/* Contact Info */}
            <div className="col-12 col-lg-6">
              <div className="contact-card">
                <h2 className="section-title mb-4">Contact Information</h2>

                <div className="contact-info-item mb-4">
                  <h4 className="contact-info-title">Email</h4>
                  <p><a href="mailto:info@perlaazul.com">info@perlaazul.com</a></p>
                </div>

                <div className="contact-info-item mb-4">
                  <h4 className="contact-info-title">Phone</h4>
                  <p><a href="tel:+254727768922">+254727768922</a></p>
                </div>

                <div className="contact-info-item mb-4">
                  <h4 className="contact-info-title">Website</h4>
                  <p><a href="https://www.perlaazul.com" target="_blank" rel="noopener noreferrer">www.perlaazul.com</a></p>
                </div>

                <div className="contact-info-item mb-4">
                  <h4 className="contact-info-title">Location</h4>
                  <p>Nairobi, Kenya</p>
                </div>

                <div className="contact-info-item">
                  <h4 className="contact-info-title">Hours</h4>
                  <p>Monday - Friday: 9:00 AM - 5:00 PM</p>
                  <p>Saturday: 9:00 AM - 1:00 PM</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}
