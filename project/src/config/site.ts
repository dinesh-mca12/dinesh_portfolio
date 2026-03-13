export const siteConfig = {
  name: 'Dinesh A',
  githubUsername: 'dinesh-mca12',
  linkedinUrl: 'https://linkedin.com/in/dinesh-a-503221313',
  email: 'dineshk11239@gmail.com',
  phone: '+91 7708969064',
  location: 'Tirupur, Tamil Nadu, India',
  resumeUrl: 'https://drive.google.com/file/d/12aARoTGGyAi_OiHAI1KmOkPdguuxmqHD/view?usp=drive_link',
  videoIntroUrl: '',
  availability: ['Freelance', 'Full-time', 'Consulting', 'Contract', 'Mentoring', 'Trainer'],
  defaultTheme: 'sunset' as ThemePersonality,
};

export type ThemePersonality = 'neon' | 'sunset' | 'oceanic' | 'forest';

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  quote: string;
}

export interface WritingPost {
  id: string;
  slug: string;
  title: string;
  summary: string;
  publishedAt: string;
  tags: string[];
  content: string;
}

export interface ChangelogEntry {
  id: string;
  date: string;
  title: string;
  details: string;
  type: 'feature' | 'improvement' | 'fix';
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface NowUpdate {
  id: string;
  title: string;
  status: 'in-progress' | 'shipping' | 'learning';
  detail: string;
}

export interface CaseStudyContent {
  problem: string;
  constraints: string[];
  architecture: string[];
  tradeOffs: string[];
  outcomes: string[];
}

export const defaultTestimonials: Testimonial[] = [
  {
    id: 't1',
    name: 'Frontend Team Feedback',
    role: 'React Developer Internship',
    company: 'Fuzionest Pvt Ltd',
    quote:
      'Contributed responsive React UI improvements quickly and collaborated effectively on usability-focused refinements during internship delivery.',
  },
  {
    id: 't2',
    name: 'Training Impact Snapshot',
    role: 'Programming Language Trainer',
    company: 'TCDS Computer Education',
    quote:
      'Delivered practical sessions in C, C++, Java, Python, and web technologies while mentoring learners with hands-on problem solving.',
  },
  {
    id: 't3',
    name: 'Research Recognition',
    role: 'Best Paper Award',
    company: 'ICCICT-2K26',
    quote:
      'Awarded for work on AI-powered context-aware cybersecurity using federated learning for real-time zero-day attack detection.',
  },
];

export const defaultNowUpdates: NowUpdate[] = [
  {
    id: 'n1',
    title: 'Expanding MERN logistics and delivery workflows',
    status: 'shipping',
    detail: 'Refining full-stack delivery management features with better flow visibility and maintainable modules.',
  },
  {
    id: 'n2',
    title: 'Strengthening React architecture and UI systems',
    status: 'learning',
    detail: 'Improving component scalability, reusable hooks, and polished interaction design for production-grade UX.',
  },
  {
    id: 'n3',
    title: 'Applied AI cybersecurity experimentation',
    status: 'in-progress',
    detail: 'Continuing context-aware security research inspired by federated-learning based threat detection experiments.',
  },
];

export const defaultWritingPosts: WritingPost[] = [
  {
    id: 'w1',
    slug: 'mern-ecommerce-architecture-notes',
    title: 'Building a Full-Stack E-Commerce Platform with MERN',
    summary: 'Architecture notes from implementing authentication, product flows, admin operations, and scalable APIs.',
    publishedAt: '2026-03-05',
    tags: ['MERN', 'Architecture', 'Full Stack'],
    content:
      'This note covers how the e-commerce system was structured end-to-end, including admin dashboard modules, order pipelines, and practical deployment decisions.',
  },
  {
    id: 'w2',
    slug: 'job-portal-role-based-design',
    title: 'Role-Based Design in an Online Job Recruitment Platform',
    summary: 'Lessons from building separate admin and job-seeker journeys with clean module boundaries.',
    publishedAt: '2026-02-26',
    tags: ['Product Design', 'Role-Based Access', 'Web Development'],
    content:
      'I break down how the recruitment system handled role-based workflows, resume uploads, and application lifecycle visibility across dashboards.',
  },
  {
    id: 'w3',
    slug: 'federated-learning-zero-day-detection',
    title: 'Federated Learning for Context-Aware Zero-Day Detection',
    summary: 'Research reflections on designing real-time AI-assisted cybersecurity systems with privacy-aware learning.',
    publishedAt: '2026-02-14',
    tags: ['Cybersecurity', 'AI', 'Research'],
    content:
      'This article summarizes the core idea behind our award-winning paper and the practical trade-offs in training distributed models for threat detection.',
  },
];

export const defaultChangelog: ChangelogEntry[] = [
  {
    id: 'c1',
    date: '2026-03-10',
    title: 'Portfolio Experience Expansion',
    details: 'Added case studies, command palette, theme personalities, metrics dashboard, and AI assistant.',
    type: 'feature',
  },
  {
    id: 'c2',
    date: '2026-03-09',
    title: 'Supabase Content Schema',
    details: 'Introduced relational content tables with RLS policies and indexed access paths.',
    type: 'improvement',
  },
  {
    id: 'c3',
    date: '2026-03-08',
    title: 'Contact Reliability Fixes',
    details: 'Improved form validation and standardized success/error handling states.',
    type: 'fix',
  },
];

export const defaultFAQ: FAQItem[] = [
  {
    id: 'f1',
    question: 'What stack do you prefer?',
    answer: 'My primary stack is MERN (MongoDB, Express.js, React.js, Node.js), with additional experience in PHP/MySQL and Supabase-based applications.',
  },
  {
    id: 'f2',
    question: 'What roles are you actively targeting?',
    answer: 'React Frontend, Full Stack MERN, and product-focused software engineering roles where I can ship features end-to-end.',
  },
  {
    id: 'f3',
    question: 'Do you have teaching or mentoring experience?',
    answer: 'Yes. I work as a part-time programming language trainer, conducting practical sessions in C, C++, Java, Python, and web technologies.',
  },
  {
    id: 'f4',
    question: 'Do you work on research-oriented projects?',
    answer: 'Yes. I published work on AI-powered context-aware cybersecurity and received a Best Paper Award at ICCICT-2K26.',
  },
];
