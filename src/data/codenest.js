export const COMPANY_INFO = {
  name: 'Code Nest Nepal Pvt. Ltd.',
  shortName: 'CodeNest Nepal',
  domain: 'codenestnep.com.np',
  url: 'https://codenestnep.com.np',
  founded: '2019',
  email: 'info@codenestnepal.com',
  phone: '+977 9716102126',
  offices: [
    {
      city: 'Registered Office — Siraha',
      address: 'Mirchaiya Municipality-3, Siraha, Nepal',
      hours: 'Sun – Fri · 9:30 AM – 6:00 PM NPT',
    },
  ],
};

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Products', href: '#products' },
  { label: 'Contact', href: '#contact' },
];

export const HERO_STATS = [
  { value: '2019', label: 'Established in Nepal' },
  { value: '6+', label: 'Core Engineering Domains' },
  { value: '99.9%', label: 'Target System Uptime' },
  { value: '24/7', label: 'Dedicated SLA Support' },
];

export const HERO_BLUEPRINTS = [
  {
    id: 'web',
    label: 'Web & Brand',
    code: 'CN-WEB-01',
    headline: 'High-Conversion Corporate Web Systems',
    uptime: '99.98%',
    latency: '42ms',
    stackTags: ['React', 'JavaScript', 'Edge CDN', 'SEO Schema'],
    modules: [
      { title: 'Interactive Frontend Core', detail: 'Sub-second load & accessible UI', status: 'Optimized' },
      { title: 'Structured SEO & Metadata', detail: 'Canonical & OpenGraph baked in', status: 'Indexed' },
      { title: 'Responsive Viewport Matrix', detail: 'Mobile, tablet & desktop calibrated', status: 'Verified' },
    ],
  },
  {
    id: 'saas',
    label: 'SaaS & ERP',
    code: 'CN-SAAS-02',
    headline: 'Multi-Tenant Cloud & ERP Architecture',
    uptime: '99.95%',
    latency: '68ms',
    stackTags: ['Node.js', 'PostgreSQL', 'RBAC Auth', 'REST / GraphQL'],
    modules: [
      { title: 'Tenant Isolation Engine', detail: 'Role-based permissions & audit logs', status: 'Secured' },
      { title: 'Automated Billing & Reports', detail: 'Real-time ledgers & fee analytics', status: 'Active' },
      { title: 'Cloud Telemetry Pipeline', detail: 'Zero-downtime rolling deployments', status: 'Healthy' },
    ],
  },
  {
    id: 'commerce',
    label: 'Commerce & CMS',
    code: 'CN-COM-03',
    headline: 'Headless Storefronts & Digital Workflows',
    uptime: '99.96%',
    latency: '51ms',
    stackTags: ['Headless CMS', 'Payment APIs', 'Inventory Sync', 'Redis'],
    modules: [
      { title: 'Unified Catalog & Inventory', detail: 'Real-time stock & multi-branch sync', status: 'Synced' },
      { title: 'Local & Global Checkout', detail: 'eSewa, Khalti & card-ready hooks', status: 'Connected' },
      { title: 'Editorial Content Engine', detail: 'Instant publishing without code deploys', status: 'Ready' },
    ],
  },
];

export const ABOUT_DATA = {
  eyebrow: 'About Code Nest Nepal',
  title: 'Built in Nepal. Engineered to Global Software Standards.',
  intro:
    'Founded in 2019, Code Nest Nepal Pvt. Ltd. is a full-cycle software engineering and digital solutions company based in Mirchaiya-3, Siraha, Nepal. We partner with ambitious startups, schools, enterprises, and growing brands to turn complex operational challenges into dependable, high-craft digital products.',
  secondary:
    'From flagship corporate web presences to multi-tenant SaaS platforms and custom ERP suites, our engineering culture blends clean architecture, transparent collaboration, and long-term local reliability.',
  vision: {
    title: 'Our Vision',
    statement:
      'To be Nepal’s most trusted digital engineering partner—empowering local enterprises and global organizations with resilient, human-centered software ecosystems.',
  },
  mission: {
    title: 'Our Mission',
    statement:
      'To deliver clean, scalable, and maintainable web, SaaS, and enterprise software backed by modern technology stacks, measurable business outcomes, and responsive support.',
  },
  highlights: [
    'Clean, maintainable source architecture',
    'Tailored for Nepali & international workflows',
    'Security-first engineering & data integrity',
    'Transparent sprint delivery from kickoff to launch',
  ],
};

