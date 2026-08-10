// src/components/Navbar.jsx
// Beginner-friendly Navbar component using React Router NavLink and Theme Toggle prop

import React from "react";
import { Link, NavLink } from "react-router-dom";

function Navbar({ theme, toggleTheme }) {
  return (
    <header className="header">
      <nav className="nav" aria-label="Primary navigation">
        {/* Brand Logo - Links to Home page */}
        <Link to="/" className="nav-logo">
          Sangam Sriteja
        </Link>

        {/* Navigation Links using NavLink for active styling */}
        <ul className="nav-links" role="list">
          <li>
            <NavLink
              to="/"
              className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
              end
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/about"
              className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
            >
              About
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/projects"
              className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
            >
              Projects
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/contact"
              className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
            >
              Contact
            </NavLink>
          </li>
          {/* Light / Dark Mode Toggle Button */}
          <li>
            <button
              onClick={toggleTheme}
              className="theme-toggle-btn"
              aria-label="Toggle Theme"
            >
              {theme === "dark" ? "☀️ Light" : "🌙 Dark"}
            </button>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Navbar;