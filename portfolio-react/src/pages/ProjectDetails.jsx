// src/pages/ProjectDetails.jsx
// Dynamic Project Details page using React Router useParams() hook

import React from "react";
import { useParams, Link } from "react-router-dom";
import { projects } from "../data/projects";

function ProjectDetails() {
  // Extract projectId parameter from URL route /projects/:projectId
  const { projectId } = useParams();

  // Find project matching the URL parameter
  const project = projects.find((p) => p.id === projectId);

  if (!project) {
    return (
      <main className="container section-pad" style={{ paddingTop: "120px", textAlign: "center" }}>
        <h2>Project Not Found</h2>
        <p style={{ margin: "1rem 0" }}>
          Sorry, no project exists with ID: <strong>{projectId}</strong>
        </p>
        <Link to="/projects" className="btn btn-primary">
          Back to Projects
        </Link>
      </main>
    );
  }

  return (
    <main className="container section-pad" style={{ paddingTop: "120px", minHeight: "80vh" }}>
      <Link to="/projects" className="btn btn-outline" style={{ marginBottom: "1.5rem" }}>
        &larr; Back to All Projects
      </Link>

      <article className="education-card" style={{ borderLeftColor: "var(--clr-primary)" }}>
        <span className="project-tag" style={{ marginBottom: "1rem" }}>{project.tag}</span>
        <h1 className="hero-name" style={{ fontSize: "2.2rem", margin: "0.5rem 0" }}>{project.title}</h1>
        
        <p className="hero-bio" style={{ maxWidth: "100%", margin: "1rem 0" }}>{project.fullDesc}</p>

        <h3 className="card-title" style={{ marginTop: "2rem" }}>Key Features</h3>
        <ul className="edu-list" style={{ listStyle: "disc", paddingLeft: "1.5rem" }}>
          {project.features.map((feature, idx) => (
            <li key={idx} style={{ marginBottom: "0.5rem", color: "var(--clr-text-muted)" }}>
              {feature}
            </li>
          ))}
        </ul>

        <h3 className="card-title" style={{ marginTop: "2rem" }}>Technologies Used</h3>
        <div className="project-tech" style={{ marginBottom: "2rem" }}>
          {project.tech.map((t, idx) => (
            <span key={idx} className="pill">{t}</span>
          ))}
        </div>

        <div className="project-links">
          <a href={project.codeUrl} target="_blank" rel="noopener noreferrer" className="link-btn">
            View Source Code
          </a>
          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="link-btn link-btn-outline">
            Live Preview
          </a>
        </div>
      </article>
    </main>
  );
}

export default ProjectDetails;
