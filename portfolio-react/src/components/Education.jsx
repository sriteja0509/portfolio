// src/components/Education.jsx
// Reusable Education card component

import React from "react";

function Education() {
  return (
    <div className="education-card">
      <h3 className="card-title">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
          <path d="M6 12v5c3 3 9 3 12 0v-5" />
        </svg>
        Education
      </h3>

      <ul className="edu-list" role="list">
        <li className="edu-item">
          <div className="edu-main">
            <span className="edu-school">National Institute of Technology, Warangal</span>
            <span className="edu-year">2024 – 2028</span>
          </div>
          <div className="edu-sub">
            <span>B.Tech, Computer Science &amp; Engineering</span>
            <span className="edu-grade">CGPA: 7.69</span>
          </div>
        </li>

        <li className="edu-item">
          <div className="edu-main">
            <span className="edu-school">Sri Chaitanya Junior Kalasala, Narsingi</span>
            <span className="edu-year">2022 – 2024</span>
          </div>
          <div className="edu-sub">
            <span>Board of Intermediate Education, Telangana</span>
            <span className="edu-grade">97.7%</span>
          </div>
        </li>

        <li className="edu-item">
          <div className="edu-main">
            <span className="edu-school">Sri Chaitanya Techno School</span>
            <span className="edu-year">2021 – 2022</span>
          </div>
          <div className="edu-sub">
            <span>Board of Secondary Education, Telangana</span>
            <span className="edu-grade">CGPA: 9.8</span>
          </div>
        </li>
      </ul>
    </div>
  );
}

export default Education;
