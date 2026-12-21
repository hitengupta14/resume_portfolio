// Answers for the "Ask about Hiten" panel. No model and no network: each
// question is matched to a topic, and every answer is built from data.ts,
// so the panel can only say what the site already says.
import { jobs, layers, person, projects, skills, timeline } from './data';

export type Answer = { text: string; links?: { label: string; href: string }[] };

const exl = jobs.find((j) => j.id === 'exl')!;
const sourcefuse = jobs.find((j) => j.id === 'sourcefuse')!;
const thapar = timeline.find((s) => s.id === 'thapar')!;
const list = (items: string[]) => items.slice(0, -1).join(', ') + (items.length > 1 ? ' and ' : '') + items[items.length - 1];
// Lowercase a leading word, but leave acronyms and names like API or CXLoop alone.
const lower = (s: string) => (/^[A-Z][a-z]/.test(s) ? s.charAt(0).toLowerCase() + s.slice(1) : s);
const results = (job: typeof exl) => list(job.results.map((r) => `${lower(r.label)} ${r.cut}% lower ${r.how}`));
const project = (id: string) => projects.find((p) => p.id === id)!;
const projectAnswer = (id: string): Answer => {
  const p = project(id);
  return {
    text: `${p.name}: ${p.tagline} ${p.problem} ${p.role} Built with ${list(p.stack)}.`,
    links: [
      { label: `Read about ${p.name}`, href: `#${p.id}` },
      { label: `Open ${p.name}`, href: p.live },
      { label: 'View code', href: p.code },
    ],
  };
};
const contactLinks = [{ label: 'Email Hiten', href: `mailto:${person.email}` }, ...person.links];

type Topic = { id: string; words: string[]; weight?: number; answer: () => Answer };

