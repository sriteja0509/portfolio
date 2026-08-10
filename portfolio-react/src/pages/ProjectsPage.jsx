// src/pages/ProjectsPage.jsx
// Dedicated Projects Page displaying projects mapped using .map()

import React from "react";
import ProjectCard from "../components/ProjectCard";
import { projects } from "../data/projects";

function ProjectsPage() {
  return (
    <main className="projects section-pad" style={{ paddingTop: "100px", minHeight: "80vh" }}>
      <div className="container">
        <h2 className="section-title">All Projects</h2>
        <p className="projects-note">
          Demonstrating props and dynamic array rendering with .map() in React.
        </p>

        <div className="projects-grid">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </main>
  );
}

export default ProjectsPage;
