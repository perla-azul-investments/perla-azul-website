import React from "react";
import Header from "../components/Header";
import "./Contact.css";

// ===== ICON IMPORTS =====
import clockIcon from "../assets/icons/Clock--Streamline-Lucide 1.png";
import globeIcon from "../assets/icons/Mail image.png";
import locationIcon from "../assets/icons/location-dot-solid-full 1.png";
import mailIcon from "../assets/icons/Mail image.png";
import phoneIcon from "../assets/icons/phone-solid-full 1.png";

export default function Contact() {
  return (
    <>
      {/* ===== SITE HEADER ===== */}
      <Header />

      {/* ================= HERO SECTION ================= */}
      <section className="contact-hero container">
        <h1 className="contact-title">We're Here To Help</h1>
        <p className="contact-subtext">
          Our customer support team is available to answer all your questions:
        </p>

        {/* ===== CALL TO ACTION BUTTONS ===== */}
        <div className="contact-cta">
          <button className="cta-btn">
            <img src={phoneIcon} alt="Call" className="icon-btn" />
            Call Us
          </button>

          <button className="cta-btn outline">
            <img src={globeIcon} alt="Message" className="icon-btn" />
            Send Message
          </button>
        </div>
      </section>

      {/* ================= SECTION TITLE ================= */}
      <section className="get-in-touch">
        <h2>Get In Touch</h2>
      </section>

      {/* ================= MAIN CONTENT ================= */}
      <section className="contact-content container">
        {/* ========== CONTACT INFO CARD ========== */}
        <div className="contact-card">
          {/* Address */}
          <div className="info-item">
            <img src={locationIcon} alt="Location" className="info-icon" />
            <div className="info-text">
              <h4>Address</h4>
              <p>Nairobi, Kenya</p>
            </div>
          </div>

          {/* Phone */}
          <div className="info-item">
            <img src={phoneIcon} alt="Phone" className="info-icon" />
            <div className="info-text">
              <h4>Phone</h4>
              <p>+254 721 768 922</p>
            </div>
          </div>

          {/* Email */}
          <div className="info-item">
            <img src={mailIcon} alt="Email" className="info-icon" />
            <div className="info-text">
              <h4>Email</h4>
              <a href="mailto:info@perlaazulinvestments.com">
                info@perlaazulinvestments.com
              </a>
              <a href="mailto:admin@perlaazulinvestments.com">
                admin@perlaazulinvestments.com
              </a>
            </div>
          </div>

          {/* Working Hours */}
          <div className="info-item">
            <img src={clockIcon} alt="Working Hours" className="info-icon" />
            <div className="info-text">
              <h4>Working Hours</h4>
              <p>
                Mon – Fri: 8:00AM – 5:00PM <br />
                Saturday: 9:00AM – 1:00PM <br />
                Holidays: Closed
              </p>
            </div>
          </div>
        </div>

        {/* ========== CONTACT FORM CARD ========== */}
        <div className="contact-card">
          <h3>Send Us a Message</h3>

          <form className="contact-form">
            <label>
              First Name
              <input type="text" placeholder="Enter your first name" />
            </label>

            <label>
              Last Name
              <input type="text" placeholder="Enter your last name" />
            </label>

            <label>
              Email
              <input type="email" placeholder="Enter your email" />
            </label>

            <label>
              Message
              <textarea placeholder="Type your message" />
            </label>

            <button type="submit" className="send-btn">
              Send Message
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
