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

export interface Project {
  slug: string;
  name: string;
  kind: string;
  description: string;
  /** Technologies ACTUALLY used. Leave empty until confirmed — nothing is shown when empty. */
  technologies: string[];
  /** Descriptive focus areas (not technologies). */
  focus: string[];
  /** Honest notes on design/development challenges and intended functionality. */
  notes: { heading: string; points: string[] }[];
  status: ProjectStatus;
  /** Path under /public to a real screenshot (e.g. '/projects/checkscrow.png'). Empty = labelled concept mockup. */
  thumbnail: string;
  github: string;
  liveUrl: string;
  caseStudyUrl: string;
}

// TODO: confirm each `status` is accurate before publishing.
export const projects: Project[] = [
  {
    slug: 'checkscrow', name: 'Checkscrow', kind: 'Fintech / marketplace',
    description: 'A Nigerian marketplace and escrow platform concept designed to support safer transactions between buyers and sellers.',
    technologies: [], focus: ['Escrow flow', 'Trust and safety UX', 'Marketplace'],
    notes: [
      { heading: 'Design challenge', points: ['Making an escrow process feel simple and trustworthy to first-time users.', 'Showing transaction status clearly to both buyer and seller.'] },
      { heading: 'Intended functionality', points: ['Buyer and seller transaction journeys.', 'Funds held until the order is confirmed.', 'Dispute and support paths.'] },
    ],
    status: 'Concept', thumbnail: '', github: '', liveUrl: '', caseStudyUrl: '',
  },
  {
    slug: 'jukwaa', name: 'Jukwaa', kind: 'Social platform',
    description: 'A social networking platform project focused on connecting people, encouraging conversations and promoting African-centred culture, technology and community.',
    technologies: [], focus: ['Community', 'Conversation', 'Social UX'],
    notes: [
      { heading: 'Design focus', points: ['Interfaces that encourage meaningful conversation.', 'Clear feeds, profiles and community spaces.'] },
    ],
    status: 'In development', thumbnail: '', github: '', liveUrl: '', caseStudyUrl: '',
  },
  {
    slug: 'aurelia-global', name: 'Aurelia Global', kind: 'Consultancy website',
    description: 'An international consultancy website project focused on education, travel and visa-related services.',
    technologies: [], focus: ['Service presentation', 'Responsive layout', 'Trust-building design'],
    notes: [
      { heading: 'Design focus', points: ['Explaining education, travel and visa services in plain language.', 'A responsive layout that works for visitors on any device.'] },
    ],
    status: 'Concept', thumbnail: '', github: '', liveUrl: '', caseStudyUrl: '',
  },
  {
    slug: 'voicepilot-ai', name: 'VoicePilot AI', kind: 'AI desktop assistant',
    description: 'An AI-powered desktop assistant concept exploring voice interaction, productivity and communication workflows.',
    technologies: [], focus: ['Voice interaction', 'Productivity', 'Communication workflows'],
    notes: [
      { heading: 'Exploration', points: ['How voice commands fit into everyday desktop work.', 'Giving users clear feedback while the assistant listens and acts.'] },
    ],
    status: 'In development', thumbnail: '', github: '', liveUrl: '', caseStudyUrl: '',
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
