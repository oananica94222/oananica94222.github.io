// All site content lives here — edit this file to update the portfolio.

export const profile = {
  name: 'Oana Nica',
  title: 'Senior Software Engineer',
  location: 'Snagov, Ilfov, Romania',
  email: 'oananica.dev@gmail.com',
  phone: '+40 766 293 711',
  phoneLink: 'tel:+40766293711',
  linkedin: 'https://www.linkedin.com/in/oana-nica-a7b956421/',
  github: 'https://github.com/oananica94222',
  photo: 'photo.jpg',
  tagline:
    'I build AI-powered products end to end — from the systems behind them to the interfaces people actually use.',
  about: [
    'I am a Senior Software Engineer with 10+ years of experience designing, building and shipping web applications from start to finish. My work covers the whole product: user interfaces, backend services, data and the infrastructure that keeps everything running — with a growing focus on AI features that people use every day.',
    'I enjoy owning work from the first design to production, mentoring other engineers, and working closely with product and design teams to ship work that solves real problems.',
  ],
};

export const stats = [
  { value: '10+', label: 'Years of experience' },
  { value: '3', label: 'Companies' },
  { value: 'AI', label: 'Product features' },
];

export const skills = [
  {
    group: 'AI products',
    items: ['AI feature design', 'Intelligent assistants', 'Automation', 'Quality evaluation', 'Responsible AI'],
  },
  {
    group: 'Frontend',
    items: ['User interfaces', 'Responsive design', 'Accessibility', 'Performance', 'Design systems'],
  },
  {
    group: 'Backend',
    items: ['APIs & services', 'Integrations', 'Authentication & access', 'Security', 'Scalability'],
  },
  {
    group: 'Data',
    items: ['Data modelling', 'Databases', 'Data pipelines', 'Analytics & reporting', 'Data quality', 'Data privacy'],
  },
  {
    group: 'DevOps',
    items: ['Cloud infrastructure', 'CI/CD pipelines', 'Containerisation', 'Infrastructure as code', 'Monitoring & alerting', 'Automated testing', 'Reliability'],
  },
  {
    group: 'Ways of working',
    items: ['System design', 'Code review', 'Agile teams', 'Mentoring', 'Documentation'],
  },
];

export const experience = [
  {
    role: 'Senior Software Engineer',
    company: 'Prixxle',
    period: 'Aug 2022 – Oct 2026',
    points: [
      'Led the design and delivery of AI-powered features in the company’s main product, from early prototypes to production.',
      'Built an intelligent assistant that helps users find answers in their own documents and shows where each answer comes from.',
      'Designed the services behind AI features with a focus on reliability, speed and cost control.',
      'Added automated checks so the quality of AI features could be measured and protected before each release.',
      'Improved the structure of existing systems to make them easier to maintain, scale and extend.',
      'Mentored engineers, led code and design reviews, and wrote technical plans for major features.',
    ],
  },
  {
    role: 'Software Engineer',
    company: 'Next Apps',
    period: 'Jun 2018 – Jul 2022',
    points: [
      'Built and maintained web applications for several client products, working across the whole application.',
      'Led the modernisation of an older user interface and created reusable building blocks shared across projects.',
      'Designed APIs used by web and mobile apps, including secure sign-in and user permissions.',
      'Connected applications with payment, messaging and analytics services.',
      'Made applications noticeably faster through careful profiling and optimisation.',
      'Introduced automated testing and release processes that reduced manual work and errors.',
    ],
  },
  {
    role: 'Software Developer',
    company: 'Berg Software',
    period: 'Jun 2016 – Mar 2018',
    points: [
      'Developed new features for client web applications across the full application.',
      'Built admin tools, forms and reporting screens used by client teams every day.',
      'Worked on data storage and reporting, and fixed issues reported by clients.',
      'Wrote tests and supported releases and production troubleshooting alongside senior engineers.',
    ],
  },
];

export const projects = [
  {
    name: 'AI Knowledge Assistant',
    description:
      'An assistant that answers questions from a company’s own documents, with clear references so people can check each answer.',
    tags: ['AI', 'Search', 'Chat interface'],
    icon: 'chat',
    image: 'projects/assistant.svg',
  },
  {
    name: 'AI Workflow Automation',
    description:
      'A tool that takes care of repetitive tasks such as summarising requests and drafting replies, with a review step so people stay in control.',
    tags: ['AI', 'Automation', 'Human review'],
    icon: 'bolt',
    image: 'projects/automation.svg',
  },
  {
    name: 'Analytics Dashboard',
    description:
      'A live dashboard for tracking product and business metrics, with interactive charts and short AI-written summaries of key trends.',
    tags: ['Data', 'Dashboards', 'AI summaries'],
    icon: 'chart',
    image: 'projects/dashboard.svg',
  },
  {
    name: 'Smart Document Processing',
    description:
      'A service that reads invoices, forms and contracts, picks out the important details and turns them into clean, structured data — cutting hours of manual typing.',
    tags: ['AI', 'Data extraction', 'Automation'],
    icon: 'doc',
    image: 'projects/documents.svg',
  },
  {
    name: 'Online Store Platform',
    description:
      'A fast, mobile-friendly online store with product search, a smooth checkout, secure payments and an admin area for managing orders and stock.',
    tags: ['Full stack', 'Payments', 'Performance'],
    icon: 'cart',
    image: 'projects/store.svg',
  },
  {
    name: 'Infrastructure Monitoring Hub',
    description:
      'One place to see the health of every service, with live status, response-time charts and instant alerts so problems are fixed before users notice.',
    tags: ['DevOps', 'Monitoring', 'Reliability'],
    icon: 'pulse',
    image: 'projects/monitoring.svg',
  },
];

export const education = {
  degree: "Bachelor's Degree in Computer Science",
  school: 'University of Bucharest',
  period: '2012 – 2016',
};

export const languages = [
  { name: 'Romanian', level: 'Native' },
  { name: 'English', level: 'Fluent' },
];

// Photos in the hero slideshow, in order (files live in public/ and public/gallery/).
// "position" picks which part of the photo stays in view when it is cropped.
export const heroSlides = [
  { src: 'photo.jpg', alt: 'Portrait of Oana Nica', position: '53% 30%' },
  { src: 'gallery/g1.jpg', alt: 'Oana Nica in a black blazer against a light background' },
  { src: 'gallery/g2.jpg', alt: 'Oana Nica seated in a bright office in a navy blazer', position: '50% 35%' },
  { src: 'gallery/g3.jpg', alt: 'Oana Nica standing by a desk in a modern workspace', position: '50% 40%' },
  { src: 'gallery/g4.jpg', alt: 'Oana Nica in a patterned vest in a sunlit room', position: '50% 20%' },
  { src: 'gallery/g5.jpg', alt: 'Oana Nica seated at a table in a warm interior', position: '50% 45%' },
  { src: 'gallery/g6.jpg', alt: 'Oana Nica outdoors with mountains behind her', position: '40% 30%' },
  { src: 'gallery/g7.jpg', alt: 'Oana Nica in an orange sweater at sunset by the water' },
  { src: 'gallery/g8.jpg', alt: 'Oana Nica outdoors among green plants' },
];

// Words that rotate in the hero tagline.
export const rotatingWords = ['AI features', 'data platforms', 'cloud systems', 'user interfaces'];

// Phrases in the moving strip under the hero.
export const marquee = [
  'AI products', 'Full stack development', 'Data systems', 'Cloud & DevOps',
  'System design', 'User interfaces', 'APIs & services', 'Mentoring',
];
