export const CONTACT_INFO = {
  brand: "INVICTO",
  tagline: "Software Engineering, Cybersecurity & AI Solutions",
  email: "invictohr@gmail.com",
  phoneDisplay: "+91 90744 50935",
  whatsappNumber: "919074450935",
  address: "Neeloth Plaza, Wayanad Rd, East Nadakkave, Kozhikode, Kerala 673001",
  city: "Kozhikode, Kerala",
};

export function getWhatsAppUrl(message: string) {
  return `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const HERO_TABS = [
  {
    id: "overview",
    label: "Overview",
    headline: "AI is easy.\nImpact is hard.",
    paragraphs: [
      "That's where INVICTO makes the difference. We turn software engineering, applied AI, and cybersecurity into measurable business outcomes—from architecture to production.",
      "Our solutions are secure by design, engineered for scale, and built by specialists who ship resilient digital systems for real-world enterprises.",
    ],
    ctaLabel: "Explore our services",
    ctaHref: "/services",
    beamAccent: "from-indigo-600/40 via-violet-500/35 to-blue-500/20",
  },
  {
    id: "ai",
    label: "AI & Automation",
    headline: "Production AI.\nBuilt with guardrails.",
    paragraphs: [
      "From custom AI agents and retrieval-augmented generation (RAG) knowledge bases to intelligent workflow automation, INVICTO embeds AI directly into your business stack.",
      "Every AI deployment is engineered for accuracy, data privacy, low latency, and seamless integration with existing APIs and databases.",
    ],
    ctaLabel: "Explore AI solutions",
    ctaHref: "/ai-solutions",
    beamAccent: "from-violet-600/45 via-purple-500/30 to-sky-400/25",
  },
  {
    id: "cybersecurity",
    label: "Cybersecurity",
    headline: "Security isn't an add-on.\nIt's the architecture.",
    paragraphs: [
      "From ethical hacking and penetration testing to network hardening and data protection, INVICTO safeguards critical digital infrastructure against evolving threats.",
      "Every engagement delivers actionable vulnerability intelligence, hardened endpoints, and resilient operational posture.",
    ],
    ctaLabel: "Explore cybersecurity",
    ctaHref: "/services#cybersecurity",
    beamAccent: "from-indigo-700/45 via-fuchsia-500/25 to-blue-600/30",
  },
  {
    id: "software",
    label: "Software & Cloud",
    headline: "Modern software.\nEngineered for scale.",
    paragraphs: [
      "We architect full-stack web platforms, Android and iOS applications, custom enterprise software, and cloud-native CI/CD infrastructure.",
      "Using Next.js, React, modern APIs, and resilient cloud systems, we deliver software built for speed, reliability, and long-term growth.",
    ],
    ctaLabel: "Explore software engineering",
    ctaHref: "/services#software",
    beamAccent: "from-blue-600/45 via-cyan-400/25 to-indigo-500/30",
  },
];

export const KNOWLEDGE_SUGGESTIONS = [
  {
    query: "Enterprise AI agents & RAG workflows",
    answer:
      "INVICTO builds custom AI agents, private RAG knowledge engines, LLM integrations, and intelligent business workflow automation.",
    href: "/ai-solutions",
    cta: "Explore AI Solutions",
  },
  {
    query: "Cybersecurity audit & ethical hacking",
    answer:
      "INVICTO delivers Ethical Hacking, Penetration Testing, Network Security, Data Protection, and Security Audits to harden your infrastructure.",
    href: "/services#cybersecurity",
    cta: "Explore Cybersecurity",
  },
  {
    query: "Custom software, web & mobile apps",
    answer:
      "We engineer high-performance web platforms, Android/iOS mobile applications, tailored enterprise software, and cloud architectures.",
    href: "/services#software",
    cta: "See Software Services",
  },
  {
    query: "Cloud migration & DevOps automation",
    answer:
      "Our cloud engineering practice designs scalable infrastructure, automated CI/CD pipelines, and secure production deployments.",
    href: "/services#software",
    cta: "View Cloud Solutions",
  },
];

export const LATEST_HIGHLIGHTS = {
  featuredLeft: {
    tag: "Enterprise Engineering",
    title: "INVICTO drives security-first software & cloud transformation for growing businesses",
    image: "/images/tech-laptop-coding.jpg",
    href: "/services",
  },
  featuredCenter: {
    title:
      "INVICTO AI Practice: Purpose-built to deploy secure, production-ready AI across your workflows",
    description:
      "An applied AI engineering division helping organizations move from isolated experiments to reliable copilots, RAG search, and automated operations.",
    image: "/images/tech-code-monitor.jpg",
    href: "/ai-solutions",
  },
  quoteCard: {
    quote:
      "“Combining full-stack software engineering, applied AI, and offensive security turns technical complexity into durable business advantage.”",
    source: "INVICTO Architecture & Security Desk",
    href: "/about",
  },
  feed: [
    {
      category: "Artificial Intelligence",
      date: "AI Engineering",
      title: "Custom AI Agents, Private RAG Systems & LLM Workflow Automation",
      href: "/ai-solutions",
    },
    {
      category: "Cybersecurity",
      date: "OffSec & Defense",
      title: "Comprehensive Penetration Testing, Vulnerability & Network Security Audits",
      href: "/services#cybersecurity",
    },
    {
      category: "Software Engineering",
      date: "500+ Deliveries",
      title: "Scalable Web Platforms, Mobile Apps & Custom Enterprise Software",
      href: "/services#software",
    },
    {
      category: "Cloud & DevOps",
      date: "Infrastructure",
      title: "High-Availability Cloud Architecture & Automated CI/CD Security Pipelines",
      href: "/services#software",
    },
  ],
};

export const GROWTH_PILLARS = [
  {
    id: "ai",
    title: "Artificial Intelligence & Automation",
    description:
      "Custom AI copilots, RAG document intelligence, predictive analytics, and LLM-powered workflow automation integrated safely with your data.",
    href: "/ai-solutions",
    icon: "sparkles",
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity & Ethical Hacking",
    description:
      "Identify vulnerabilities, safeguard sensitive business data, and harden networks against unauthorized access through structured security audits.",
    href: "/services#cybersecurity",
    icon: "shield",
  },
  {
    id: "software",
    title: "Web, Mobile & Custom Software",
    description:
      "Responsive web platforms, high-performance Android & iOS applications, and tailored enterprise software engineered for scale.",
    href: "/services#software",
    icon: "code",
  },
  {
    id: "cloud",
    title: "Cloud & DevOps Infrastructure",
    description:
      "Resilient cloud deployments, automated CI/CD pipelines, and scalable infrastructure built for modern digital operations.",
    href: "/services#software",
    icon: "cloud",
  },
];

export const ABOUT_STATS = [
  { value: "500+", label: "Projects Delivered" },
  { value: "3", label: "Core Practices: Software, Cyber & AI" },
  { value: "10+", label: "Modern Tech & AI Stacks" },
  { value: "24/7", label: "Security-First Focus" },
];

export const CAPABILITY_STANDARDS = [
  {
    tag: "Applied AI",
    title: "Private RAG Knowledge Engines, AI Agents & Guardrailed LLM Integration",
    href: "/ai-solutions",
  },
  {
    tag: "Cybersecurity",
    title: "Zero-Trust Architecture, Ethical Hacking & End-to-End Security Audits",
    href: "/services#cybersecurity",
  },
  {
    tag: "Software & Cloud",
    title: "Full-Stack Web, Android/iOS & Cloud-Native Delivery Pipelines",
    href: "/services#software",
  },
];

export const TECH_STACK_BADGES = [
  { name: "AI Agents & LLMs", category: "Artificial Intelligence" },
  { name: "RAG & Vector Search", category: "Knowledge AI" },
  { name: "Next.js & React", category: "Web Engineering" },
  { name: "Node.js & Python", category: "Backend & APIs" },
  { name: "Ethical Hacking", category: "OffSec" },
  { name: "Network Security", category: "Defense" },
  { name: "Android & iOS", category: "Mobile Apps" },
  { name: "Cloud & CI/CD", category: "DevOps" },
  { name: "Security Audits", category: "Compliance" },
];

export const CLIENT_STORIES = [
  {
    quote:
      "INVICTO transformed our digital operations with a hardened web platform and integrated AI workflow automation. Their engineering rigor and security discipline stood out from day one.",
    author: "Enterprise Technology Partner",
    role: "Software & AI Delivery Engagement",
    division: "INVICTO ENGINEERING",
    image: "/images/tech-laptop-coding.jpg",
  },
  {
    quote:
      "Their cybersecurity audit uncovered critical configuration gaps across our APIs and cloud perimeter, complete with clear remediation steps our engineering team could execute immediately.",
    author: "Infrastructure & Operations Lead",
    role: "Security Audit & Network Hardening",
    division: "INVICTO CYBER",
    image: "/images/case-study-cyber.jpg",
  },
  {
    quote:
      "By connecting our internal documentation into a private INVICTO RAG assistant, our support and engineering teams cut manual search time dramatically without exposing sensitive data.",
    author: "Digital Operations Client",
    role: "AI Copilot & Workflow Deployment",
    division: "INVICTO AI",
    image: "/images/tech-code-monitor.jpg",
  },
];

export const CASE_STUDIES = [
  {
    title: "Enterprise AI Copilot & Private RAG Search Integrated with Core Systems",
    summary:
      "Deployed a secure retrieval-augmented assistant with role-based access controls, cutting internal lookup times and automating routine operations.",
    metric: "Applied AI",
    tag: "AI & Automation",
    image: "/images/tech-programming-screen.jpg",
    href: "/ai-solutions",
  },
  {
    title: "Hardened Web & Cloud Platform Delivery with Zero-Trust Access Controls",
    summary:
      "End-to-end custom web engineering paired with ethical hacking validation, API protection, and automated cloud deployment.",
    metric: "Security-First",
    tag: "Software & Cyber",
    image: "/images/case-study-cyber.jpg",
    href: "/services",
  },
  {
    title: "Enterprise Vulnerability Assessment & Network Hardening Blueprint",
    summary:
      "Comprehensive security audit identifying critical misconfigurations, strengthening perimeter defense, and protecting sensitive data.",
    metric: "Audit & Defense",
    tag: "Cybersecurity",
    image: "/images/tech-server-blue.jpg",
    href: "/services#cybersecurity",
  },
];

export const SOFTWARE_SERVICES = [
  {
    title: "Web Development",
    description:
      "Responsive, high-speed, SEO-ready websites and enterprise web applications built with Next.js, React, and modern architectures.",
    highlights: ["Next.js & React Apps", "Performance & SEO", "Scalable UI Systems"],
  },
  {
    title: "Mobile App Development",
    description:
      "High-performance Android and iOS applications engineered for seamless user experience and reliable backend synchronization.",
    highlights: ["Android & iOS Builds", "Secure API Integration", "Smooth Native UX"],
  },
  {
    title: "Custom Software",
    description:
      "Tailored enterprise portals, internal dashboards, and workflow platforms designed around your exact operational requirements.",
    highlights: ["Custom Business Logic", "Role-Based Access", "Scalable Databases"],
  },
  {
    title: "Cloud Solutions",
    description:
      "Secure and scalable cloud infrastructure, automated CI/CD pipelines, and resilient production deployment workflows.",
    highlights: ["Cloud Architecture", "CI/CD Automation", "High Availability"],
  },
];

export const CYBERSECURITY_SERVICES = [
  {
    title: "Ethical Hacking",
    description:
      "Controlled penetration testing to uncover exploitable weaknesses before malicious actors can target your applications or APIs.",
    highlights: ["Penetration Testing", "Exploit Validation", "Actionable Reports"],
  },
  {
    title: "Network Security",
    description:
      "Protect internal and cloud networks from intrusion, unauthorized access, and lateral movement threats.",
    highlights: ["Perimeter Hardening", "Traffic Monitoring", "Access Controls"],
  },
  {
    title: "Data Protection",
    description:
      "Safeguard sensitive customer and business information with strong encryption, secure storage, and privacy controls.",
    highlights: ["Encryption Standards", "Data Governance", "Backup Resilience"],
  },
  {
    title: "Security Audits",
    description:
      "Comprehensive analysis of application code, cloud posture, and system vulnerabilities with prioritized remediation plans.",
    highlights: ["Vulnerability Scanning", "Architecture Review", "Remediation Roadmap"],
  },
];

export const AI_SERVICES = [
  {
    id: "ai-agents",
    title: "Custom AI Agents & Copilots",
    badge: "Enterprise AI",
    summary:
      "Task-oriented AI assistants integrated with your CRM, ERP, ticketing, and internal APIs with human-in-the-loop guardrails.",
    capabilities: [
      "Tool-calling & workflow orchestration",
      "Role-aware access & audit logging",
      "Reliable structured outputs",
    ],
  },
  {
    id: "rag-systems",
    title: "Private RAG & Knowledge Search",
    badge: "Data Intelligence",
    summary:
      "Turn internal documents, policies, and engineering specs into fast, citation-backed enterprise search without leaking data.",
    capabilities: [
      "Vector & hybrid semantic retrieval",
      "Source citations & permission filtering",
      "Private or VPC-hosted model routing",
    ],
  },
  {
    id: "ai-automation",
    title: "Intelligent Workflow Automation",
    badge: "Operations",
    summary:
      "Automate document extraction, customer support triage, anomaly detection, and repetitive operational handoffs.",
    capabilities: [
      "Document & invoice parsing",
      "Automated support & lead routing",
      "API & webhook integration",
    ],
  },
  {
    id: "ai-security",
    title: "AI Security & Governance",
    badge: "Trust & Safety",
    summary:
      "Red-team LLM endpoints against prompt injection, sensitive data leakage, and unsafe tool execution before launch.",
    capabilities: [
      "Prompt-injection hardening",
      "PII redaction & output validation",
      "Continuous evaluation benchmarks",
    ],
  },
];

export const CAREER_OPENINGS = [
  {
    title: "Full-Stack Software Engineer",
    department: "Software Engineering",
    description:
      "Architect and ship scalable Next.js, React, and backend API systems for enterprise clients.",
    skills: ["Next.js / TypeScript", "REST & GraphQL APIs", "Cloud Deployment"],
  },
  {
    title: "Cybersecurity Analyst & Pentester",
    department: "Cybersecurity",
    description:
      "Conduct web, API, and network penetration tests, security audits, and remediation advisory.",
    skills: ["Vulnerability Assessment", "Network Security", "Ethical Hacking"],
  },
  {
    title: "Applied AI Engineer",
    department: "AI & Automation",
    description:
      "Build production RAG pipelines, AI agents, evaluation suites, and automated data workflows.",
    skills: ["Python & LLM APIs", "Vector Databases", "AI Guardrails"],
  },
  {
    title: "Cloud & DevOps Engineer",
    department: "Cloud Infrastructure",
    description:
      "Design secure cloud environments, CI/CD automation, container orchestration, and observability.",
    skills: ["CI/CD Pipelines", "Docker & Cloud", "Infrastructure Security"],
  },
];
