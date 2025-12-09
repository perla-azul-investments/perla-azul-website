import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/Logo image.png";
import "./Header.css";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [fadeIn, setFadeIn] = useState(false);

  // Slide/fade-in trigger on load
  useEffect(() => {
    setTimeout(() => setFadeIn(true), 100);
  }, []);

  return (
    <header className={`site-header ${fadeIn ? "fade-slide" : ""}`}>
      <nav className="navbar container-fluid">
        <div className="header-flex w-100">

          {/* Logo */}
          <Link to="/" className="logo-wrap">
            <img src={logo} alt="Perla Azul Logo" className="logo-img" />
          </Link>

          {/* Desktop Nav (horizontal) */}
          <ul className="desktop-nav">
            <li><Link to="/about" className="nav-link">About Us</Link></li>
            <li><Link to="/services" className="nav-link">Our Services</Link></li>
            <li><a href="/#partners" className="nav-link">Partnerships & Networks</a></li>
            <li><Link to="/contact" className="nav-link">Contact Us</Link></li>
          </ul>

          {/* Hamburger for mobile */}
          <div
            className="hamburger-wrap"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <div className={`hamburger ${menuOpen ? "open" : ""}`}></div>
          </div>

        </div>

        {/* Mobile nav menu */}
        <ul className={`mobile-nav ${menuOpen ? "show" : ""}`}>
          <li><Link to="/about" className="nav-link" onClick={() => setMenuOpen(false)}>About Us</Link></li>
          <li><Link to="/services" className="nav-link" onClick={() => setMenuOpen(false)}>Our Services</Link></li>
          <li><a href="/#partners" className="nav-link" onClick={() => setMenuOpen(false)}>Partnerships & Networks</a></li>
          <li><Link to="/contact" className="nav-link" onClick={() => setMenuOpen(false)}>Contact Us</Link></li>
        </ul>
      </nav>
    </header>
  );
}
