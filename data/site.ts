/**
 * CENTRAL CONFIGURATION — edit personal details, skills, services and links here.
 * Anything left as an empty string is hidden from the site automatically.
 */
export const site = {
  name: 'Favour Shaba',
  title: 'Full-Stack Developer | Mobile App Developer | UI/UX Designer',
  location: 'Istanbul, Türkiye',
  domain: 'https://favourshaba.dev',
  // TODO: add your real email address (e.g. 'you@example.com'). Used by the contact form and links.
  email: 'contactme@favourshaba.dev',
  github: 'https://github.com/Mcibk32/',
  // TODO: add your LinkedIn profile URL. Hidden until filled in.
  linkedin: 'https://www.linkedin.com/in/favourshaba/',
  // Set to false to hide the availability badge in the hero.
  showAvailability: true,
  availabilityText: 'Open to freelance projects and remote roles',
  seoTitle: 'Favour Shaba | Full-Stack Developer, Mobile App Developer & UI/UX Designer',
  seoDescription:
    'Explore the portfolio of Favour Shaba, a Full-Stack Developer, Mobile App Developer and UI/UX Designer building modern websites, web applications and cross-platform mobile experiences.',
};

export const nav = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'UI/UX Design', href: '#design' },
  { label: 'Contact', href: '#contact' },
];