// Specific topics outweigh general ones, so "What is Ludo built with?" answers about Ludo.
const topics: Topic[] = [
  {
    id: 'guidemecoach',
    weight: 3,
    words: ['guidemecoach', 'guide me coach', 'fitness', 'workout', 'gym', 'exercise', 'exercises', 'training plan'],
    answer: () => projectAnswer('guidemecoach'),
  },
  {
    id: 'ludo',
    weight: 3,
    words: ['ludo', 'game', 'games', 'multiplayer', 'dice'],
    answer: () => projectAnswer('ludo'),
  },
  {
    id: 'cxloop',
    weight: 3,
    words: ['cxloop', 'cx loop', 'analytics platform', 'micro frontend', 'micro frontends', 'microfrontend', 'microfrontends'],
    answer: () => ({
      text: 'CXLoop is a large-scale customer-experience analytics platform at EXL, and Hiten leads its architecture and delivery. Each product module is its own React micro-frontend, a shared component library keeps them consistent, and NestJS service modules sit behind them. Optimizing calls between the frontend and its services cut API latency by 35%.',
      links: [{ label: 'See the EXL work', href: '#exl' }],
    }),
  },
  {
    id: 'ai',
    weight: 2,
    words: ['ai', 'llm', 'llms', 'agent', 'agents', 'genai', 'red team', 'red teaming', 'promptfoo', 'phoenix', 'arize', 'eval', 'evals', 'jailbreak', 'prompt injection', 'machine learning', 'ml'],
    answer: () => ({
      text: `At EXL, Hiten integrated Promptfoo red teaming into an internal app that tests multiple LLM agents from one place, running prompt injection, jailbreak and PII leakage suites. Hiten also set up Arize Phoenix tracing and evals, so failed runs and weak responses surface. Outside work, GuideMeCoach uses the OpenAI API, with response caching and usage quotas on every AI feature.`,
      links: [
        { label: 'See the EXL work', href: '#exl' },
        { label: 'See GuideMeCoach', href: '#guidemecoach' },
      ],
    }),
  },
  {
    id: 'exl',
    weight: 2,
    words: ['exl', 'current', 'currently', 'now', 'present', 'today', 'assistant manager'],
    answer: () => ({
      text: `Hiten has been an ${exl.role} at ${exl.company} since August 2025 (${exl.mode.toLowerCase()}), leading the architecture and delivery of CXLoop, a customer-experience analytics platform, and working on how LLM agents are tested and observed. Results so far: ${results(exl)}.`,
      links: [{ label: 'See the EXL work', href: '#exl' }],
    }),
  },
  {
    id: 'sourcefuse',
    weight: 2,
    words: ['sourcefuse', 'source fuse', 'previous', 'before', 'past', 'last job', 'mentor', 'mentored', 'mentoring'],
    answer: () => ({
      text: `Hiten was a ${sourcefuse.role} at ${sourcefuse.company} from January 2022 to August 2025 (${sourcefuse.mode.toLowerCase()}), building Angular and React apps and more than eight Node.js microservices across five enterprise projects. Results: ${results(sourcefuse)}. ${sourcefuse.note}`,
      links: [{ label: 'See the SourceFuse work', href: '#sourcefuse' }],
    }),
  },
  {
    id: 'results',
    weight: 2,
    words: ['impact', 'achievement', 'achievements', 'result', 'results', 'metric', 'metrics', 'numbers', 'accomplishment', 'accomplishments', 'latency', 'improve', 'improved'],
    answer: () => ({
      text: `Measured results from the resume: at EXL, ${results(exl)}. At SourceFuse, ${results(sourcefuse)}. ${sourcefuse.note}`,
      links: [{ label: 'See experience', href: '#experience' }],
    }),
  },
  {
    id: 'cloud',
    weight: 2,
    words: ['cloud', 'aws', 'gcp', 'google cloud', 'amazon', 'devops', 'deploy', 'deployment', 'deployments', 'serverless', 'ci', 'cd', 'ci cd', 'pipeline', 'pipelines', 'docker', 'kubernetes'],
    answer: () => {
      const cloud = skills.find((g) => g.layer === 'cloud')!;
      return {
        text: `${cloud.context} ${cloud.title}: ${list(cloud.items)}. At EXL, Hiten ships services on Cloud Run, Cloud Functions, and AWS Lambda with API Gateway, with CloudTrail auditing. At SourceFuse, GitHub Actions pipelines cut deployment time by 90%.`,
        links: [{ label: 'See skills', href: '#skills' }],
      };
    },
  },
  {
    id: 'education',
    weight: 2,
    words: ['education', 'degree', 'college', 'university', 'thapar', 'study', 'studied', 'btech', 'b tech', 'graduate', 'graduated'],
    answer: () => ({
      text: `Hiten has a B.Tech in Computer Science and Engineering from the Thapar Institute of Engineering & Technology in Patiala (${thapar.dates}). The final months overlapped with the first job, at SourceFuse.`,
      links: [{ label: 'Read the About section', href: '#about' }],
    }),
  },
  {
    id: 'contact',
    weight: 2,
    words: ['contact', 'email', 'mail', 'reach', 'hire', 'hiring', 'available', 'availability', 'connect', 'linkedin', 'github', 'leetcode', 'location', 'located', 'where', 'based', 'relocate', 'remote'],
    answer: () => ({
      text: `The best way to reach Hiten is by email at ${person.email}. Hiten is based in ${person.location}. Write about a role, a collaboration or a problem you're working through.`,
      links: contactLinks,
    }),
  },
  {
    id: 'resume',
    weight: 2,
    words: ['resume', 'cv'],
    answer: () => ({
      text: `This site covers what's on Hiten's resume: experience, projects, skills and education. For a copy of the resume itself, email ${person.email}.`,
      links: [{ label: 'Email Hiten', href: `mailto:${person.email}` }],
    }),
  },
  {
    id: 'projects',
    words: ['project', 'projects', 'built', 'build', 'portfolio', 'side', 'demo', 'apps', 'app'],
    answer: () => ({
      text: `Two public projects: ${projects.map((p) => `${p.name} (${lower(p.tagline.replace(/\.$/, ''))})`).join(' and ')}. Hiten built both alone. At EXL there's also CXLoop and an internal LLM agent testing app, which can be described but not linked.`,
      links: projects.map((p) => ({ label: `See ${p.name}`, href: `#${p.id}` })),
    }),
  },
  {
    id: 'skills',
    words: ['skill', 'skills', 'tech', 'technology', 'technologies', 'stack', 'language', 'languages', 'framework', 'frameworks', 'tools', 'know', 'good at', 'strengths'],
    answer: () => ({
      text:
        skills
          .filter((g) => g.layer)
          .map((g) => `${g.title}: ${list(g.items)}.`)
          .join(' ') + ` From personal projects: ${list(skills.find((g) => !g.layer)!.items)}.`,
      links: [{ label: 'See skills', href: '#skills' }],
    }),
  },
  {
    id: 'experience',
    words: ['experience', 'years', 'work', 'worked', 'career', 'job', 'jobs', 'history', 'background', 'companies', 'company', 'role', 'roles'],
    answer: () => ({
      text: `About five years. ${jobs.map((j) => `${j.role} at ${j.company} (${j.dates})`).join('; before that, ')}. The work spans React and Angular interfaces, Node.js microservices, event-driven data, and deployments on GCP and AWS, and now includes LLM agent testing.`,
      links: [{ label: 'See experience', href: '#experience' }],
    }),
  },
  {
    id: 'intro',
    words: ['who', 'about', 'yourself', 'himself', 'introduce', 'introduction', 'summary', 'hiten', 'tell'],
    answer: () => ({
      text: `${person.name} is a software engineer in ${person.location} with about five years across React interfaces, Node.js microservices and cloud deployments. Hiten is an Assistant Manager at EXL Services, leading the architecture of an analytics platform and red teaming LLM agents.`,
      links: [{ label: 'Read the About section', href: '#about' }],
    }),
  },
];

