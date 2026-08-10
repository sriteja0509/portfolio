// src/pages/AboutPage.jsx
// Dedicated About Page component

import React from "react";
import About from "../components/About";
import Education from "../components/Education";
import Skills from "../components/Skills";

function AboutPage() {
  return (
    <main className="section-pad container" style={{ paddingTop: "100px" }}>
      <About />
      <div style={{ marginTop: "3rem", display: "grid", gap: "2.5rem" }}>
        <Education />
        <Skills />
      </div>
    </main>
  );
}

export default AboutPage;
