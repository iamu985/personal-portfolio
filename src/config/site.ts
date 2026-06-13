/**
 * Site configuration with typed placeholder content.
 *
 * Responsibility:
 * - Centralize all personal/site content so it can be swapped for real data later.
 */

import type { Profile } from '../domain/entities/profile';
import type { NavigationItem } from '../domain/entities/navigation';
import type { ExperienceEntry } from '../domain/entities/experience';
import type { SkillCategory } from '../domain/entities/skill';

export const SITE_NAME = 'Frank Brano Gomez - Welcome';
export const SITE_DESCRIPTION =
  'Software engineer building intelligent systems that automate business complexity. Projects, engineering notes, and technical writing.';
export const SITE_URL = 'https://fbranog.online';

export const PROFILE: Profile = {
  name: 'Frank Brano Gomez',
  title: 'Software Engineer • Systems Architect • Automation Engineer',
  tagline: 'Building intelligent systems that automate business complexity.',
  status: 'available',
  statusLabel: 'Available for Work',
  location: 'Kalimpong, India',
  email: 'frankbranogomez@gmail.com',
  avatarUrl: '/images/avatar-placeholder.svg',
  resumeUrl: '/resume',
  socialLinks: [
    { platform: 'github', label: 'GitHub', url: 'https://github.com/iamu985' },
    { platform: 'linkedin', label: 'LinkedIn', url: 'https://linkedin.com/in/frank-brano-gomez' },
    { platform: 'email', label: 'Email', url: 'mailto:frankbranogomez@gmail.com' },
  ],
  stats: [
    { label: 'Years Experience', value: '6+', icon: 'briefcase' },
    { label: 'Projects Completed', value: '24', icon: 'rocket' },
    { label: 'Technologies', value: '30+', icon: 'layers' },
    { label: 'Certifications', value: '5', icon: 'award' },
    { label: 'Location', value: 'Bengaluru', icon: 'map-pin' },
  ],
};

export const CARD_NAVIGATION: readonly NavigationItem[] = [
  { id: 'about', label: 'About', href: '/#about' },
  { id: 'experience', label: 'Experience', href: '/#experience' },
  { id: 'projects', label: 'Projects', href: '/projects' },
  { id: 'skills', label: 'Skills', href: '/#skills' },
  { id: 'blog', label: 'Blog', href: '/blog' },
  { id: 'contact', label: 'Contact', href: '/#contact' },
];

export interface AboutContent {
  readonly careerStory: readonly string[];
  readonly missionStatement: string;
  readonly engineeringPhilosophy: string;
  readonly coreValues: readonly string[];
}

export const ABOUT: AboutContent = {
  careerStory: [
    'I am a Software Engineer specializing in automation, integrations, intelligent systems, and platform architecture. My work begins long before code is written. I believe the most valuable solutions come from understanding how a business operates, where inefficiencies exist, and which constraints are limiting growth.',
    'I work closely with clients to understand their workflows, identify bottlenecks, and uncover opportunities for improvement. Once the problem is fully understood, I design and build systems that reduce manual work, improve reliability, and create scalable processes. Over the years I have built workflow automation platforms, AI-powered systems, integration solutions, plugin ecosystems, API platforms, and business-critical software that streamline operations and increase efficiency.',
  ],

  missionStatement:
    'I immerse myself in your business processes, uncover hidden inefficiencies, and build systems that help your company grow.',

  engineeringPhilosophy:
    'First understand the business. Then design the system. Then automate the work.',

  coreValues: [
    'Understand before building',
    'Outcomes over technology trends',
    'Systems that scale with the business',
    'Practicality over complexity',
  ],
};

export const EXPERIENCE: readonly ExperienceEntry[] = [
  {
    company: 'Acme Systems',
    position: 'Senior Software Engineer',
    startDate: '2023-04',
    endDate: null,
    achievements: [
      'Designed a queue-backed workflow engine processing 2M+ step executions per month.',
      'Cut integration onboarding time from weeks to days with a typed connector framework.',
      'Led adoption of observability standards across 8 services.',
    ],
  },
  {
    company: 'Flowline Labs',
    position: 'Automation Engineer',
    startDate: '2021-01',
    endDate: '2023-03',
    achievements: [
      'Built Node-RED based orchestration replacing 40+ brittle cron scripts.',
      'Introduced contract testing for event-driven integrations, reducing incidents by 60%.',
    ],
  },
  {
    company: 'Brightstack',
    position: 'Backend Engineer',
    startDate: '2019-06',
    endDate: '2020-12',
    achievements: [
      'Shipped REST and webhook APIs powering 3 customer-facing products.',
      'Migrated a monolith persistence layer to PostgreSQL with zero-downtime cutover.',
    ],
  },
];

export const SKILL_CATEGORIES: readonly SkillCategory[] = [
  {
    id: 'backend',
    label: 'Backend',
    skills: [
      { name: 'Node.js', description: 'Primary runtime for APIs and workers.' },
      { name: 'Python', description: 'Automation, data pipelines, and agent systems.' },
      { name: 'FastAPI', description: 'Typed Python services with OpenAPI-first design.' },
    ],
  },
  {
    id: 'frontend',
    label: 'Frontend',
    skills: [
      { name: 'TypeScript', description: 'Strict typing across the whole stack.' },
      { name: 'React', description: 'Interactive islands and admin interfaces.' },
      { name: 'Astro', description: 'Static-first sites with selective hydration.' },
    ],
  },
  {
    id: 'databases',
    label: 'Databases',
    skills: [
      { name: 'PostgreSQL', description: 'Default database — modeling, tuning, advisory locks.' },
      { name: 'Redis', description: 'Queues, caching, and rate limiting.' },
    ],
  },
  {
    id: 'cloud',
    label: 'Cloud',
    skills: [
      { name: 'Cloudflare', description: 'Pages, Workers, and edge delivery.' },
      { name: 'Supabase', description: 'Auth, Postgres, and storage for product backends.' },
      { name: 'AWS', description: 'S3, Lambda, and SQS for event-driven workloads.' },
    ],
  },
  {
    id: 'devops',
    label: 'DevOps',
    skills: [
      { name: 'Docker', description: 'Reproducible local and CI environments.' },
      { name: 'GitHub Actions', description: 'CI/CD pipelines and release automation.' },
    ],
  },
  {
    id: 'automation',
    label: 'Automation',
    skills: [
      { name: 'Node-RED', description: 'Visual orchestration for business workflows.' },
      { name: 'Workflow Engines', description: 'Durable, replayable business process execution.' },
    ],
  },
  {
    id: 'ai',
    label: 'AI',
    skills: [
      { name: 'LLM Orchestration', description: 'Multi-agent coordination with budgets and guardrails.' },
      { name: 'LangGraph', description: 'Stateful agent graphs for production workloads.' },
    ],
  },
];
