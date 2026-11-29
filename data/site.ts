/**
 * CENTRAL CONFIGURATION — edit personal details, skills, services and links here.
 * Anything left as an empty string is hidden from the site automatically.
 */
export const site = {
  name: 'Favour Shaba',
  title: 'Software Developer | Technology Entrepreneur | Digital Product Builder',
  location: 'Istanbul, Türkiye',
  domain: 'https://www.favourshaba.dev',
  email: 'contactme@favourshaba.dev',
  github: 'https://github.com/Mcibk32/',
  linkedin: 'https://www.linkedin.com/in/favourshaba/',
  // Set to false to hide the availability badge in the hero.
  showAvailability: true,
  portraitAlt: 'Portrait of Favour Shaba, wearing a navy-blue collared shirt.',
  availabilityText: 'Open to freelance projects and remote roles',
  seoTitle: 'Favour Shaba | Software Developer & Digital Product Builder',
  seoDescription:
    'Software developer and technology entrepreneur building web applications and digital products with React, Next.js, TypeScript, Node.js and PostgreSQL.',
};

export const nav = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

/**
 * Skills shown publicly. Each item is supported by public code (github.com/Mcibk32) or by the
 * stacks you listed for your own projects. Unverified items are kept in `skillsPendingVerification`
 * and are NOT displayed until you confirm them.
 */
