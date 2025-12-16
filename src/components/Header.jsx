import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import logo from "../assets/Logo image.png";
import "./Header.css";

export default function Header() {
  /* ==============================
     STATE
  ============================== */
  const [menuOpen, setMenuOpen] = useState(false);     // Mobile menu toggle
  const [showHeader, setShowHeader] = useState(true);  // Header visibility
  const [lastScroll, setLastScroll] = useState(0);     // Track last scroll position
  const [fadeIn, setFadeIn] = useState(false);         // Initial load animation

  const location = useLocation();

  /* ==============================
     PAGE DETECTION
     - We hide the nav link for the current page
  ============================== */
  const isAboutPage = location.pathname === "/about";
  const isServicesPage = location.pathname === "/services";
  const isPartnersPage = location.pathname === "/partners"; // <- hide this link on Partners page if needed

  /* ==============================
     INITIAL FADE / SLIDE IN
  ============================== */
  useEffect(() => {
    const timer = setTimeout(() => setFadeIn(true), 100);
    return () => clearTimeout(timer);
  }, []);

  /* ==============================
     SCROLL BEHAVIOUR
     - Scroll down → hide immediately
     - Scroll up → show smoothly
  ============================== */
  useEffect(() => {
    const handleScroll = () => {
      const currentScroll = window.scrollY;

      if (currentScroll > lastScroll) {
        // User scrolling DOWN → hide header instantly
        setShowHeader(false);
      } else {
        // User scrolling UP → show header
        setShowHeader(true);
      }

      setLastScroll(currentScroll);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScroll]);

  /* ==============================
     RENDER
  ============================== */
  return (
    <header
      className={`site-header 
        ${fadeIn ? "fade-slide" : ""} 
        ${showHeader ? "visible" : "hidden"}`}
    >
      <nav className="navbar container-fluid">
        <div className="header-flex w-100">

          {/* ===== LOGO (ALWAYS GOES HOME) ===== */}
          <Link to="/" className="logo-wrap">
            <img
              src={logo}
              alt="Perla Azul Logo"
              className="logo-img"
            />
          </Link>

          {/* ===== DESKTOP NAVIGATION ===== */}
          <ul className="desktop-nav">
            {!isAboutPage && (
              <li>
                <Link to="/about" className="nav-link">
                  About Us
                </Link>
              </li>
            )}

            {!isServicesPage && (   // <- Hide Services link on Services page
              <li>
                <Link to="/services" className="nav-link">
                  Our Services
                </Link>
              </li>
            )}

            {!isPartnersPage && (   // <- Hide Partnerships link on Partners page
              <li>
                <Link to="/partners" className="nav-link">
                  Partnerships & Networks
                </Link>
              </li>
            )}

            <li>
              <Link to="/contact" className="nav-link">
                Contact Us
              </Link>
            </li>
          </ul>

          {/* ===== HAMBURGER (MOBILE) ===== */}
          <div
            className="hamburger-wrap"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <div className={`hamburger ${menuOpen ? "open" : ""}`} />
          </div>
        </div>

        {/* ===== MOBILE NAVIGATION ===== */}
        <ul className={`mobile-nav ${menuOpen ? "show" : ""}`}>
          {!isAboutPage && (
            <li>
              <Link
                to="/about"
                className="nav-link"
                onClick={() => setMenuOpen(false)}
              >
                About Us
              </Link>
            </li>
          )}

          {!isServicesPage && (  // <- Hide Services link on Services page
            <li>
              <Link
                to="/services"
                className="nav-link"
                onClick={() => setMenuOpen(false)}
              >
                Our Services
              </Link>
            </li>
          )}

          {!isPartnersPage && (  // <- Hide Partnerships link on Partners page
            <li>
              <Link
                to="/partners"
                className="nav-link"
                onClick={() => setMenuOpen(false)}
              >
                Partnerships & Networks
              </Link>
            </li>
          )}

          <li>
            <Link
              to="/contact"
              className="nav-link"
              onClick={() => setMenuOpen(false)}
            >
              Contact Us
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
