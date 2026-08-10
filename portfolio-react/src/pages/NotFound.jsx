// src/pages/NotFound.jsx
// 404 Page for unmatched routes (*)

import React from "react";
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <main className="container section-pad" style={{ paddingTop: "140px", textAlign: "center", minHeight: "75vh" }}>
      <h1 className="hero-name" style={{ fontSize: "4rem", color: "var(--clr-primary)" }}>404</h1>
      <h2 className="section-title" style={{ justifyContent: "center" }}>Page Not Found</h2>
      <p style={{ color: "var(--clr-text-muted)", margin: "1rem 0 2rem 0" }}>
        Oops! The page you are looking for does not exist or has been moved.
      </p>
      <Link to="/" className="btn btn-primary">
        Back to Home Page
      </Link>
    </main>
  );
}

export default NotFound;
