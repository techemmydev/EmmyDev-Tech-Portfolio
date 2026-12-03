// All your content lives here. Edit this file, not the components.

export const profile = {
  name: "EmmyDev Tech",
  role: "Software Developer",
  location: "Lagos, Nigeria",
  email: "gabrielemmanuelchukwuma@gmail.com",

  github: "https://github.com/your-username",
  linkedin: "https://www.linkedin.com/in/emmanuel-chukwuma-96744221a/",
  // Create a free form at formspree.io and paste the URL. Used by Contact and Reviews.

  formUrl: "https://formspree.io/f/mzerqnwz",
  intro:
    "I’m Emanuel, a software developer who turns messy requirements into clean web and mobile products people use every day.",
  roles: [
    "Full-stack developer",
    "React and Node.js engineer",
    "API designer",
    "Problem solver",
  ],
  about: [
    "I design and build web apps from database to interface. I care about code that is easy to read, easy to test and easy to change.",
    "I work well with designers and product owners, and I explain technical trade-offs in plain language. Replace this text with your own story.",
  ],
  facts: [
    ["Based in", "Lagos, Nigeria"],
    ["Focus", "Full-stack web"],
    ["Languages", "English"],
    ["Availability", "Open to work"],
  ],
  stats: [
    { value: 5, suffix: "+", label: "Years of experience" },
    { value: 30, suffix: "+", label: "Projects shipped" },
    { value: 18, suffix: "", label: "Happy clients" },
    { value: 12, suffix: "", label: "Open-source repos" },
  ],
};

export const projects = [
  {
    title: "CA Global Digital",
    category: "Business",
    description:
      "Corporate website for a multi-division technology and creative solutions company.",
    details:
      "Built the company site that presents its services in digital transformation, software, marketing and practical tech training, so businesses and individuals can understand the offer and get in touch.",
    stack: ["React", "Vite", "Tailwind CSS", "Vercel"],
    live: "https://lexjonwebsite.vercel.app/",
    code: "",
  },
  {
    title: "SS Peter & Paul Catholic Church",
    category: "Community",
    description: "Parish website for a Catholic community in Lagos, Nigeria.",
    details:
      "Designed and built the parish site with information on Mass, sacraments, events and parish life. It includes search metadata and social sharing previews so parishioners can find and share it easily.",
    stack: ["React", "Vite", "Responsive design", "SEO", "Vercel"],
    live: "https://stfaustina-parish.vercel.app/",
    code: "",
  },
  {
    title: "Omnifood",
    category: "Landing page",
    description: "Landing page for an AI-powered healthy meal subscription.",
    details:
      "Built a responsive marketing page with a how-it-works section, meal showcase, testimonials, pricing plans and a sign-up form, focused on turning visitors into subscribers.",
    stack: ["HTML", "CSS", "JavaScript", "Responsive design", "Vercel"],
    live: "https://ominfood-project-omega.vercel.app/",
    code: "",
  },
  {
    title: "Lexjon",
    category: "Web app",
    description: "A React web application built with Vite.",
    details:
      "Replace this with a short description of what Lexjon does, who it is for and your role in building it.",
    stack: ["React", "Vite", "Vercel"],
    live: "https://lexjon.vercel.app/",
    code: "",
  },
];

// Levels: 3 = expert, 2 = advanced, 1 = working knowledge
export const skills = [
  {
    group: "Frontend",
    years: "5 years",
    items: [
      ["React", 3],
      ["Next.js", 3],
      ["TypeScript", 3],
      ["Tailwind CSS", 2],
      ["State management", 2],
      ["Accessibility (WCAG)", 2],
    ],
  },
  {
    group: "Backend",
    years: "5 years",
    items: [
      ["Node.js and Express", 3],
      ["REST API design", 3],
      ["Authentication (JWT, OAuth)", 2],
      ["GraphQL", 1],
      ["Microservices", 1],
    ],
  },
  {
    group: "Databases",
    years: "4 years",
    items: [
      ["PostgreSQL", 2],
      ["MongoDB", 2],
      ["Prisma and SQL ORMs", 2],
      ["Query optimisation", 2],
      ["Redis caching", 1],
    ],
  },
  {
    group: "Testing and quality",
    years: "4 years",
    items: [
      ["Code review", 3],
      ["Git workflows", 3],
      ["Jest and Vitest", 2],
      ["Playwright", 1],
      ["Performance profiling", 2],
    ],
  },
  {
    group: "Ways of working",
    years: "5 years",
    items: [
      ["Agile and Scrum", 2],
      ["System design", 2],
      ["Technical documentation", 2],
      ["Stakeholder communication", 3],
      ["Mentoring", 1],
    ],
  },
];
export const learning = [
  "Rust",
  "AI and LLM integration",
  "System design at scale",
];
export const certifications = [
  "Meta Front-End Developer Certificate",
  "Scrum Fundamentals Certified",
];

export const services = [
  {
    title: "Web applications",
    text: "Dashboards, portals and SaaS products built with React and Node.",
  },
  {
    title: "APIs and backends",
    text: "Secure, documented APIs and databases that scale with your users.",
  },
  {
    title: "Mobile apps",
    text: "Cross-platform apps that feel native on Android and iOS.",
  },
  {
    title: "Code reviews",
    text: "Clear feedback to improve performance, security and maintainability.",
  },
];

// APPROVED reviews only. Clients submit through the form; you check your
// email and paste approved ones here, then redeploy.
export const reviews = [
  {
    name: "Chidinma Okafor",
    company: "BrightPath Logistics",
    text: "Emanuel delivered our website on time and explained every step clearly. The site is fast and easy to update.",
    date: "2026-09-10",
  },
  {
    name: "Tunde Adeyemi",
    company: "Greenfield Foundation",
    text: "Reliable, communicates well and fixes issues quickly. I would happily work with him again.",
    date: "2026-10-05",
  },
  {
    name: "Amaka Nwosu",
    company: "PixelWorks Studio",
    text: "Writes clean code and is always willing to help others on the team.",
    date: "2026-11-02",
  },
];
