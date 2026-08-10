// src/components/ProjectCard.jsx
// Reusable ProjectCard component receiving single project object via props

import React from "react";
import { Link } from "react-router-dom";

function ProjectCard({ project }) {
  return (
    <article className="project-card" id={`project-${project.id}`}>
      {/* Project Category Tag */}
      <div className="project-tag">{project.tag}</div>

      {/* Project Title */}
      <h3 className="project-title">{project.title}</h3>

      {/* Short Description */}
      <p className="project-desc">{project.shortDesc}</p>

      {/* Tech Stack List mapped with .map() */}
      <ul className="project-tech" aria-label="Technologies used">
        {project.tech.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>

      {/* Action Links & Route Details Link */}
      <div className="project-links">
        <a
          href={project.codeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="link-btn"
        >
          Code
        </a>
        <Link
          to={`/projects/${project.id}`}
          className="link-btn link-btn-outline"
        >
          Details
        </Link>
      </div>
    </article>
  );
}

export default ProjectCard;