export const skillGroups = [
  { title: 'Frontend Development', icon: 'code', items: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Next.js', 'Vite', 'Responsive web design'] },
  { title: 'Backend Development', icon: 'server', items: ['Node.js', 'Express', 'REST API design', 'Authentication (Clerk, JWT)', 'Payment integration (Paystack)', 'Webhook handling', 'Rate limiting and security headers'] },
  { title: 'Programming Languages', icon: 'code', items: ['TypeScript', 'JavaScript', 'SQL'] },
  { title: 'Databases', icon: 'database', items: ['PostgreSQL', 'Relational schema design', 'Drizzle ORM'] },
  { title: 'Frameworks and Libraries', icon: 'layers', items: ['React', 'Next.js', 'Express', 'Tailwind CSS', 'Capacitor', 'Clerk'] },
  { title: 'Mobile', icon: 'phone', items: ['Capacitor (Android)', 'React Native', 'Expo'] },
  { title: 'Cloud and Deployment', icon: 'globe', items: ['Railway', 'Cloudflare (DNS and email routing)', 'Git-based deployment'] },
  { title: 'Development Tools', icon: 'git', items: ['Git', 'GitHub', 'npm', 'Vite'] },
  { title: 'Software Architecture', icon: 'layers', items: ['Client and API separation', 'One API for web and mobile', 'Role-based admin access', 'Audit and activity logging', 'Payment webhooks'] },
] as const;

/** Technologies you can currently learn: add real items here and a "Currently learning" block appears. */
export const learning: string[] = [];

/** Previously listed but NOT backed by any public code, so hidden until you confirm them. */
export const skillsPendingVerification = ['Flutter', 'Java', 'Bootstrap', 'Turborepo', 'pnpm workspaces', 'Tauri'];

export const services = [
  { icon: 'globe', title: 'Website Development', project: 'aurelia-global',
    text: 'Fast, responsive websites and landing pages built with React and Next.js.',
    benefit: 'A professional online presence that works on every device.' },
  { icon: 'layers', title: 'Web Application Development', project: 'checkscrow',
    text: 'Interactive web applications with Node.js and PostgreSQL back ends: accounts, payments, dashboards and workflows.',
    benefit: 'Software shaped around how your business actually works.' },
  { icon: 'server', title: 'Software Product Development', project: 'checkscrow',
    text: 'From product idea to a working system: interface, API, database and deployment, built and iterated in stages.',
    benefit: 'One person accountable for the whole product, end to end.' },
  { icon: 'dash', title: 'Business Website Development', project: '',
    text: 'Clear, trustworthy websites that present your services, answer common questions and make it easy to get in touch.',
    benefit: 'Visitors understand what you offer and how to reach you.' },
  { icon: 'pen', title: 'UI Implementation', project: 'jukwaa',
    text: 'Turning designs and wireframes into accessible, pixel-careful interfaces with Tailwind CSS and React.',
    benefit: 'Designs that survive the move into real code.' },
  { icon: 'wrench', title: 'Technical Consulting', project: '',
    text: 'Practical advice on architecture, technology choices and delivery for early-stage digital products.',
    benefit: 'Sound technical decisions before money is spent on code.' },
] as const;

export type ProjectStatus = 'Concept' | 'In development' | 'Completed' | 'Private';

/** One interface preview. Set `image` to a real screenshot in /public/projects/ when you have one; without it a labelled "UI Concept" is drawn. */
export interface Shot {
  id: string;
  title: string;
  /** Explains what this part of the interface is for. */
  explains: string;
  device: 'desktop' | 'mobile';
  /** Real screenshot path under /public (e.g. '/projects/checkscrow/dashboard.webp'). Empty = UI concept. */
  image: string;
  imageSize?: { w: number; h: number };
  alt: string;
}

export interface Project {
  slug: string;
  name: string;
  kind: string;
  description: string;
  /** Your title on this project, shown on the card and page. */
  roleTitle: string;
  intro: string;
  /** The problem the project responds to (keep factual; no invented statistics). */
  problem: string;
  /** Where the product is heading. */
  vision: string;
  objective: string;
  role: string[];
  featuresHeading: string;
  features: string[];
  /** Technologies ACTUALLY used. Leave empty until confirmed — nothing is shown when empty. */
  technologies: string[];
  /** Descriptive focus areas (not technologies). */
  focus: string[];
  /** Label for `technologies`: 'Technologies used' only for what is really used; otherwise 'Planned architecture' / 'Planned direction'. */
  techLabel: string;
  decisionsHeading: string;
  /** Genuine design/development decisions. Leave empty rather than invent. */
  decisions: { title: string; text: string }[];
  /** Genuine challenges and the approach taken. Leave empty rather than invent. */
  challenges: { title: string; text: string }[];
  /** Work genuinely done so far. Leave empty if unsure. */
  workDone: string[];
  status: ProjectStatus;
  /** Plain-language statement of where the project really is. */
  statusNote: string;
  /** First shot is the main preview and must be a desktop screen. */
  shots: Shot[];
  github: string;
  liveUrl: string;
  caseStudyUrl: string;
}

/**
 * Real screenshots you have added to /public/projects/<slug>/<shot-id>.webp.
 * Add the key here (e.g. 'checkscrow/dashboard') once the file exists and that shot switches from "UI Concept" to "Screenshot".
 */
const available = new Set<string>([]);

const names: Record<string, string> = { checkscrow: 'Checkscrow', jukwaa: 'Jukwaa', 'aurelia-global': 'Aurelia Global', 'voicepilot-ai': 'VoicePilot AI' };

const concept = (slug: string, id: string, title: string, device: 'desktop' | 'mobile', explains: string): Shot => {
  const key = `${slug}/${id}`;
  const real = available.has(key);
  return {
    id, title, explains, device,
    image: real ? `/projects/${key}.webp` : '',
    alt: real ? `Screenshot of the ${title.toLowerCase()} screen in ${names[slug]}.` : `UI concept of the ${title.toLowerCase()} screen for ${names[slug]}. A design exploration, not a screenshot of working software.`,
  };
};

export const projects: Project[] = [
  {
    slug: 'checkscrow', name: 'Checkscrow', kind: 'Fintech / marketplace',
    description: 'A Nigerian escrow and marketplace platform designed to support safer transactions between buyers and sellers, with web and mobile apps in development.',
    intro: 'Checkscrow is an escrow platform for buyers and sellers in Nigeria. A trade holds the buyer’s payment until the order is confirmed, so both sides can see what has happened and what comes next.',
    objective: 'Make an escrow process feel simple and trustworthy to first-time users, with a single clear screen for each trade.',
    roleTitle: 'Founder & Full-Stack Developer',
    problem: 'Buying and selling online often depends on trust between people who have never met. Paying first leaves the buyer exposed, and delivering first leaves the seller exposed.',
    vision: 'One clear trade room per transaction: payment is held until the buyer confirms the order, both sides see the same status, and support and dispute paths are built in. Web and mobile apps share one backend.',
    featuresHeading: 'Key features',
    features: ['Escrow trades with a clear status timeline for buyer and seller', 'A wallet and payment funding through payment providers', 'Identity verification for users', 'Dispute and support paths', 'An admin workspace for staff', 'A companion mobile app'],
    role: ['Founded the project and lead its product direction.', 'UI/UX design of the web and mobile interfaces.', 'Full-stack web development.', 'Mobile app development.'],
    technologies: ["TypeScript", "React", "Tailwind CSS", "Node.js", "Express", "PostgreSQL", "Clerk", "Capacitor", "Drizzle ORM", "Paystack", "React Native", "Expo"],
    focus: ['Escrow flow', 'Trust and safety UX', 'Marketplace'],
    techLabel: "Technologies used",
    decisionsHeading: "Important development decisions",
    decisions: [{"title": "Escrow funds kept separate from business funds", "text": "The payment design separates money held in escrow from the business’s own funds, so funds held for a trade are accounted for on their own."}, {"title": "Every trade and payment tracked in the database", "text": "Transaction records are designed so the state of each trade and payment can be traced from start to finish."}, {"title": "Payment events handled through webhooks", "text": "Payment-provider (Paystack) events are processed on the server through webhook handling."}, {"title": "One trade, one screen", "text": "Each trade has a single trade room showing its status, both parties and the actions available."}, {"title": "One back end for web and mobile", "text": "The web app and the Expo mobile app are designed to use the same back-end API."}],
    challenges: [{"title": "A reliable payment and escrow architecture", "text": "Making payments, transaction tracking, payment-provider integration, webhook handling and the separation of business and escrow funds work together reliably. This is the core engineering challenge of the project and it is still being developed."}],
    workDone: ["Payment-provider (Paystack) integration and webhook handling", "Database design with PostgreSQL and Drizzle ORM", "Transaction tracking", "A REST API back end in Node.js and Express", "Web and mobile (Expo) app development", "Clerk authentication with JWT-secured sessions and a separate manual-login path", "Wallet, deposits, withdrawals to resolved bank accounts and KYC status endpoints", "Full escrow lifecycle in the API: create, fund, deliver, confirm, cancel and dispute, with in-trade chat", "Admin endpoints for user status and roles, plus activity and audit logging", "Security hardening: Helmet, rate limiting and a production rule that forbids the local database fallback", "Android packaging with Capacitor (public repository: checkscrow-android), with more than 60 API routes in the server"],
    status: 'In development',
    statusNote: 'In development. The screens below are UI concepts that show the intended design; they are not screenshots of the running application. The payment and escrow functionality described here is part of ongoing development and should not be read as a launched product.',
    shots: [
      concept('checkscrow', 'landing', 'Landing page', 'desktop', 'Explains the idea in one headline and shows the four stages of a trade, so a new visitor understands escrow before signing up.'),
      concept('checkscrow', 'dashboard', 'User dashboard', 'desktop', 'A home screen for active trades, funds held in escrow and anything waiting on the user.'),
      concept('checkscrow', 'trade-room', 'Trade room', 'desktop', 'One screen per trade: a status timeline, both parties, the item, and the actions available right now (confirm delivery or open a dispute).'),
      concept('checkscrow', 'payment', 'Wallet and payment', 'desktop', 'Wallet balance, recent activity and the choice of payment method when funding a trade.'),
      concept('checkscrow', 'mobile-trade', 'Mobile trade view', 'mobile', 'The same trade status and actions arranged for a phone, with large tap targets.'),
    ],
    github: 'https://github.com/Mcibk32/checkscrow-android', liveUrl: '', caseStudyUrl: '',
  },
  {
    slug: 'jukwaa', name: 'Jukwaa', kind: 'Social platform',
    description: 'A social networking platform project focused on connecting people, encouraging conversations and promoting African-centred culture, technology and community.',
    intro: 'Jukwaa is a social platform project with an African-centred, global outlook. The interface aims to feel as familiar and modern as any international social network while giving community and culture a central place.',
    objective: 'Design feeds, profiles and community spaces that encourage meaningful conversation.',
    roleTitle: 'Founder & Product Developer',
    problem: 'Most large social platforms are built for a global audience. Jukwaa explores a space where African culture, technology and community are first-class, without losing the familiar feel of a modern social network.',
    vision: 'A modern social platform with an African-centred identity and a global outlook, built around conversation, communities and discovery.',
    featuresHeading: 'Planned features',
    features: ['A main feed with a post composer', 'User profiles', 'Communities and discovery', 'A mobile-friendly feed experience'],
    role: ['Founded the project and lead its product direction.', 'UI/UX design of the feed, profile and community screens.', 'Interface and front-end development.'],
    technologies: ["Next.js", "TypeScript", "Expo / React Native", "PostgreSQL", "Drizzle ORM", "pnpm workspaces", "Turborepo"], focus: ['Community', 'Conversation', 'Social UX'],
    techLabel: "Planned architecture",
    decisionsHeading: "Planned design decisions",
    decisions: [{"title": "A modular monorepo", "text": "The planned architecture uses pnpm workspaces and Turborepo so web and mobile can share code and tooling."}, {"title": "One product on web and mobile", "text": "Next.js for the web app and Expo / React Native for mobile, designed as one cross-platform product."}, {"title": "PostgreSQL with Drizzle ORM", "text": "Planned as the data layer."}],
    challenges: [],
    workDone: [],
    status: 'In development',
    statusNote: 'In development. The screens below are UI concepts for the planned interface; they are not screenshots of a working product. The architecture described here is planned; it is not a completed production system.',
    shots: [
      concept('jukwaa', 'feed', 'Main feed', 'desktop', 'A three-column layout: navigation, a feed with a post composer, and suggested communities.'),
      concept('jukwaa', 'profile', 'User profile', 'desktop', 'Cover, identity and tabs for posts, replies, media and communities.'),
      concept('jukwaa', 'create-post', 'Post creation', 'desktop', 'A focused composer with media options and a choice of where to post.'),
      concept('jukwaa', 'communities', 'Communities and discovery', 'desktop', 'A searchable grid for finding and joining communities.'),
      concept('jukwaa', 'mobile-feed', 'Mobile feed', 'mobile', 'Feed tabs and a bottom navigation bar for one-handed use.'),
    ],
    github: '', liveUrl: '', caseStudyUrl: '',
  },
  {
    slug: 'aurelia-global', name: 'Aurelia Global', kind: 'Business & digital product',
    description: 'An international travel, education, visa consultancy and tourism business, with its digital presence and brand direction in development.',
    intro: 'Aurelia Global is an international travel, education, visa consultancy and tourism business. This project covers its digital presence and brand direction, in a deep navy and gold identity.',
    objective: 'Explain education, travel and visa services in plain language and make booking a consultation easy.',
    roleTitle: 'Founder & Digital Product Lead',
    problem: 'Planning study abroad, travel or a visa application can mean scattered, confusing information and unclear next steps.',
    vision: 'A clear, trustworthy digital presence that explains education, travel and visa services in plain language and makes booking a consultation easy.',
    featuresHeading: 'Planned features',
    features: ['A homepage that explains the three service areas', 'Travel and visa service pages', 'A study abroad section', 'Destination guides', 'A consultation request form'],
    role: ['Founded the business and lead its digital product direction.', 'Brand and interface direction in the navy and gold identity.', 'Planning the website and how services are presented.'],
    technologies: [], focus: ['Service presentation', 'Responsive layout', 'Trust-building design'],
    techLabel: "Technologies used",
    decisionsHeading: "Important development decisions",
    decisions: [],
    challenges: [],
    workDone: [],
    status: 'In development',
    statusNote: 'In development. The screens below are UI concepts using the navy and gold direction; they are not a finished website or a custom software platform.',
    shots: [
      concept('aurelia-global', 'home', 'Homepage', 'desktop', 'A clear promise, the three service areas and a prominent consultation button.'),
      concept('aurelia-global', 'visa', 'Travel and visa services', 'desktop', 'Service cards that let a visitor pick the kind of support they need.'),
      concept('aurelia-global', 'study', 'Study abroad', 'desktop', 'A four-step path from choosing a course to arrival, with a short enquiry panel.'),
      concept('aurelia-global', 'destinations', 'Destinations', 'desktop', 'Country guides in a consistent card layout.'),
      concept('aurelia-global', 'consultation', 'Consultation', 'desktop', 'A short form and contact details for booking a consultation.'),
    ],
    github: '', liveUrl: '', caseStudyUrl: '',
  },
  {
    slug: 'voicepilot-ai', name: 'VoicePilot AI', kind: 'AI desktop assistant',
    description: 'An AI-powered desktop assistant in development, exploring natural voice interaction, productivity and intelligent communication workflows.',
    intro: 'VoicePilot AI is a desktop assistant in development. The interface explores how voice can fit into everyday desktop work, with clear feedback while the assistant listens.',
    objective: 'Give users obvious feedback about what the assistant is hearing, doing and saying, with simple controls.',
    roleTitle: 'Creator & Product Developer',
    problem: 'Desktop work means constant switching between tools. Voice could reduce that friction, but only if the user can always see what the assistant is hearing and doing.',
    vision: 'A desktop assistant with natural voice interaction, clear listening feedback and simple controls, exploring productivity and communication workflows.',
    featuresHeading: 'Planned features',
    features: ['Natural voice interaction', 'Communication automation workflows', 'AI integration', 'A desktop interface with clear listening feedback, call controls and voice settings'],
    role: ['Created the project and lead its product development.', 'UI/UX design of the desktop interface.', 'Interface and application development.'],
    technologies: ["Tauri"], focus: ['Voice interaction', 'Productivity', 'Communication workflows'],
    techLabel: "Planned direction",
    decisionsHeading: "Planned design decisions",
    decisions: [{"title": "A desktop application built with Tauri", "text": "The project direction is a Tauri desktop application, with a roadmap covering voice interaction, communication automation and AI integration."}],
    challenges: [],
    workDone: [],
    status: 'In development',
    statusNote: 'In development. The screens below are UI concepts; the features they show are not claimed to be working yet. The roadmap features are planned; the complete application is not finished.',
    shots: [
      concept('voicepilot-ai', 'dashboard', 'Desktop dashboard', 'desktop', 'Assistant status, quick actions and recent sessions in one place.'),
      concept('voicepilot-ai', 'assistant', 'Voice assistant', 'desktop', 'A listening state with a live waveform and transcript area.'),
      concept('voicepilot-ai', 'conversation', 'Conversation', 'desktop', 'A chat view where the user can speak or type.'),
      concept('voicepilot-ai', 'call-controls', 'Call controls', 'desktop', 'Mute, hold, notes and end-call controls beside a live notes panel.'),
      concept('voicepilot-ai', 'settings', 'Voice settings', 'desktop', 'Voice choice, microphone sensitivity and a few toggles.'),
    ],
    github: '', liveUrl: '', caseStudyUrl: '',
  },
];

export const workProcess = [
  { title: 'Discovery', text: "Understand the client's goals and requirements." },
  { title: 'Planning', text: 'Define the product structure and solution.' },
  { title: 'Design', text: 'Create the interface and user experience.' },
  { title: 'Development', text: 'Build the actual product.' },
  { title: 'Testing', text: 'Check functionality, responsiveness and quality.' },
  { title: 'Delivery', text: 'Deploy the completed solution.' },
];


export interface WhyMeItem { title: string; text: string }

/** "Why Work With Me" points. Keep each one factual and backed by real work: no invented achievements. */
export const whyMe: WhyMeItem[] = [
  { title: 'Design and development thinking', text: 'One person who can plan the interface and build it, so nothing gets lost between design and code.' },
  { title: 'Responsive, user-focused interfaces', text: 'Layouts that work from small phones to large monitors.' },
  { title: 'Modern web technologies', text: 'React, Next.js, TypeScript, Tailwind CSS, Node.js and PostgreSQL.' },
  { title: 'Mobile-ready products', text: 'Web and Android from one codebase with Capacitor, and one API serving both.' },
  { title: 'Attention to usability', text: 'Clear navigation, readable type and accessible interactions.' },
  { title: 'Practical business focus', text: 'Features chosen to solve a real problem, not to pad a list.' },
];

/**
 * Verified milestones taken from public GitHub history (github.com/Mcibk32). Dates are commit dates.
 * Add more here as you publish work.
 */
export const journey = [
  { date: 'March 2026', title: 'Published an ebook landing site', text: 'First public repository on GitHub: a single-page site for an ebook.', href: 'https://github.com/Mcibk32/Ebook' },
  { date: 'August 2026', title: 'Began the Checkscrow Android and API codebase', text: 'Built an Express and PostgreSQL back end with Clerk authentication and Paystack payment services, packaged for Android with Capacitor.', href: 'https://github.com/Mcibk32/checkscrow-android' },
  { date: 'November 2026', title: 'Built this portfolio', text: 'Designed and built this site with Next.js, TypeScript and Tailwind CSS. The source is public on GitHub.', href: 'https://github.com/Mcibk32/favourshaba-portfolio' },
];

export interface Role { title: string; organisation: string; period: string; summary: string }
/**
 * FORMAL EXPERIENCE: PLACEHOLDER.
 * Add real roles, education or certifications here, e.g.
 * { title: 'Job title', organisation: 'Company', period: '2024 – 2025', summary: 'What you did.' }
 * Nothing is invented. While this list is empty, no formal roles are shown on the live site.
 */
export const experience: Role[] = [];
