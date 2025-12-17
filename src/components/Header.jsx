import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import logo from "../assets/images/Logo image.png";
import "./Header.css";

export default function Header() {
  /* ==============================
     STATE
  ============================== */
  const [menuOpen, setMenuOpen] = useState(false);
  const [showHeader, setShowHeader] = useState(true);
  const [lastScroll, setLastScroll] = useState(0);
  const [fadeIn, setFadeIn] = useState(false);

  const location = useLocation();

  /* Refs for underline positioning */
  const navRef = useRef(null);
  const underlineRef = useRef(null);

  /* ==============================
     ACTIVE LINK CHECK
  ============================== */
  const isActive = (path) => location.pathname === path;

  /* ==============================
     INITIAL FADE / SLIDE IN
  ============================== */
  useEffect(() => {
    const timer = setTimeout(() => setFadeIn(true), 100);
    return () => clearTimeout(timer);
  }, []);

  /* ==============================
     SCROLL BEHAVIOUR
     Scroll down → hide
     Scroll up → show
  ============================== */
  useEffect(() => {
    const handleScroll = () => {
      const currentScroll = window.scrollY;
      setShowHeader(currentScroll <= lastScroll);
      setLastScroll(currentScroll);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScroll]);

  /* ==============================
     MOVE SHARED UNDERLINE
     Runs on route change
  ============================== */
  useEffect(() => {
    const activeLink = navRef.current?.querySelector(".nav-link.active");
    if (!activeLink || !underlineRef.current) return;

    const linkRect = activeLink.getBoundingClientRect();
    const navRect = navRef.current.getBoundingClientRect();

    underlineRef.current.style.width = `${linkRect.width}px`;
    underlineRef.current.style.transform = `translateX(${linkRect.left - navRect.left}px)`;
  }, [location.pathname]);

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

          {/* ===== LOGO ===== */}
          <Link to="/" className="logo-wrap">
            <img src={logo} alt="Perla Azul Logo" className="logo-img" />
          </Link>

          {/* ===== DESKTOP NAV ===== */}
          <ul className="desktop-nav" ref={navRef}>
            <li>
              <Link to="/about" className={`nav-link ${isActive("/about") ? "active" : ""}`}>
                About Us
              </Link>
            </li>

            <li>
              <Link to="/services" className={`nav-link ${isActive("/services") ? "active" : ""}`}>
                Our Services
              </Link>
            </li>

            <li>
              <Link to="/partners" className={`nav-link ${isActive("/partners") ? "active" : ""}`}>
                Partnerships & Networks
              </Link>
            </li>

            <li>
              <Link to="/contact" className={`nav-link ${isActive("/contact") ? "active" : ""}`}>
                Contact Us
              </Link>
            </li>

            {/* Shared animated underline */}
            <span className="nav-underline" ref={underlineRef} />
          </ul>

          {/* ===== HAMBURGER ===== */}
          <div className="hamburger-wrap" onClick={() => setMenuOpen(!menuOpen)}>
            <div className={`hamburger ${menuOpen ? "open" : ""}`} />
          </div>
        </div>

        {/* ===== MOBILE NAV ===== */}
        <ul className={`mobile-nav ${menuOpen ? "show" : ""}`}>
          {["about", "services", "partners", "contact"].map((page) => (
            <li key={page}>
              <Link
                to={`/${page}`}
                className={`nav-link ${isActive(`/${page}`) ? "active" : ""}`}
                onClick={() => setMenuOpen(false)}
              >
                {page === "partners"
                  ? "Partnerships & Networks"
                  : page.charAt(0).toUpperCase() + page.slice(1)}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
