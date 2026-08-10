// src/pages/Home.jsx
// Main Home page assembling Hero, About, Education, Skills, Projects, and Contact sections
// Demonstrates useState and useEffect for a brief initial loading state.

import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import About from "../components/About";
import Education from "../components/Education";
import Skills from "../components/Skills";
import ProjectCard from "../components/ProjectCard";
import Contact from "../components/Contact";
import { projects } from "../data/projects";

function Home() {
  // 1. Simple loading state using useState
  const [loading, setLoading] = useState(true);

  // 2. useEffect hook to simulate a brief initial loading sequence
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 400); // 400ms loading duration

    // Cleanup timer on unmount
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="spinner"></div>
        <p>Loading portfolio content...</p>
      </div>
    );
  }

  return (
    <main>
      {/* Hero Section */}
      <section className="hero" id="hero" aria-labelledby="hero-heading">
        <div className="container hero-content">
          <div className="hero-text">
            <p className="hero-greeting">Hi, I'm</p>
            <h1 id="hero-heading" className="hero-name">
              Sangam Sriteja
            </h1>
            <p className="hero-role">B.Tech CSE Student &mdash; NIT Warangal</p>
            <p className="hero-bio">
              Passionate about full-stack web development and problem solving.
              Currently pursuing my degree at NIT Warangal with a focus on
              building real-world applications.
            </p>
            <div className="hero-btns">
              <Link to="/projects" className="btn btn-primary" id="btn-projects">
                View Projects
              </Link>
              <Link to="/contact" className="btn btn-outline" id="btn-contact">
                Contact Me
              </Link>
            </div>
            <div className="hero-contact-chips">
              <a href="mailto:sangamsriteja5@gmail.com" className="chip" id="chip-email">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
                sangamsriteja5@gmail.com
              </a>
              <a
                href="https://github.com/sriteja0509"
                target="_blank"
                rel="noopener noreferrer"
                className="chip"
                id="chip-github"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
                github.com/sriteja0509
              </a>
            </div>
          </div>
          <div className="hero-avatar" aria-hidden="true">
            <div className="avatar-circle">SS</div>
            <div className="avatar-badge">NITW</div>
          </div>
        </div>
      </section>

      {/* About Component */}
      <About />

      {/* Education & Skills Section */}
      <section className="section-pad container">
        <div style={{ display: "grid", gap: "2rem" }}>
          <Education />
          <Skills />
        </div>
      </section>

      {/* Projects Section */}
      <section className="projects section-pad" id="projects">
        <div className="container">
          <h2 className="section-title">Projects</h2>
          <p className="projects-note">Rendering projects dynamically using .map()</p>
          <div className="projects-grid">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <Contact />
    </main>
  );
}

export default Home;