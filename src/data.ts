// All site content lives here. Work history and figures come from the resume;
// project details were checked against each repository and live site.
import gmcHome from './assets/projects/guidemecoach-home.webp';
import gmcHomeSmall from './assets/projects/guidemecoach-home-800.webp';
import gmcDetail from './assets/projects/guidemecoach-exercise.webp';
import gmcDetailSmall from './assets/projects/guidemecoach-exercise-800.webp';
import gmcLibrary from './assets/projects/guidemecoach-library.webp';
import gmcLibrarySmall from './assets/projects/guidemecoach-library-800.webp';
import ludoBoard from './assets/projects/ludo-board.webp';
import ludoBoardSmall from './assets/projects/ludo-board-800.webp';

/** The five layers of the stack. Each keeps one colour across the whole site. */
export const layers = {
  interface: 'Interface',
  services: 'Services',
  data: 'Data and events',
  cloud: 'Cloud and delivery',
  agents: 'LLM agents',
} as const;

export type Layer = keyof typeof layers;
export const layerOrder = Object.keys(layers) as Layer[];

export const person = {
  name: 'Hiten Gupta',
  location: 'Patiala, Punjab, India',
  email: 'guptahiten7.hg@gmail.com',
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/hiten-gupta-0a3751169' },
    { label: 'GitHub', href: 'https://github.com/hitengupta14' },
    { label: 'LeetCode', href: 'https://leetcode.com/u/user2247YF/' },
  ],
};

