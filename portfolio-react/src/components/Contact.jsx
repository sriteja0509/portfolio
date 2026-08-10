// src/components/Contact.jsx
// Controlled contact form using React useState hook

import React, { useState } from "react";

function Contact() {
  // 1. Controlled form state for name, email, subject, message, and privacy check
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    privacy: false
  });

  // State to track if form was successfully submitted
  const [submitted, setSubmitted] = useState(false);

  // 2. Handle input changes using onChange
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: type === "checkbox" ? checked : value
    }));
  };

  // 3. Form submit handler preventing browser default behavior
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message || !formData.privacy) {
      alert("Please fill in all required fields and accept the privacy policy.");
      return;
    }
    // Show simple success message
    setSubmitted(true);
  };

  return (
    <section className="contact section-pad" id="contact" aria-labelledby="contact-heading">
      <div className="container">
        <h2 id="contact-heading" className="section-title">
          Contact
        </h2>
        <p className="contact-intro">
          Feel free to reach out for collaborations, opportunities, or just to say hello.
        </p>

        <div className="contact-grid">
          {/* Contact Information */}
          <div className="contact-info">
            <ul className="contact-list" role="list">
              <li>
                <span className="contact-label">Email</span>
                <a
                  href="mailto:sangamsriteja5@gmail.com"
                  className="contact-value"
                >
                  sangamsriteja5@gmail.com
                </a>
              </li>
              <li>
                <span className="contact-label">Student Email</span>
                <a
                  href="mailto:ss24csb0a65@student.nitw.ac.in"
                  className="contact-value"
                >
                  ss24csb0a65@student.nitw.ac.in
                </a>
              </li>
              <li>
                <span className="contact-label">Phone</span>
                <a href="tel:+919652731859" className="contact-value">
                  +91-9652731859
                </a>
              </li>
              <li>
                <span className="contact-label">GitHub</span>
                <a
                  href="https://github.com/sriteja0509"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-value"
                >
                  github.com/sriteja0509
                </a>
              </li>
              <li>
                <span className="contact-label">LinkedIn</span>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-value"
                >
                  LinkedIn Profile
                </a>
              </li>
            </ul>
          </div>

          {/* Controlled Form */}
          {submitted ? (
            <div className="alert-success">
              <h3>Thank you, {formData.name}! 🎉</h3>
              <p>Your message has been sent successfully. I will get back to you soon.</p>
              <button
                className="btn btn-primary"
                style={{ marginTop: "1rem" }}
                onClick={() => {
                  setSubmitted(false);
                  setFormData({ name: "", email: "", subject: "", message: "", privacy: false });
                }}
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit} novalidate aria-label="Contact form">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name" className="form-label">
                    Name <span className="req">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    className="form-input"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email" className="form-label">
                    Email <span className="req">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className="form-input"
                    placeholder="you@email.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="subject" className="form-label">
                  Subject <span className="req">*</span>
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  className="form-input"
                  placeholder="What is this about?"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="message" className="form-label">
                  Message <span className="req">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  className="form-textarea"
                  rows="5"
                  placeholder="Your message…"
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>

              <div className="form-check">
                <input
                  type="checkbox"
                  id="privacy"
                  name="privacy"
                  className="form-checkbox"
                  checked={formData.privacy}
                  onChange={handleChange}
                  required
                />
                <label htmlFor="privacy" className="form-check-label">
                  I agree to the Privacy Policy.
                </label>
              </div>

              <button type="submit" className="btn btn-primary btn-full">
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

export default Contact;