export const skillGroups = [
  { title: 'Frontend Development', icon: 'code', items: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React', 'Next.js'] },
  { title: 'Mobile Development', icon: 'phone', items: ['React Native', 'Expo', 'Flutter', 'Java'] },
  { title: 'Styling', icon: 'brush', items: ['Tailwind CSS', 'Bootstrap', 'Responsive web design'] },
  {
    title: 'UI/UX Design', icon: 'pen',
    items: ['User Interface Design', 'User Experience Design', 'Wireframing', 'Prototyping', 'Responsive Design', 'Design Systems'],
  },
  { title: 'Developer Tools', icon: 'git', items: ['Git', 'GitHub'] },
] as const;

export const services = [
  { icon: 'globe', title: 'Website Development',
    text: 'Responsive business websites, personal websites, corporate websites and landing pages.',
    benefit: 'A professional online presence that works on every device.' },
  { icon: 'layers', title: 'Web Application Development',
    text: 'Interactive web applications, business platforms and custom digital solutions.',
    benefit: 'Software shaped around how your business actually works.' },
  { icon: 'phone', title: 'Mobile Application Development',
    text: 'Cross-platform mobile applications using Flutter and React Native, with Java included where appropriate.',
    benefit: 'One product reaching users on both major platforms.' },
  { icon: 'pen', title: 'UI/UX Design',
    text: 'User research-informed interface planning, wireframes, prototypes and polished user interfaces.',
    benefit: 'Interfaces people understand quickly and enjoy using.' },
  { icon: 'dash', title: 'Admin Dashboard Development',
    text: 'Functional dashboards and management interfaces for businesses.',
    benefit: 'Clear control over your data and daily operations.' },
  { icon: 'wrench', title: 'Website Improvement and Maintenance',
    text: 'Fixing issues, improving performance, updating interfaces and adding new functionality.',
    benefit: 'An existing product that keeps getting better.' },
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
  /** Honest notes on design/development challenges and intended functionality. */
  notes: { heading: string; points: string[] }[];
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

// TODO: confirm each `status` is accurate before publishing.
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
    technologies: ['TypeScript', 'React', 'Tailwind CSS', 'Express', 'PostgreSQL', 'Drizzle ORM', 'React Native', 'Expo'],
    focus: ['Escrow flow', 'Trust and safety UX', 'Marketplace'],
    notes: [
      { heading: 'Design challenge', points: ['Making an escrow process feel simple and trustworthy to first-time users.', 'Showing transaction status clearly to both buyer and seller.'] },
      { heading: 'Intended functionality', points: ['Buyer and seller transaction journeys.', 'Funds held until the order is confirmed.', 'Dispute and support paths.'] },
    ],
    status: 'In development',
    statusNote: 'In development. The screens below are UI concepts that show the intended design; they are not screenshots of the running application.',
    shots: [
      concept('checkscrow', 'landing', 'Landing page', 'desktop', 'Explains the idea in one headline and shows the four stages of a trade, so a new visitor understands escrow before signing up.'),
      concept('checkscrow', 'dashboard', 'User dashboard', 'desktop', 'A home screen for active trades, funds held in escrow and anything waiting on the user.'),
      concept('checkscrow', 'trade-room', 'Trade room', 'desktop', 'One screen per trade: a status timeline, both parties, the item, and the actions available right now (confirm delivery or open a dispute).'),
      concept('checkscrow', 'payment', 'Wallet and payment', 'desktop', 'Wallet balance, recent activity and the choice of payment method when funding a trade.'),
      concept('checkscrow', 'mobile-trade', 'Mobile trade view', 'mobile', 'The same trade status and actions arranged for a phone, with large tap targets.'),
    ],
    github: '', liveUrl: '', caseStudyUrl: '',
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
    technologies: [], focus: ['Community', 'Conversation', 'Social UX'],
    notes: [{ heading: 'Design focus', points: ['Interfaces that encourage meaningful conversation.', 'Clear feeds, profiles and community spaces.'] }],
    status: 'In development',
    statusNote: 'In development. The screens below are UI concepts for the planned interface; they are not screenshots of a working product.',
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
    slug: 'aurelia-global', name: 'Aurelia Global', kind: 'Consultancy website',
    description: 'An international consultancy website project focused on education, travel and visa-related services.',
    intro: 'Aurelia Global is a consultancy website for education, travel and visa services, designed in a deep navy and gold identity.',
    objective: 'Explain education, travel and visa services in plain language and make booking a consultation easy.',
    roleTitle: 'Founder & Digital Product Lead',
    problem: 'Planning study abroad, travel or a visa application can mean scattered, confusing information and unclear next steps.',
    vision: 'A clear, trustworthy consultancy website that explains education, travel and visa services in plain language and makes booking a consultation easy.',
    featuresHeading: 'Planned features',
    features: ['A homepage that explains the three service areas', 'Travel and visa service pages', 'A study abroad section', 'Destination guides', 'A consultation request form'],
    role: ['Founded the project and lead its digital product direction.', 'Brand-led UI/UX design.', 'Responsive website design and development.'],
    technologies: [], focus: ['Service presentation', 'Responsive layout', 'Trust-building design'],
    notes: [{ heading: 'Design focus', points: ['Explaining education, travel and visa services in plain language.', 'A responsive layout that works for visitors on any device.'] }],
    status: 'In development',
    statusNote: 'In development. The screens below are UI concepts using the navy and gold direction; they are not the finished website.',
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
    features: ['A dashboard with assistant status and quick actions', 'A voice assistant view with live feedback', 'Spoken and typed conversation', 'Call controls', 'Voice and microphone settings'],
    role: ['Created the project and lead its product development.', 'UI/UX design of the desktop interface.', 'Interface and application development.'],
    technologies: [], focus: ['Voice interaction', 'Productivity', 'Communication workflows'],
    notes: [{ heading: 'Exploration', points: ['How voice commands fit into everyday desktop work.', 'Giving users clear feedback while the assistant listens and acts.'] }],
    status: 'In development',
    statusNote: 'In development. The screens below are UI concepts; the features they show are not claimed to be working yet.',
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

export const process = [
  { title: 'Discovery', text: "Understand the client's goals and requirements." },
  { title: 'Planning', text: 'Define the product structure and solution.' },
  { title: 'Design', text: 'Create the interface and user experience.' },
  { title: 'Development', text: 'Build the actual product.' },
  { title: 'Testing', text: 'Check functionality, responsiveness and quality.' },
  { title: 'Delivery', text: 'Deploy the completed solution.' },
];

export const whyMe = [
  { title: 'Design and development thinking', text: 'One person who can plan the interface and build it, so nothing gets lost between design and code.' },
  { title: 'Responsive, user-focused interfaces', text: 'Layouts that work from small phones to large monitors.' },
  { title: 'Modern web technologies', text: 'React, Next.js, TypeScript and Tailwind CSS.' },
  { title: 'Cross-platform mobile', text: 'Flutter and React Native for iOS and Android.' },
  { title: 'Attention to usability', text: 'Clear navigation, readable type and accessible interactions.' },
  { title: 'Practical business focus', text: 'Features chosen to solve a real problem, not to pad a list.' },
];
