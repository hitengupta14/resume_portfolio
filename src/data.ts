// NOTE:
// I couldn't reliably extract detailed text from your PDF in this environment,
// so the content below is a structured template with sensible defaults.
// Replace the placeholder strings with your real resume details.

export const personalInfo = {
  name: 'Hiten Gupta',
  title: 'Software Engineer',
  location: 'Patiala, India',
  email: 'guptahiten7.hg@gmail.com',
  linkedIn: 'http://linkedin.com/in/hiten-gupta-0a3751169',
  github: 'https://github.com/hitengupta',
  leetcode: 'https://leetcode.com/u/user2247YF/'
};

export const summary =
  'Passionate software engineer with hands-on experience building web applications, solving complex problems, and collaborating across teams. Comfortable owning features end-to-end from idea to production, with a strong focus on clean code, performance, and great UX.';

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
    company: 'Your Company Name',
    role: 'Your Role (e.g. SDE / Frontend Engineer)',
    location: 'City, Country',
    period: '2023 — Present',
    description:
      'Brief 1–2 line overview of your role, impact, and the kind of products you work on.',
    highlights: [
      'Example: Led development of feature X that improved metric Y by Z%.',
      'Example: Collaborated with 5+ engineers and designers to ship a new product experience.'
    ],
    tech: ['React', 'TypeScript', 'Node.js']
  }
  // Add more roles here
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
    name: 'Project One',
    description:
      'Short description of a flagship project that demonstrates your skills and impact.',
    highlights: [
      'Examples: Implemented feature A to solve problem B.',
      'Designed a clean, responsive UI and improved performance.'
    ],
    tech: ['React', 'TypeScript', 'Tailwind CSS'],
    link: 'https://your-live-demo-url.com',
    github: 'https://github.com/hitengupta/your-project-repo'
  },
  {
    name: 'Project Two',
    description:
      'Another strong project — could be a personal app, open-source contribution, or a freelance build.',
    highlights: [
      'Examples: Built REST/GraphQL APIs, integrated authentication, etc.'
    ],
    tech: ['Node.js', 'Express', 'PostgreSQL']
  }
];

export const skills = {
  languages: ['JavaScript', 'TypeScript', 'C++', 'Python'],
  frontend: ['React', 'Next.js', 'HTML', 'CSS', 'Tailwind CSS'],
  backend: ['Node.js', 'Express', 'REST APIs'],
  databases: ['PostgreSQL', 'MongoDB'],
  tools: ['Git', 'GitHub', 'Docker', 'VS Code'],
  other: ['DSA / Problem Solving (LeetCode)', 'System Design (basics)']
};

export const education = [
  {
    school: 'Your University Name',
    degree: 'B.Tech / B.E. in Your Branch',
    location: 'City, Country',
    period: '2019 — 2023',
    details: ['Relevant coursework, GPA, or achievements.']
  }
];

export const achievements = [
  'Strong DSA practice on LeetCode (link above) — mention contest rating / problem count if notable.',
  'Hackathons, awards, or notable recognitions.',
  'Any open-source contributions or leadership roles.'
];


