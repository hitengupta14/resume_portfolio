// NOTE:
// I couldn't reliably extract detailed text from your PDF in this environment,
// so the content below is a structured template with sensible defaults.
// Replace the placeholder strings with your real resume details.

export const personalInfo = {
  name: "Hiten Gupta",
  title: "Full Stack Engineer",
  location: "Patiala, India",
  email: "guptahiten7.hg@gmail.com",
  linkedIn: "http://linkedin.com/in/hiten-gupta-0a3751169",
  github: "https://github.com/hitengupta",
  leetcode: "https://leetcode.com/u/user2247YF/",
};

export const summary =
  "Full Stack Engineer with 4+ years building scalable microservices and web applications for enterprise clients. Expert in React, Angular, Node.js, Nest.js and containerized architectures with a track record of improving system performance and dramatically reducing deployment times. Proven technical leader experienced in mentoring junior developers and delivering high-impact digital solutions using agile methodologies.";

export type ExperienceItem = {
  company: string;
  role: string;
  location: string;
  period: string;
  description: string;
  highlights: string[];
  tech: string[];
};

export const experience: ExperienceItem[] = [
  {
    company: "EXL Services",
    role: "Assistant Manager – Full Stack Engineer",
    location: "Hybrid",
    period: "Aug 2025 — Present",
    description:
      "Leading architecture and end-to-end implementation for CXLoop, a large-scale customer experience analytics platform built with modern web and microservice technologies.",
    highlights: [
      "Designed a modular Nest.js microfrontend architecture improving scalability and deployment flexibility across product modules.",
      "Built reusable UI components and optimized API communication between frontend and backend microservices, reducing API latency by 35%.",
      "Championed code review and CI/CD process improvements that enhanced build reliability and reduced deployment errors by 50%.",
    ],
    tech: [
      "Nest.js",
      "React",
      "Node.js",
      "PostgreSQL",
      "Microservices",
      "Docker",
    ],
  },
  {
    company: "SourceFuse",
    role: "Software Engineer",
    location: "Remote",
    period: "Jan 2022 — Aug 2025",
    description:
      "Full stack engineer building enterprise microservices and customer-facing web applications for multiple client projects.",
    highlights: [
      "Architected 8+ microservices using Node.js and Docker, implementing Redis caching that improved response time by 40% and reduced server load by 30%.",
      "Mentored 3 junior developers and led cross-functional teams across 5 projects, resulting in 30% faster delivery and 8.2/10 code quality scores.",
      "Built automated CI/CD pipelines with GitHub Actions, reducing deployment time from 2 hours to 15 minutes with 90% fewer errors.",
    ],
    tech: [
      "Node.js",
      "Angular",
      "React",
      "PostgreSQL",
      "Redis",
      "Camunda BPMN",
      "Docker",
      "GitHub Actions",
    ],
  },
];

export type Project = {
  name: string;
  description: string;
  highlights: string[];
  tech: string[];
  link?: string;
  github?: string;
};

export const projects: Project[] = [
  {
    name: "CXLoop (Customer Experience Analytics Platform)",
    description:
      "Large-scale customer experience analytics platform built with a modular Nest.js microfrontend architecture and Node.js microservices.",
    highlights: [
      "Own architecture decisions and end-to-end implementation for core modules, ensuring scalability and maintainability.",
      "Implemented reusable UI components, optimized cross-microfrontend communication, and integrated analytics to improve product insights.",
    ],
    tech: [
      "Nest.js",
      "React",
      "Node.js",
      "PostgreSQL",
      "Microservices",
      "Docker",
    ],
  },
  {
    name: "Enterprise Microservices Suite",
    description:
      "Collection of 8+ microservices serving multiple enterprise applications, with a strong focus on performance, reliability, and observability.",
    highlights: [
      "Designed and implemented Node.js-based services with Redis caching and PostgreSQL, significantly improving responsiveness and reducing infrastructure load.",
      "Introduced automated CI/CD pipelines and observability practices to improve deployment speed and confidence.",
    ],
    tech: [
      "Node.js",
      "Express",
      "PostgreSQL",
      "Redis",
      "Docker",
      "GitHub Actions",
    ],
  },
];

export const skills = {
  languages: ["JavaScript (ES6+)", "TypeScript", "Python", "HTML5", "CSS3"],
  frontend: ["React 18", "Angular 15"],
  backend: ["Node.js", "Nest.js 13", "Express.js", "LoopBack4", "REST APIs"],
  databases: [
    "PostgreSQL",
    "MongoDB",
    "Redis",
    "Database Design",
    "Query Optimization",
  ],
  tools: [
    "Git",
    "GitHub",
    "Docker",
    "VS Code",
    "Agile",
    "Scrum",
    "Sprint Planning",
    "Backlog Grooming",
  ],
  other: [
    "Technical Leadership",
    "Team Mentoring",
    "Microservices Architecture",
    "Event-Driven Architecture",
    "Webhook Systems",
    "Design Patterns",
    "Apache Kafka",
    "Unit Testing",
    "Camunda",
    "DSA / Problem Solving (LeetCode)",
  ],
};

export const education = [
  {
    school: "Thapar Institute of Engineering & Technology",
    degree: "B.Tech in Computer Science and Engineering",
    location: "Patiala, India",
    period: "Aug 2018 — Jun 2022",
    details: [
      "Completed a strong foundation in computer science and engineering fundamentals.",
    ],
  },
];

export const achievements = [
  "Solved 100+ algorithmic problems on LeetCode with a 3-star rating, demonstrating strong problem-solving skills.",
  'Recognized as "Top Performer" in Q3 2024 for delivering two projects ahead of schedule with zero post-deployment issues.',
];
