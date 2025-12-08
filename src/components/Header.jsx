import React from "react";
import { Link } from "react-router-dom";
import logo from "../assets/Logo image.png";
import "./Header.css";


export default function Header(){
  return (
    <header className="site-header">
      <div className="container-fluid">
        <div className="d-flex align-items-center justify-content-between">
          <Link to="/" className="logo-wrap d-flex align-items-center" style={{ textDecoration: 'none' }}>
            <img src={logo} alt="Perla Azul Logo" className="logo-img" />
          </Link>

          <nav className="nav-links d-none d-md-flex">
            <Link to="/about" className="nav-link">About Us</Link>
            <Link to="/services" className="nav-link">Our Services</Link>
            <a href="/#partners" className="nav-link">Partnerships & Networks</a>
            <Link to="/contact" className="nav-link">Contact Us</Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