const greetings = ['hi', 'hello', 'hey', 'hii', 'namaste', 'yo'];
const thanks = ['thanks', 'thank', 'thx', 'great', 'cool', 'nice', 'ok', 'okay'];

export const suggestions = [
  'What does Hiten do at EXL?',
  'Tell me about the LLM agent testing',
  'What has Hiten built?',
  'Which technologies does Hiten use?',
  'How do I contact Hiten?',
];

const normalize = (s: string) =>
  ` ${s
    .toLowerCase()
    .replace(/[’']/g, '')
    .replace(/[^a-z0-9+#.]+/g, ' ')
    .replace(/\.(?=\s|$)/g, '')
    .trim()} `;
const has = (text: string, phrase: string) => text.includes(` ${phrase} `);

/** Skills named in the question, e.g. "Does Hiten know Kafka?". */
function skillAnswer(text: string): Answer | null {
  const found: { item: string; title: string; context: string; layer?: string }[] = [];
  for (const group of skills) {
    for (const item of group.items) {
      const variants = [item, item.replace(/\.js$/i, ''), item.replace(/\s*\(.*\)/, '')].map((v) => normalize(v).trim());
      if (variants.some((v) => v.length > 1 && has(text, v))) found.push({ item, title: group.title, context: group.context, layer: group.layer });
    }
  }
  if (!found.length) return null;
  const unique = found.filter((f, i) => found.findIndex((g) => g.item === f.item) === i).slice(0, 4);
  const lines = unique.map((f) => {
    if (f.layer) return `${f.item} is in Hiten's ${lower(layers[f.layer as keyof typeof layers])} skills (${lower(f.context.replace(/\.$/, ''))}).`;
    // Name only the projects that actually use it.
    const usedIn = projects.filter((p) => p.stack.some((t) => normalize(t).includes(normalize(f.item).trim()) || normalize(f.item).includes(normalize(t).trim())));
    return usedIn.length
      ? `Hiten used ${f.item} in ${list(usedIn.map((p) => p.name))}, a personal project.`
      : `${f.item} comes from Hiten's personal projects.`;
  });
  return { text: `Yes. ${lines.join(' ')}`, links: [{ label: 'See skills', href: '#skills' }] };
}

export function answer(question: string): Answer {
  const text = normalize(question);
  const words = text.trim().split(' ').filter(Boolean);
  if (!words.length) return fallback();

  let best: Topic | null = null;
  let bestScore = 0;
  for (const topic of topics) {
    const hits = topic.words.filter((w) => has(text, w)).length;
    const score = hits * (topic.weight ?? 1);
    if (score > bestScore) [best, bestScore] = [topic, score];
  }

  // A named technology is a sharper signal than general words like "skills" or "experience".
  if (!best || (best.weight ?? 1) < 2) {
    const skill = skillAnswer(text);
    if (skill) return skill;
  }
  if (best) return best.answer();
  if (words.every((w) => greetings.includes(w))) {
    return { text: 'Hi. Ask about Hiten’s experience, projects, skills or how to get in touch.' };
  }
  if (words.some((w) => thanks.includes(w))) return { text: 'Glad it helped. Anything else?' };
  return fallback();
}

function fallback(): Answer {
  return {
    text: `I can only answer from what’s on this site, and I couldn’t match that question. Try one of the suggestions, or ask Hiten directly at ${person.email}.`,
    links: [{ label: 'Email Hiten', href: `mailto:${person.email}` }],
  };
}
