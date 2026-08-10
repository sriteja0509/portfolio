// src/data/projects.js
// Simple projects data array based on the existing HTML portfolio

export const projects = [
  {
    id: "portfolio-website",
    title: "Personal Portfolio Website",
    tag: "HTML & CSS",
    shortDesc: "A fully responsive personal portfolio website built with pure HTML5 and CSS3. Features semantic markup, CSS custom properties, Flexbox & Grid layouts, smooth animations, and WCAG AA accessibility.",
    fullDesc: "Built as part of CS1303 Full Stack Development at NIT Warangal. This application showcases semantic HTML5 elements, CSS custom properties, responsive design breakpoints, smooth scrolling, and accessible form design.",
    tech: ["HTML5", "CSS3", "Flexbox", "CSS Grid"],
    features: [
      "Responsive navigation bar with smooth section scrolling",
      "CSS custom properties for consistent spacing and color system",
      "Semantic HTML5 tags for optimal SEO and accessibility",
      "Interactive project cards and clean form layout"
    ],
    codeUrl: "https://github.com/sriteja0509/portfolio",
    liveUrl: "https://github.com/sriteja0509/portfolio"
  },
  {
    id: "lablock-nitw",
    title: "LabLock — NITW Smart Resource System",
    tag: "Node.js & Realtime",
    shortDesc: "A race-condition-free, geo-locked, and karma-driven campus lab reservation platform for NIT Warangal.",
    fullDesc: "LabLock addresses high-concurrency lab slot booking collisions across CSE department labs at NIT Warangal. It incorporates distributed locking patterns, WebSocket real-time updates, and PostGIS boundary validation.",
    tech: ["Node.js", "Express.js", "WebSocket", "Vanilla JS"],
    features: [
      "Atomic slot reservation simulating distributed lock patterns to prevent double bookings",
      "Real-time bidirectional WebSocket notifications for slot availability updates",
      "Simulated campus geo-fencing for physical attendance verification",
      "Karma-based priority queue for fair resource distribution"
    ],
    codeUrl: "https://github.com/sriteja0509/LabPulse",
    liveUrl: "http://localhost:3000"
  },
  {
    id: "devhub-nitw",
    title: "DevHub — Collaborative Coding Platform",
    tag: "Full-Stack Web App",
    shortDesc: "An open-source peer review and project collaboration network designed specifically for computer science students.",
    fullDesc: "DevHub connects student developers at NIT Warangal to build collaborative software projects, conduct peer code reviews, share study resources, and prepare for competitive programming contests.",
    tech: ["React.js", "Node.js", "MongoDB", "Express.js"],
    features: [
      "Real-time collaborative code review with syntax highlighting",
      "Integrated project showcase feed with peer feedback and voting",
      "Role-based access control for team leads and project contributors",
      "Automated contest countdown and problem recommendations"
    ],
    codeUrl: "https://github.com/sriteja0509/DevHub",
    liveUrl: "https://github.com/sriteja0509/DevHub"
  }
];