export const SERVICES_LIST = [
  {
    id: 'website-development',
    title: 'Website Development',
    category: 'Digital Identity',
    description:
      'Bespoke corporate websites, high-converting landing pages, and fast web portals engineered for brand authority and search visibility.',
    deliverables: ['Custom UI/UX', 'Technical SEO', 'Responsive Grid'],
    iconName: 'globe',
  },
  {
    id: 'saas-development',
    title: 'SaaS Development',
    category: 'Cloud Platforms',
    description:
      'End-to-end multi-tenant SaaS products—from rapid MVP validation to subscription billing, role-based access, and cloud scale.',
    deliverables: ['Multi-Tenancy', 'API Architecture', 'Analytics Dashboards'],
    iconName: 'cloud',
  },
  {
    id: 'custom-software',
    title: 'Custom Software',
    category: 'Enterprise Systems',
    description:
      'Tailor-made desktop, web, and internal operations software designed around your exact business rules, approvals, and reporting.',
    deliverables: ['Workflow Automation', 'ERP Modules', 'Legacy Migration'],
    iconName: 'cpu',
  },
  {
    id: 'cms-solutions',
    title: 'CMS Solutions',
    category: 'Content Operations',
    description:
      'Flexible headless and custom Content Management Systems empowering non-technical teams to publish updates cleanly and safely.',
    deliverables: ['Role Workflows', 'Media Pipelines', 'Headless APIs'],
    iconName: 'layers',
  },
  {
    id: 'ecommerce-platforms',
    title: 'E-Commerce Platforms',
    category: 'Digital Retail',
    description:
      'Conversion-focused online stores with catalog management, order tracking, and seamless integration with Nepalese & global gateways.',
    deliverables: ['Cart & Checkout', 'Payment Gateways', 'Inventory Sync'],
    iconName: 'shopping',
  },
  {
    id: 'it-solutions',
    title: 'IT & Cloud Solutions',
    category: 'Infrastructure',
    description:
      'Cloud deployment, CI/CD automation, performance audits, system hardening, and ongoing technical maintenance for mission-critical apps.',
    deliverables: ['Cloud Hosting', 'Security Audits', '24/7 Monitoring'],
    iconName: 'shield',
  },
];

export const PRODUCTS_LIST = [
  {
    id: 'school-erp',
    name: 'CodeNest School ERP',
    tagline: 'Unified academic, attendance, exam & fee management suite.',
    category: 'Education & ERP',
    badge: 'Flagship ERP',
    deployment: 'Cloud SaaS / On-Premise Hybrid',
    description:
      'Built for schools and colleges across Nepal to digitize admissions, daily attendance, gradebooks, automated fee invoicing, and parent-teacher communication.',
    capabilities: [
      'Student & staff lifecycle records',
      'Automated fee ledgers & digital receipts',
      'Exam result processing & report cards',
      'Role-based admin, teacher & parent portals',
    ],
  },
  {
    id: 'restro-pos',
    name: 'CodeNest RestroPOS',
    tagline: 'Fast billing, KOT routing & table intelligence for hospitality.',
    category: 'Hospitality',
    badge: 'Hospitality Suite',
    deployment: 'Web Terminal + Offline Sync',
    description:
      'Designed for restaurants, cafes, and multi-outlet kitchens to accelerate order turnaround, prevent billing leakage, and track real-time ingredient stock.',
    capabilities: [
      'Interactive floor & table status map',
      'Instant Kitchen Order Ticket (KOT) dispatch',
      'Inventory depletion & supplier alerts',
      'Daily shift closing & tax-ready reports',
    ],
  },
  {
    id: 'biz-suite',
    name: 'CodeNest BizSuite',
    tagline: 'Modular CRM, invoicing, HR & operational command center.',
    category: 'Enterprise & Commerce',
    badge: 'Business OS',
    deployment: 'Dedicated Cloud Instance',
    description:
      'A streamlined business management ecosystem uniting client pipelines, quotation-to-invoice workflows, payroll tracking, and executive KPIs in one dashboard.',
    capabilities: [
      'Lead pipeline & client portal tracking',
      'VAT-compliant billing & expense ledgers',
      'Staff attendance & payroll automation',
      'Exportable financial & audit analytics',
    ],
  },
  {
    id: 'commerce-engine',
    name: 'CodeNest Commerce',
    tagline: 'High-speed storefront architecture tailored for Nepal retail.',
    category: 'Enterprise & Commerce',
    badge: 'Retail Ready',
    deployment: 'Edge-Cached Web Platform',
    description:
      'A modern e-commerce foundation engineered for high conversion on mobile data networks, featuring clean product discovery and local payment readiness.',
    capabilities: [
      'Mobile-first product & variant catalog',
      'Local payment & COD order verification',
      'Courier status & customer SMS/email hooks',
      'SEO-structured product schema markup',
    ],
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    id: 'expertise',
    number: '01',
    title: 'Technical Expertise',
    metric: 'Full-Stack Precision',
    description:
      'Senior-led engineering across modern frontend frameworks, resilient backend APIs, and relational databases with strict code quality standards.',
    iconName: 'award',
  },
  {
    id: 'reliability',
    number: '02',
    title: 'Enterprise Reliability',
    metric: '99.9% Uptime Focus',
    description:
      'Systems architected with automated backups, input validation, role-based access control, and predictable performance under real load.',
    iconName: 'server',
  },
  {
    id: 'innovation',
    number: '03',
    title: 'Pragmatic Innovation',
    metric: 'Modern Stack First',
    description:
      'We avoid bloated templates—pairing clean custom design with modern tooling, edge caching, and automation that directly saves operational hours.',
    iconName: 'sparkles',
  },
  {
    id: 'support',
    number: '04',
    title: 'Dedicated Local Support',
    metric: 'Mirchaiya, Siraha · Nepal',
    description:
      'Accessible engineering teams in Nepal timezone offering clear communication, onboarding training, and responsive post-launch maintenance.',
    iconName: 'headphones',
  },
];

