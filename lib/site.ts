// Single source of truth for everything personal on the site.
// Profile links, email, availability and the contact delivery endpoint are left
// unset on purpose: nothing is rendered for them until real values are added here.

export const site = {
  name: 'Rafique Hasan',
  title: 'Full-Stack Engineer | AI Solutions & Automation',
  shortTitle: 'Full-Stack Engineer',
  url: process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'http://localhost:3000',
  description:
    'Rafique Hasan is a full-stack engineer with 5+ years of experience building WordPress, Shopify, Wix and Kajabi websites, custom web applications, AI integrations and CRM automation for businesses worldwide.',
  cvUrl: 'https://ln.run/O-X8j',
  video: {
    id: 'kpeZtAI5uQA',
    title: 'Video introduction — Rafique Hasan',
  },
  // Set to true only once availability is confirmed.
  availableForWork: false,
  email: null as string | null,
  // Optional n8n / Make / custom webhook that receives contact form submissions as JSON.
  contactWebhookUrl: null as string | null,
  photo: '/images/rafique-hasan.jpg',
  profiles: {
    linkedin: 'https://www.linkedin.com/in/rafique-hasan',
    github: 'https://github.com/Dev-Rafique',
    upwork: 'https://www.upwork.com/freelancers/~0164c3d0401346c88f',
    behance: 'https://www.behance.net/rafique',
    instagram: 'https://www.instagram.com/rofik__hasan',
  },
}

export const PROJECT_TYPES = [
  'Website',
  'eCommerce',
  'Custom application',
  'AI integration',
  'Automation / CRM',
  'Maintenance & support',
  'Something else',
] as const

export const navItems = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#experience', label: 'Experience' },
  { href: '#work', label: 'Work' },
  { href: '#automation', label: 'AI & Automation' },
  { href: '#contact', label: 'Contact' },
]

export type SkillTier = 'professional' | 'building'

export type SkillGroup = {
  id: string
  title: string
  summary: string
  tier: SkillTier
  items: string[]
  growing?: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    id: 'web',
    title: 'Web Development & eCommerce',
    summary: 'Where most of my client work has lived for the last five years.',
    tier: 'professional',
    items: [
      'WordPress',
      'Shopify',
      'Wix',
      'Kajabi',
      'WooCommerce',
      'Elementor',
      'Gutenberg',
      'Divi',
      'Beaver Builder',
      'HTML',
      'CSS',
      'JavaScript',
      'PHP',
      'Shopify Liquid',
      'Customization & Maintenance',
    ],
  },
  {
    id: 'crm',
    title: 'CRM & Business Solutions',
    summary: 'Connecting websites to the tools that actually run the business.',
    tier: 'professional',
    items: [
      'GoHighLevel',
      'HubSpot',
      'ActiveCampaign',
      'Klaviyo',
      'Mailchimp',
      'Brevo',
      'CRM Integration',
      'Email Automation',
      'Lead Management',
    ],
  },
  {
    id: 'infra',
    title: 'Security & Infrastructure',
    summary: 'Keeping sites fast, secure and online after launch day.',
    tier: 'professional',
    items: [
      'Website Security',
      'Authentication & Access',
      'Hosting & Servers',
      'DNS, SSL & Cloudflare',
      'Git',
      'Deployment & Migration',
      'Performance Optimization',
    ],
  },
  {
    id: 'marketing',
    title: 'Digital Marketing & Creative',
    summary: 'Built to be found, measured and converted.',
    tier: 'professional',
    items: [
      'SEO & Technical SEO',
      'Google Analytics 4',
      'Search Console',
      'Google & Meta Ads',
      'Figma',
      'Photoshop',
      'Canva',
      'CapCut',
      'UI/UX Design',
      'Conversion Optimization',
    ],
  },
  {
    id: 'fullstack',
    title: 'Modern Full-Stack Development',
    summary: 'My current focus: custom applications beyond the CMS.',
    tier: 'building',
    items: ['JavaScript', 'REST APIs', 'Webhooks', 'MySQL'],
    growing: [
      'React.js',
      'Next.js',
      'TypeScript',
      'Node.js',
      'Python',
      'PostgreSQL',
      'MongoDB',
      'Custom Web Apps',
      'SaaS Dashboards',
    ],
  },
  {
    id: 'ai',
    title: 'AI Development & Automation',
    summary: 'Practical AI and automation that removes repetitive work.',
    tier: 'building',
    items: ['n8n', 'Make', 'CRM Workflow Automation', 'Business Automation'],
    growing: ['OpenAI API', 'AI Chatbots', 'AI Agents', 'LLM Integration', 'RAG'],
  },
]

export type Experience = {
  org: string
  role: string
  context: string
  points: string[]
  href?: string
}

