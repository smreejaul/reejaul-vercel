export type ProjectImage = {
  src: string;
  label: string;
};

export type ProjectItem = {
  slug: string;
  name: string;
  category: string;
  role: string;
  featuredOnHome?: boolean;
  tech: string[];
  description: string;
  challenge: string;
  architecture: string;
  outcome: string;
  highlights: string[];
  images?: ProjectImage[];
};

export const resumeData = {
  name: "Syed Reejaul Hussain",
  title: "Principal Software Engineer",
  tagline:
    "SaaS Solutions · Frontend Architecture · React / TypeScript / Next.js / Node.js · Agentic Workflows",
  subtitle:
    "Principal Software Engineer with 12+ years of experience engineering enterprise SaaS platforms, AI-driven intelligence tools, and high-throughput data dashboards. Proven expertise leading 4 development teams and using multi-agent AI workflows to accelerate product roadmaps by up to 75%.",
  email: "m.reeja.ul.hussain@gmail.com",
  phone: "+92 324 2445854",
  location: "Karachi, Pakistan",
  links: {
    linkedin: "linkedin.com/in/reejaulhussain",
    github: "github.com/smreejaul",
    portfolio: "syed-reejaul-hussain.vercel.app",
  },
  availability:
    "Available Immediately · Open to Remote, Relocation & Employer Sponsorship",
  summary:
    "Principal Software Engineer with 12+ years of experience engineering enterprise SaaS platforms, AI-driven intelligence tools, and high-throughput data dashboards. Proven expertise leading 4 development teams and utilizing advanced AI workflows (VS Code Copilot and multi-agent frameworks) to accelerate product roadmaps by up to 75%. Architect of modular micro-frontend frameworks and reusable component libraries (50+ production-ready components) that reduce feature delivery timelines by 30%.",

  impactStats: [
    {
      value: "12+",
      label: "Years of Experience",
      detail: "Enterprise SaaS & Frontend Architecture",
    },
    {
      value: "75%",
      label: "Roadmap Acceleration",
      detail: "9-month modules shipped in <2 months via AI workflows",
    },
    {
      value: "50+",
      label: "Reusable Components",
      detail: "Micro-frontend system across 4 product lines (-30% delivery time)",
    },
    {
      value: "50K+",
      label: "Virtualized Rows",
      detail: "High-throughput AG Grid & Plotly executive dashboards",
    },
  ],

  aiWorkflows: {
    headline: "AI-Native Engineering & Velocity",
    subheadline:
      "Combining 12+ years of systems architecture with multi-agent AI workflows to ship enterprise-grade software at 4x–5x speed without sacrificing code quality.",
    tools: [
      "GitHub Copilot",
      "Anti-gravity Agent First",
      "Claude Agent Workflow",
      "Vercel",
      "Replit",
      "Lovable",
    ],
    pillars: [
      {
        title: "Multi-Agent Roadmap Acceleration",
        metric: "9 mo → <2 mo",
        description:
          "Streamlined engineering execution using VS Code integrated with GitHub Copilot and multi-agent frameworks, delivering complex 9-month estimated module roadmaps in under 2 months.",
      },
      {
        title: "AI-Powered Product Delivery",
        metric: "Ask Kaia",
        description:
          "Delivered end-to-end frontend architecture for an AI-driven regulatory intelligence platform that ingests multi-format policy documents and maps them to federal compliance matrices.",
      },
      {
        title: "Engineering Leadership & Enablement",
        metric: "4 Teams Led",
        description:
          "Established unified engineering standards, conducted high-rigor code reviews, and mentored junior and mid-level engineers in AI-assisted development practices.",
      },
    ],
  },

  coreSkills: {
    "Core Technologies": [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript (ES6+)",
      "Node.js",
      "Tailwind CSS",
      "Bootstrap",
      "WebSocket",
    ],
    "AI & Agentic Workflows": [
      "GitHub Copilot",
      "Anti-gravity Agent First",
      "Claude Agent Workflow",
      "Vercel",
      "Replit",
      "Lovable",
    ],
    "Architecture & Data": [
      "Micro-Frontends",
      "Design Systems (50+ Components)",
      "Redux Toolkit",
      "REST APIs",
      "MongoDB",
    ],
    "Data Visualization": [
      "AG Grid (50K+ Rows)",
      "Plotly",
      "Executive KPI/KRI Dashboards",
      "Data Virtualization",
    ],
    "Quality & Delivery": [
      "React Testing Library",
      "ESLint",
      "CI/CD",
      "GitHub Actions",
      "Agile / Scrum",
      "Code Reviews",
      "Jira",
      "Bitbucket",
    ],
    "Design & Prototyping": [
      "Figma",
      "Illustrator",
      "Photoshop",
      "Accessibility (WCAG 2.1)",
    ],
  },

  domainExpertise: [
    "GRC & Risk Compliance — Enterprise SaaS for banking regulation, audit, and policy management",
    "AI Regulatory Intelligence — Automated document ingestion and federal compliance matrix mapping",
    "Predictive Analytics — Executive KPI/KRI dashboards with real-time risk data visualization",
    "Document Management (DMS) — Secure document upload, WebDAV editing, versioning, and workflows",
    "Pharmacy Marketplace — B2B healthcare platform serving 1,000+ certified businesses (HIPAA & DSCSA)",
    "LMS, ERM, CMS & FMS — Enterprise web portals delivered with PHP and .NET backend teams",
    "B2B Marketplaces & Job Portals — Multi-vendor wholesale platforms and end-to-end recruitment apps",
    "Study Abroad & Visa Portals — Client application tracking, document submission, and advisor workflows",
  ],

  experience: [
    {
      role: "Principal Software Engineer",
      company: "360factors, Inc. — US-based SaaS",
      location: "Remote / Office",
      duration: "May 2019 – Dec 2025",
      tech: [
        "React",
        "Next.js",
        "TypeScript",
        "JavaScript (ES6+)",
        "Node.js",
        "Redux Toolkit",
        "Tailwind CSS",
        "Bootstrap",
        "AG Grid",
        "Plotly",
        "React Testing Library",
        "CI/CD",
        "GitHub Actions",
      ],
      achievements: [
        "Accelerated AI Engineering & Execution: Streamlined development workflows using VS Code integrated with GitHub Copilot and Anti-gravity multi-agent frameworks, delivering complex 9-month estimated module roadmaps in under 2 months.",
        "AI-Powered Product Delivery: Delivered the end-to-end frontend architecture for Ask Kaia, an AI-driven regulatory intelligence platform that processes multi-format policy documents and automatically maps them to complex federal compliance matrices.",
        "Enterprise Modular Architecture: Architected and deployed a standardized React/TypeScript reusable component library and micro-frontend framework (50+ production-ready components) adopted across 4 major product lines, cutting overall feature delivery timelines by 30%.",
        "High-Throughput Data Grids: Built virtualized AG Grid tables and Plotly visualizations handling 50,000+ rows of regulatory and financial data with filtering, sorting, and export capabilities.",
        "Engineering Leadership & Mentorship: Directed cross-functional Agile/Scrum teams, established unified engineering standards, conducted high-rigor code reviews, and mentored junior and mid-level engineers in AI-assisted development practices.",
      ],
    },
    {
      role: "Lead Frontend Engineer",
      company: "Plego Technologies",
      location: "Karachi, Pakistan",
      duration: "Jun 2015 – May 2019",
      tech: [
        "HTML5",
        "CSS3 / Sass",
        "JavaScript (ES6+)",
        "jQuery",
        "WordPress",
        "WooCommerce",
        "PHP",
        "REST APIs",
        "Git",
      ],
      achievements: [
        "Technical Leadership & Delivery: Directed frontend engineering across a global enterprise application portfolio (LMS, ERM, CMS, FMS, Job Portals, B2B Marketplaces) in close collaboration with PHP and .NET backend teams.",
        "Performance Optimization & Page Speed: Enhanced WordPress and WooCommerce page-load performance profiles by 60% through asset minification, critical CSS generation, modern compression pipelines, lazy-loading routines, and strict caching strategies.",
        "PageSpeed Benchmarks: Consistently achieved 90+ Google PageSpeed Optimization scores across diverse public and private client platforms.",
        "Design Systems & UI Engineering: Established a unified mobile-first responsive design system deployed across legacy and greenfield products, guaranteeing pixel-perfect rendering across modern and legacy browsers.",
      ],
    },
    {
      role: "Senior Frontend Engineer",
      company: "Techertz",
      location: "Karachi, Pakistan",
      duration: "Jan 2015 – May 2015",
      tech: ["HTML5", "CSS3", "Bootstrap", "JavaScript", "WordPress", "REST APIs"],
      achievements: [
        "Built responsive business websites and custom WordPress implementations from design mockups.",
        "Integrated REST APIs and optimized client-side assets, reducing load times by 25%.",
      ],
    },
    {
      role: "Frontend Developer",
      company: "Coincept Solutions",
      location: "Karachi, Pakistan",
      duration: "Aug 2013 – Jan 2015",
      tech: ["HTML", "CSS", "JavaScript", "jQuery", "WordPress"],
      achievements: [
        "Developed accessible, cross-browser web interfaces and reusable UI elements with HTML, CSS, JavaScript, and jQuery.",
        "Contributed to shared theme codebases and collaborative delivery workflows.",
      ],
    },
  ],

  keyProjects: [
    {
      slug: "ask-kaia",
      name: "Ask Kaia — AI Regulatory Intelligence",
      category: "AI-Native Enterprise SaaS",
      role: "Lead Frontend Architect",
      featuredOnHome: true,
      tech: [
        "React",
        "TypeScript",
        "Next.js",
        "Redux Toolkit",
        "AI Agentic Workflows",
        "REST APIs",
        "AG Grid",
      ],
      description:
        "AI-enabled compliance product for uploading multi-format policy and regulatory documents and automatically cross-referencing them against federal banking regulatory matrices.",
      challenge:
        "Compliance teams at US banks spent weeks manually cross-checking dense policy PDFs against evolving federal regulations, needing an intuitive, auditable AI interface.",
      architecture:
        "Designed an end-to-end React/TypeScript frontend with multi-format document ingestion, structured compliance matrix views, and human-in-the-loop verification workflows.",
      outcome:
        "Automated regulatory mapping workflows and accelerated module delivery using multi-agent AI engineering practices.",
      highlights: [
        "End-to-end frontend architecture for multi-format policy document processing",
        "Automated cross-referencing against complex federal compliance matrices",
        "Interactive full-report & tabular compliance audit views",
      ],
      images: [
        { src: "/projects/ask-kaia.png", label: "Ask Kaia Overview" },
        {
          src: "/projects/ask-kaia-full-report-and-table-data-look.webp",
          label: "Full Report & Table Data",
        },
      ],
    },
    {
      slug: "predict360",
      name: "Predict360 — GRC Enterprise SaaS",
      category: "Enterprise FinTech & Compliance",
      role: "Principal Software Engineer",
      featuredOnHome: true,
      tech: [
        "React",
        "TypeScript",
        "Micro-Frontends",
        "Redux Toolkit",
        "AG Grid",
        "Plotly",
        "WebSocket",
        "Tailwind CSS",
        "Bootstrap",
        "Jira Integration",
        "DMS WebDAV",
      ],
      description:
        "Modular enterprise SaaS supporting governance, risk assessment, compliance workflows, and regulatory reporting for US banking and financial-services organizations.",
      challenge:
        "Multiple product lines suffered from duplicated UI code and sluggish rendering when compliance officers analyzed 50,000+ risk and audit records.",
      architecture:
        "Architected a micro-frontend framework and standardized 50+ component library in React/TypeScript, paired with virtualized AG Grid tables, WebSocket in-app messaging, and WebDAV document editing.",
      outcome:
        "Adopted across 4 major product lines, cutting overall feature delivery timelines by 30% while handling 50,000+ rows smoothly.",
      highlights: [
        "50+ production-ready reusable React/TypeScript components across 4 product lines",
        "30% reduction in overall feature delivery timelines",
        "Virtualized AG Grid tables handling 50,000+ rows with real-time WebSocket messaging",
      ],
      images: [
        {
          src: "/projects/risk-insights.png",
          label: "Risk Insights Dashboard",
        },
        {
          src: "/projects/casemanagement.png",
          label: "Case Management Interface",
        },
        {
          src: "/projects/document-management.png",
          label: "Document Management System",
        },
        { src: "/projects/ingrid-edit-risk.png", label: "Edit Risk Profile" },
        { src: "/projects/add-user-form.png", label: "Add User Form" },
        { src: "/projects/user-list-view.png", label: "User List View" },
        { src: "/projects/in-app-messaging.png", label: "In-App Messaging" },
      ],
    },
    {
      slug: "lumify360",
      name: "Lumify360 — Predictive Analytics",
      category: "Executive BI & Data Visualization",
      role: "Principal Frontend Engineer",
      featuredOnHome: true,
      tech: [
        "React",
        "TypeScript",
        "Plotly",
        "Redux Toolkit",
        "REST APIs",
        "Data Visualization",
      ],
      description:
        "Business intelligence platform aggregating KPI/KRI data into AI-driven predictive dashboards and interactive executive reporting workflows.",
      challenge:
        "Executives needed real-time visibility into risk trends and predictive forecasts without waiting on static spreadsheet exports.",
      architecture:
        "Built modular Plotly chart primitives and KPI/KRI tile layouts connected to predictive analytics endpoints for real-time executive drill-downs.",
      outcome:
        "Enabled banking leadership to monitor key risk indicators and predictive trends in real time.",
      highlights: [
        "AI-integrated KPI/KRI executive dashboards and predictive trend charts",
        "Interactive Plotly visualizations with drill-down filtering",
        "Real-time executive reporting workflows",
      ],
      images: [
        {
          src: "/projects/dashboard-and-tiles.png",
          label: "Dashboard and Tiles View",
        },
        {
          src: "/projects/performance-over-time-and-prediction.png",
          label: "Performance Over Time & Prediction",
        },
      ],
    },
    {
      slug: "rxeed",
      name: "Rxeed — Pharmacy Compliance Marketplace",
      category: "B2B Healthcare & Regulatory",
      role: "Lead Frontend Engineer",
      featuredOnHome: false,
      tech: ["PHP", "Laravel", "Bootstrap", "CSS3", "jQuery", "Data Tables"],
      description:
        "B2B pharmaceutical marketplace with compliance interfaces, HIPAA training modules, C2 eLogbooks, and registration workflows serving 1,000+ certified businesses.",
      challenge:
        "Licensed pharmacies, hospitals, and clinics needed a strictly compliant way to exchange eligible inventory under DSCSA and HIPAA regulations.",
      architecture:
        "Engineered responsive registration workflows, C2 eLogbook interfaces, and high-density inventory tables optimized for operational speed.",
      outcome:
        "Serving 1,000+ certified healthcare businesses with compliant inventory exchange and HIPAA training workflows.",
      highlights: [
        "Serving 1,000+ certified healthcare businesses (Pharmacies, Hospitals, Clinics)",
        "HIPAA training modules, C2 eLogbooks, and DSCSA-aligned workflows",
        "High-efficiency inventory exchange and onboarding UI",
      ],
      images: [
        { src: "/projects/rxeed-1.png", label: "Rxeed Homepage" },
        { src: "/projects/rxeed-2.png", label: "Rxeed Dashboard" },
      ],
    },
    {
      slug: "striveny",
      name: "Striveny — Study Abroad Consultancy",
      category: "Client Consulting & Web Portal",
      role: "Frontend Architect",
      featuredOnHome: false,
      tech: ["Next.js", "React", "Responsive UI", "Web Integration"],
      description:
        "End-to-end study abroad advisory portal guiding students through university selection, application submission, scholarship guidance, and visa processing.",
      challenge:
        "Prospective international students needed clear, transparent country-by-country guidance and streamlined advisor intake.",
      architecture:
        "Built a fast, mobile-first multi-country discovery experience with structured program comparison and application support flows.",
      outcome:
        "Delivered a conversion-focused advisory platform covering country guides, programs, and direct advisor intake.",
      highlights: [
        "Country-specific study abroad guides and program discovery",
        "End-to-end application & visa filing support flows",
        "Mobile-first responsive design and fast page loads",
      ],
      images: [
        { src: "/projects/striveny-1.png", label: "Striveny Homepage" },
        { src: "/projects/striveny-2.png", label: "Study Abroad Programs" },
        { src: "/projects/striveny-3.png", label: "List of Countries" },
      ],
    },
  ] satisfies ProjectItem[],

  certifications: [
    "ReactJS — Complete Guide (Hooks, Redux, Context API), 2023",
    "Advanced JavaScript & Frontend Performance Optimization",
  ],

  education: [
    {
      degree: "Professional Web Development Programme",
      school:
        "Sir Syed University of Engineering & Technology (SSUET), Karachi",
    },
    {
      degree: "Bachelor's Degree",
      school: "University of Karachi",
      year: "2011",
    },
  ],

  languages: [
    { language: "English", proficiency: "Professional Working Proficiency" },
    { language: "Urdu", proficiency: "Native / Bilingual" },
  ],

  additionalInfo: {
    relocation: "Available",
    workVisa: "Open to employer sponsorship",
    availability: "Immediate upon contract or full-time offer",
  },
};
