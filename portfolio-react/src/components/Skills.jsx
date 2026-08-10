// src/components/Skills.jsx
// Reusable Skills and Personal Details component

import React from "react";

function Skills() {
  return (
    <div className="about-bottom">
      {/* Technical Skills Card */}
      <div className="skills-card">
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
            <polyline points="16 18 22 12 16 6" />
            <polyline points="8 6 2 12 8 18" />
          </svg>
          Technical Skills
        </h3>

        <dl className="skills-dl">
          <div className="skills-row">
            <dt>Languages</dt>
            <dd>
              <span className="pill">C++</span>
              <span className="pill">Java</span>
              <span className="pill">Python</span>
              <span className="pill">SQL</span>
              <span className="pill">HTML</span>
              <span className="pill">CSS</span>
              <span className="pill">JavaScript</span>
            </dd>
          </div>

          <div className="skills-row">
            <dt>Frameworks</dt>
            <dd>
              <span className="pill pill-blue">React.js</span>
              <span className="pill pill-blue">Node.js</span>
              <span className="pill pill-blue">Express.js</span>
            </dd>
          </div>

          <div className="skills-row">
            <dt>Databases</dt>
            <dd>
              <span className="pill pill-green">MySQL</span>
              <span className="pill pill-green">Oracle SQL</span>
              <span className="pill pill-green">MongoDB</span>
            </dd>
          </div>

          <div className="skills-row">
            <dt>Dev Tools</dt>
            <dd>
              <span className="pill">Git</span>
              <span className="pill">GitHub</span>
              <span className="pill">VS Code</span>
            </dd>
          </div>

          <div className="skills-row">
            <dt>Coursework</dt>
            <dd className="coursework-text">
              Data Structures &amp; Algorithms &nbsp;·&nbsp;
              OOP (Java) &nbsp;·&nbsp;
              Operating Systems &nbsp;·&nbsp;
              DBMS
            </dd>
          </div>
        </dl>
      </div>

      {/* Personal Details Card */}
      <div className="details-card">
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
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </svg>
          Details
        </h3>

        <table className="detail-table" aria-label="Personal details">
          <tbody>
            <tr>
              <th scope="row">Roll No.</th>
              <td>24CSB0A65</td>
            </tr>
            <tr>
              <th scope="row">Degree</th>
              <td>B.Tech CSE</td>
            </tr>
            <tr>
              <th scope="row">Institute</th>
              <td>NIT Warangal</td>
            </tr>
            <tr>
              <th scope="row">Phone</th>
              <td>
                <a href="tel:+919652731859" id="detail-phone">
                  +91-9652731859
                </a>
              </td>
            </tr>
            <tr>
              <th scope="row">Email</th>
              <td>
                <a href="mailto:sangamsriteja5@gmail.com" id="detail-email">
                  sangamsriteja5@gmail.com
                </a>
              </td>
            </tr>
            <tr>
              <th scope="row">LinkedIn</th>
              <td>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  id="detail-linkedin"
                >
                  LinkedIn Profile
                </a>
              </td>
            </tr>
            <tr>
              <th scope="row">GitHub</th>
              <td>
                <a
                  href="https://github.com/sriteja0509"
                  target="_blank"
                  rel="noopener noreferrer"
                  id="detail-github"
                >
                  github.com/sriteja0509
                </a>
              </td>
            </tr>
            <tr>
              <th scope="row">Role</th>
              <td className="status-open">Class Rep, CSE-A</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Skills;