export const experience: Experience[] = [
  {
    org: 'WPMET',
    role: 'WordPress Developer',
    context: 'WordPress product company',
    href: 'https://wpmet.com',
    points: [
      'WordPress development across WPMET products and websites.',
      'Improvements to the Hello Block Theme.',
      'Building product demo templates that show each plugin in a real context.',
      'Managing and maintaining WPMET product websites.',
      'Ongoing customization and iterative improvements.',
    ],
  },
  {
    org: 'Freelance & Client Work',
    role: 'Web Developer',
    context: 'Local businesses and international clients',
    points: [
      'Business websites and eCommerce stores on WordPress, Shopify, Wix and Kajabi.',
      'Custom theme and plugin work when page builders were not enough.',
      'CRM, email marketing and lead-capture integrations.',
      'Hosting, migration, security hardening and long-term maintenance.',
    ],
  },
]

export type Project = {
  slug: string
  name: string
  industry: string
  overview: string
  role: string
  stack: string[]
  problem: string
  solution: string
  href?: string
  preview: 'theme' | 'templates' | 'site'
}

export const projects: Project[] = [
  {
    slug: 'lms-platform',
    name: 'LMS Software',
    industry: 'Personal product · In development',
    overview:
      'A learning management system I am building independently, for creators and institutes to run courses, students and payments in one place.',
    role: 'Product design, full-stack development and architecture.',
    stack: ['Course Builder', 'Student Dashboard', 'Quizzes', 'Payments', 'Automation'],
    problem:
      'Most course platforms are either rigid hosted tools with high fees or heavy plugins that are hard to customize and maintain.',
    solution:
      'A custom LMS with a course builder, student progress tracking, assessments and payment flows, designed to be owned, extended and automated.',
    preview: 'theme',
  },
  {
    slug: 'product-demo-templates',
    name: 'Product Demo Templates',
    industry: 'WordPress products · WPMET',
    overview: 'Ready-made demo templates that show WPMET plugins working inside realistic websites.',
    role: 'Template design and development.',
    stack: ['WordPress', 'Elementor', 'Gutenberg', 'CSS'],
    problem:
      'Feature lists do not sell plugins. Prospective users need to see what a finished site actually looks like.',
    solution:
      'Purpose-built demo templates that users can preview and import, turning features into working examples.',
    preview: 'templates',
  },
  {
    slug: 'wpmet-websites',
    name: 'WPMET Product Websites',
    industry: 'WordPress products · WPMET',
    overview: 'Day-to-day management of the websites that present and support WPMET products.',
    role: 'Website management, customization and maintenance.',
    stack: ['WordPress', 'Elementor', 'PHP', 'Performance', 'SEO'],
    problem:
      'Product sites change constantly with releases, offers and documentation, and cannot afford downtime.',
    solution:
      'Continuous customization and maintenance so updates ship quickly without breaking what already works.',
    href: 'https://wpmet.com',
    preview: 'site',
  },
]

export const upcomingWork = [
  'WordPress business websites',
  'Shopify eCommerce stores',
  'Booking websites',
  'CRM & automation projects',
  'AI-powered applications',
]

export type UseCase = {
  title: string
  description: string
  flow: string[]
}

export const useCases: UseCase[] = [
  {
    title: 'AI-powered customer support',
    description: 'Answer common questions instantly and hand complex ones to a person with full context.',
    flow: ['Website chat', 'AI assistant', 'Help desk'],
  },
  {
    title: 'Lead qualification & follow-up',
    description: 'Score new leads, tag them in the CRM and trigger the right follow-up without manual sorting.',
    flow: ['Form', 'n8n', 'CRM', 'Email'],
  },
  {
    title: 'CRM workflow automation',
    description: 'Move contacts through pipelines, assign owners and keep records clean automatically.',
    flow: ['Trigger', 'GoHighLevel', 'Tasks'],
  },
  {
    title: 'Knowledge assistants',
    description: 'Let teams or customers ask questions against your own documents and policies.',
    flow: ['Docs', 'RAG index', 'LLM', 'Answer'],
  },
  {
    title: 'API & third-party integrations',
    description: 'Connect the website to payment, booking, inventory or marketing platforms.',
    flow: ['Website', 'REST / Webhook', 'Service'],
  },
  {
    title: 'Custom AI-enabled web apps',
    description: 'Internal tools and dashboards with AI features built around a specific business process.',
    flow: ['Next.js', 'API', 'AI', 'Database'],
  },
]

export const processSteps = [
  {
    title: 'Discovery & Requirements',
    description: 'Understand the business, goals, and technical requirements.',
  },
  {
    title: 'Planning & Architecture',
    description: 'Choose the right technology and create a clear implementation plan.',
  },
  {
    title: 'Design & Development',
    description: 'Build the solution with attention to usability, quality, and performance.',
  },
  {
    title: 'Testing & Optimization',
    description: 'Test functionality, responsiveness, accessibility, and security.',
  },
  {
    title: 'Deployment & Support',
    description: 'Launch the project and provide ongoing support when agreed.',
  },
]
