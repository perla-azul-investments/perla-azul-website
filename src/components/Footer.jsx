import React from "react";
import { Link } from "react-router-dom";
import mailIcon from "../assets/Mail image.png";
import phoneIcon from "../assets/phone-solid-full 1.png";
import globeIcon from "../assets/globe-solid-full 1.png";
import locationIcon from "../assets/location-dot-solid-full 1.png";
import clockIcon from "../assets/Clock--Streamline-Lucide 1.png";

export default function Footer(){
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="row gap-4 mb-4">
          {/* Contact Info */}
          <div className="col-12 col-md">
            <h5 className="footer-title">Contact Us</h5>
            <ul className="footer-list">
              <li className="footer-contact-item">
                <img src={mailIcon} alt="Email" className="footer-icon" />
                <a href="mailto:info@perlaazul.com">info@perlaazul.com</a>
              </li>
              <li className="footer-contact-item">
                <img src={phoneIcon} alt="Phone" className="footer-icon" />
                <a href="tel:+254727768922">+254727768922</a>
              </li>
              <li className="footer-contact-item">
                <img src={globeIcon} alt="Website" className="footer-icon" />
                <a href="https://www.perlaazul.com" target="_blank" rel="noopener noreferrer">www.perlaazul.com</a>
              </li>
            </ul>
          </div>

          {/* Location & Hours */}
          <div className="col-12 col-md">
            <h5 className="footer-title">Location & Hours</h5>
            <ul className="footer-list">
              <li className="footer-contact-item">
                <img src={locationIcon} alt="Location" className="footer-icon" />
                <span>Nairobi, Kenya</span>
              </li>
              <li className="footer-contact-item">
                <img src={clockIcon} alt="Hours" className="footer-icon" />
                <span>Mon - Fri: 9AM - 5PM</span>
              </li>
              <li className="footer-contact-item">
                <img src={clockIcon} alt="Hours" className="footer-icon" />
                <span>Saturday: 9:00 AM - 1:00 PM</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-divider"></div>

        <div className="footer-bottom">
          <small>© {new Date().getFullYear()} Perla Azul Investments Ltd — All rights reserved.</small>
        </div>
      </div>
    </footer>
  );
}