export const sections = [
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

export type Span = {
  id: string;
  name: string;
  role: string;
  dates: string;
  /** ISO dates. A missing end means the span is still running. */
  start: string;
  end?: string;
  layers: Layer[];
  detail: string;
  link: { label: string; href: string };
};

export const timeline: Span[] = [
  {
    id: 'thapar',
    name: 'Thapar Institute',
    role: 'B.Tech, Computer Science',
    dates: 'Aug 2018 to Jun 2022',
    start: '2018-08-01',
    end: '2022-06-30',
    layers: [],
    detail: 'Computer Science and Engineering in Patiala. The last six months overlapped with my first engineering job.',
    link: { label: 'Read about me', href: '#about' },
  },
  {
    id: 'sourcefuse',
    name: 'SourceFuse',
    role: 'Software Engineer',
    dates: 'Jan 2022 to Aug 2025',
    start: '2022-01-01',
    end: '2025-08-01',
    layers: ['interface', 'services', 'data', 'cloud'],
    detail: 'Angular and React apps, and more than eight Node.js microservices, across five enterprise projects.',
    link: { label: 'See the SourceFuse work', href: '#sourcefuse' },
  },
  {
    id: 'exl',
    name: 'EXL Services',
    role: 'Assistant Manager',
    dates: 'Aug 2025 to now',
    start: '2025-08-01',
    layers: ['interface', 'services', 'data', 'cloud', 'agents'],
    detail: 'Leading the architecture of CXLoop, a customer-experience analytics platform, and testing and tracing LLM agents.',
    link: { label: 'See the EXL work', href: '#exl' },
  },
  {
    id: 'guidemecoach',
    name: 'GuideMeCoach',
    role: 'Personal project',
    dates: 'Jan to Feb 2026',
    start: '2026-01-14',
    end: '2026-02-22',
    layers: ['interface', 'services', 'data', 'agents'],
    detail: 'A training platform with an exercise library and an AI planner that works around injuries and equipment.',
    link: { label: 'See GuideMeCoach', href: '#guidemecoach' },
  },
  {
    id: 'ludo',
    name: 'Ludo',
    role: 'Personal project',
    dates: 'Aug 2026',
    start: '2026-08-18',
    end: '2026-08-20',
    layers: ['interface', 'data'],
    detail: 'Online multiplayer Ludo where the database, not the browser, rolls the dice.',
    link: { label: 'See Ludo', href: '#ludo' },
  },
];

export type Job = {
  id: string;
  company: string;
  role: string;
  dates: string;
  mode: string;
  summary: string;
  work: { layer: Layer; text: string }[];
  /** Percentage removed from the starting point. */
  results: { label: string; cut: number; how: string }[];
  note?: string;
};

export const jobs: Job[] = [
  {
    id: 'exl',
    company: 'EXL Services',
    role: 'Assistant Manager',
    dates: 'Aug 2025 to now',
    mode: 'Hybrid',
    summary:
      'I lead the architecture and delivery of CXLoop, a large-scale customer-experience analytics platform, and work on how we test and observe LLM agents.',
    work: [
      { layer: 'agents', text: 'Integrated Promptfoo red teaming into an internal app that runs prompt injection, jailbreak and PII leakage suites against multiple agents.' },
      { layer: 'agents', text: 'Set up Arize Phoenix tracing and evals, so failed runs and weak responses surface.' },
      { layer: 'interface', text: 'Designed CXLoop’s React micro-frontends and built its shared component library, so modules deploy independently.' },
      { layer: 'cloud', text: 'Shipped services on Cloud Run, Cloud Functions, and AWS Lambda with API Gateway, with CloudTrail auditing.' },
      { layer: 'services', text: 'Built proofs of concept with Strapi and RCS Business Messaging for upcoming features.' },
    ],
    results: [{ label: 'API latency', cut: 35, how: 'by optimizing calls between the frontend and its services' }],
  },
  {
    id: 'sourcefuse',
    company: 'SourceFuse',
    role: 'Software Engineer',
    dates: 'Jan 2022 to Aug 2025',
    mode: 'Remote',
    summary: 'I built web applications and the services behind them for five enterprise projects, and mentored newer engineers along the way.',
    work: [
      { layer: 'services', text: 'Architected more than eight production microservices in Node.js and Docker.' },
      { layer: 'interface', text: 'Built Angular and React applications alongside those services.' },
      { layer: 'data', text: 'Automated business workflows with Camunda BPMN and Kafka event-driven integrations.' },
    ],
    results: [
      { label: 'Deployment time', cut: 90, how: 'with GitHub Actions pipelines' },
      { label: 'API response time', cut: 40, how: 'with Redis caching' },
      { label: 'Server load', cut: 30, how: 'with the same caching layer' },
    ],
    note: 'Mentored three junior developers: delivery sped up by 30%, and code-quality ratings rose to 8.2 out of 10.',
  },
];

export type Step = { layer: Layer; text: string };
export type Shot = { label: string; alt: string; src: string; small: string };

export type Project = {
  id: string;
  name: string;
  tagline: string;
  problem: string;
  features: string[];
  role: string;
  stack: string[];
  pathTitle: string;
  path: Step[];
  shots: Shot[];
  live: string;
  code: string;
};

export const projects: Project[] = [
  {
    id: 'guidemecoach',
    name: 'GuideMeCoach',
    tagline: 'Workout plans that account for your injuries, equipment and time.',
    problem:
      'Most plans assume a healthy body and a full gym. This one starts from your medical conditions and the equipment you have, and only picks from exercises an admin has approved.',
    features: [
      'Searchable library of 536 exercises across 24 muscle groups, with technique notes and alternatives',
      'A free weekly planner, and a workout log for sets, reps and weight',
      'Premium AI plans and coach, paid once through Razorpay, with usage quotas on every AI feature',
      'Admin dashboard for exercise review, analytics and system health',
    ],
    role: 'Sole developer, across the web app, the Expo mobile app, the API and the database.',
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Drizzle', 'OpenAI API', 'React Native', 'Razorpay'],
    pathTitle: 'How a plan gets made',
    path: [
      { layer: 'interface', text: 'You enter goals, equipment and medical conditions.' },
      { layer: 'data', text: 'Saved plans and your AI quota are checked first.' },
      { layer: 'agents', text: 'The model drafts a plan structure, without naming exercises.' },
      { layer: 'services', text: 'The server fills it in from the approved library.' },
    ],
    shots: [
      { label: 'Home', alt: 'GuideMeCoach home page: "Train with a plan you understand", with 536 exercises and 24 muscle groups', src: gmcHome, small: gmcHomeSmall },
      { label: 'Library', alt: 'GuideMeCoach exercise library with filters, search and a grid of exercise cards', src: gmcLibrary, small: gmcLibrarySmall },
      { label: 'Exercise page', alt: 'GuideMeCoach exercise page with numbered instructions, equipment, location and benefits', src: gmcDetail, small: gmcDetailSmall },
    ],
    live: 'https://guide-me-coach.vercel.app',
    code: 'https://github.com/hitengupta14/GuideMeCoach',
  },
  {
    id: 'ludo',
    name: 'Ludo',
    tagline: 'Online multiplayer where nobody can fake a six.',
    problem:
      'In a browser game, anything the client decides can be tampered with. Here the rules live in Postgres functions, so the browser can only ask for a roll or a move.',
    features: [
      'Private rooms for two to four players, joined with a six-character code',
      'Bots that fill empty seats, or a solo game against them',
      'Row-level security, so only players in a room can read it',
      'No account needed, thanks to anonymous sign-in',
    ],
    role: 'Sole developer, from the board interface to the game rules in SQL.',
    stack: ['JavaScript', 'Supabase', 'PostgreSQL', 'PL/pgSQL', 'HTML', 'CSS'],
    pathTitle: 'What happens when you roll',
    path: [
      { layer: 'interface', text: 'You tap the dice. The browser sends a request, not a number.' },
      { layer: 'services', text: 'A database function checks that it’s your turn, then rolls.' },
      { layer: 'data', text: 'The result is saved to the game’s row.' },
      { layer: 'interface', text: 'Supabase Realtime updates every player’s board.' },
    ],
    shots: [{ label: 'Board', alt: 'Ludo board midway through a four-player game, with a six rolled', src: ludoBoard, small: ludoBoardSmall }],
    live: 'https://ludo-brown-omega.vercel.app',
    code: 'https://github.com/hitengupta14/ludo',
  },
];

/** Employer work that can be described but not linked. */
export const privateWork: { name: string; text: string; path: Step[] }[] = [
  {
    name: 'CXLoop',
    text: 'A large-scale customer-experience analytics platform at EXL. I lead its architecture and delivery.',
    path: [
      { layer: 'interface', text: 'Each product module is its own React micro-frontend.' },
      { layer: 'interface', text: 'A shared component library keeps them consistent.' },
      { layer: 'services', text: 'NestJS service modules sit behind them.' },
    ],
  },
  {
    name: 'LLM agent testing app',
    text: 'An internal EXL tool for testing multiple LLM agents from one place. I integrated the red teaming and the observability.',
    path: [
      { layer: 'agents', text: 'Promptfoo attacks agents with adversarial suites.' },
      { layer: 'agents', text: 'Arize Phoenix traces the agents’ runs.' },
      { layer: 'agents', text: 'Evals flag failures and weak responses.' },
    ],
  },
];

export const skills: { layer?: Layer; title: string; items: string[]; context: string }[] = [
  {
    layer: 'interface',
    title: layers.interface,
    items: ['React', 'Angular', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Micro-frontends', 'Component libraries'],
    context: 'CXLoop’s module architecture, and client apps at SourceFuse.',
  },
  {
    layer: 'services',
    title: layers.services,
    items: ['Node.js', 'NestJS', 'Express.js', 'LoopBack 4', 'Python', 'REST APIs', 'Webhooks', 'Microservices'],
    context: 'More than eight microservices in production.',
  },
  {
    layer: 'data',
    title: layers.data,
    items: ['PostgreSQL', 'MongoDB', 'DynamoDB', 'SQL', 'Redis', 'Kafka', 'Camunda BPMN'],
    context: 'Caching, query optimization and event-driven workflows.',
  },
  {
    layer: 'cloud',
    title: layers.cloud,
    items: ['Cloud Run', 'Cloud Functions', 'Cloud SQL', 'AWS Lambda', 'API Gateway', 'CloudTrail', 'Docker', 'GitHub Actions'],
    context: 'Containers and serverless on both GCP and AWS.',
  },
  {
    layer: 'agents',
    title: layers.agents,
    items: ['Promptfoo', 'Arize Phoenix', 'Red teaming', 'Tracing', 'Evals'],
    context: 'Adversarial testing and observability at EXL.',
  },
  {
    title: 'From personal projects',
    items: ['Next.js', 'React Native', 'Expo', 'Supabase', 'Drizzle', 'OpenAI API'],
    context: 'GuideMeCoach and Ludo.',
  },
];
