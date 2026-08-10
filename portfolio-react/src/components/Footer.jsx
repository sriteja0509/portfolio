// src/components/Footer.jsx
// Reusable Footer component with React Router links

import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer" role="contentinfo">
      <div className="container footer-inner">
        <p className="footer-copy">
          &copy; {new Date().getFullYear()} Sangam Sriteja. All rights reserved.
        </p>
        <nav className="footer-links" aria-label="Footer navigation">
          <Link to="/" className="footer-link">
            Home
          </Link>
          <Link to="/about" className="footer-link">
            About
          </Link>
          <Link to="/projects" className="footer-link">
            Projects
          </Link>
          <Link to="/contact" className="footer-link">
            Contact
          </Link>
        </nav>
      </div>
    </footer>
  );
}

export default Footer;