export const DELIVERY_STEPS = [
  { step: '01', label: 'Discover', detail: 'Requirements, domain mapping & KPI alignment' },
  { step: '02', label: 'Architect', detail: 'UI system, database schema & API contracts' },
  { step: '03', label: 'Engineer', detail: 'Clean modular sprints with continuous QA' },
  { step: '04', label: 'Scale', detail: 'Optimized launch, monitoring & SLA care' },
];

export const TECH_STACK_GROUPS = [
  {
    id: 'frontend',
    name: 'Frontend & Experience',
    summary: 'Accessible, ultra-fast interfaces engineered for desktop and mobile networks.',
    technologies: [
      { name: 'React & Next.js', role: 'Component UI & SSR' },
      { name: 'JavaScript (ES6+)', role: 'Interactive Web Apps' },
      { name: 'Tailwind CSS', role: 'Design Systems' },
      { name: 'HTML5 / Web Vitals', role: 'Semantic Performance' },
    ],
  },
  {
    id: 'backend',
    name: 'Backend & API Core',
    summary: 'Secure business logic, authentication pipelines, and high-throughput services.',
    technologies: [
      { name: 'Node.js & Express', role: 'Event-Driven APIs' },
      { name: 'Laravel / PHP', role: 'Rapid Enterprise Web' },
      { name: 'Python / FastAPI', role: 'Automation & Services' },
      { name: 'REST & GraphQL', role: 'Typed Integrations' },
    ],
  },
  {
    id: 'data',
    name: 'Data, Cloud & DevOps',
    summary: 'Reliable storage, container orchestration, and zero-downtime delivery.',
    technologies: [
      { name: 'PostgreSQL & MySQL', role: 'ACID Data Integrity' },
      { name: 'Redis', role: 'Low-Latency Caching' },
      { name: 'Docker & Linux', role: 'Reproducible Deploys' },
      { name: 'AWS & Cloudflare', role: 'Edge Security & CDN' },
    ],
  },
  {
    id: 'mobile',
    name: 'Mobile & Ecosystem',
    summary: 'Cross-platform mobile apps and local digital payment integrations.',
    technologies: [
      { name: 'Flutter', role: 'Android & iOS Apps' },
      { name: 'React Native', role: 'Shared JS Codebases' },
      { name: 'Git & CI/CD', role: 'Automated Testing' },
      { name: 'Payment & SMS APIs', role: 'Nepal Gateway Ready' },
    ],
  },
];