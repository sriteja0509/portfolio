// src/components/About.jsx
// About component preserving original text, styling, and markup

import React from "react";

function About() {
  return (
    <section className="about section-pad" id="about" aria-labelledby="about-heading">
      <div className="container">
        <h2 id="about-heading" className="section-title">
          About Me
        </h2>

        <div className="about-top">
          <div className="about-text">
            <p>
              I'm <strong>Sangam Sriteja</strong>, a first-year B.Tech student in
              Computer Science &amp; Engineering at the National Institute of Technology,
              Warangal (Roll No. 24CSB0A65).
            </p>
            <p>
              I enjoy building full-stack web applications and solving algorithmic problems.
              I am a hardworking team player who loves exploring new technologies
              and turning ideas into working software.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;