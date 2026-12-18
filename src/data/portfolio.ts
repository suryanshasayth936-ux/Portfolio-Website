export type LinkValue = string;

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  summary: string;
  prCountLabel: string;
  prLinksPlaceholder: LinkValue;
  repositories: {
    id: "stdlib" | "sympy";
    name: string;
    repoUrl: string;
    prSummary: string;
    highlights: string[];
  }[];
  workflowNote: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle?: string;
  status: "Completed" | "In Progress";
  year: string;
  description: string;
  highlights: string[];
  techStack: string[];
  githubUrl: LinkValue;
  liveDemoUrl: LinkValue;
  placeholderNote?: string;
}

export interface SkillCategory {
  id: string;
  category: string;
  items: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  year: string;
  badge: string;
  description: string;
}

export const PLACEHOLDER_PREFIX = "[ADD_";

export function isPlaceholderLink(value: string): boolean {
  return value.startsWith(PLACEHOLDER_PREFIX) || value.trim() === "";
}

export const portfolioData = {
  profile: {
    name: "Suryansh Seth",
    shortHandle: "suryansh.dev",
    headline:
      "Full-Stack Engineer & Open-Source Contributor building reliable web systems and AI tooling.",
    roleLabel: "B.Tech CSE (AI & ML) Undergraduate · Full-Stack & SWE Internships",
    availability: "Open to Full-Stack & SWE Internships",
    location: "Ghaziabad, Uttar Pradesh, India",
    email: "suryanshseth936@gmail.com",
    phone: "9198522174",
    resumePath: "/resume.pdf",
    bio: "Second-year B.Tech Computer Science (AI & ML) undergraduate with hands-on experience shipping end-to-end applications across React, Node.js, Express, FastAPI, and MongoDB, grounded in C++ Data Structures and Algorithms. Contributed 7 merged pull requests to stdlib-js and sympy, bringing production code-review rigor and practical Generative AI integration.",
    socials: {
      github: "https://github.com/suryanshasayth936-ux",
      linkedin: "https://linkedin.com/in/suryansh-seth-dev",
    },
    highlights: [
      {
        value: "7 PRs",
        label: "Merged in stdlib-js & sympy",
      },
      {
        value: "100 / 100",
        label: "AMCAT Automata Coding Score",
      },
      {
        value: "ICPC 2026",
        label: "India Prelims — Team QUBit",
      },
    ],
  },

  experience: [
    {
      id: "oss-stdlib-sympy",
      role: "Open-Source Contributor",
      organization: "stdlib-js/stdlib & sympy/sympy",
      location: "Remote",
      period: "Oct 2026 – Nov 2026",
      prCountLabel: "7 Merged PRs",
      prLinksPlaceholder: "[ADD_PR_LINKS]",
      summary:
        "Contributed production-reviewed improvements across two flagship open-source scientific and mathematical computing libraries under strict CI and linting pipelines.",
      repositories: [
        {
          id: "stdlib",
          name: "stdlib-js/stdlib",
          repoUrl: "https://github.com/stdlib-js/stdlib",
          prSummary: "6 Merged Pull Requests",
          highlights: [
            "Migrated legacy scalar2ndarray calls to typed Tensor0D constructors across package modules, unit tests, benchmarks, and documentation.",
            "Maintained strict backward compatibility, style compliance, and automated CI test suites across every merged change.",
          ],
        },
        {
          id: "sympy",
          name: "sympy/sympy",
          repoUrl: "https://github.com/sympy/sympy",
          prSummary: "1 Merged Pull Request",
          highlights: [
            "Refactored block matrix determinant evaluation (_eval_determinant) to support generalized n × n block triangular matrices.",
            "Passed maintainer code reviews while expanding symbolic computation coverage.",
          ],
        },
      ],
      workflowNote:
        "Operated within production open-source workflows adhering to Git branching conventions, automated continuous integration checks, and strict linting standards.",
    },
  ] satisfies ExperienceItem[],

  projects: [
    {
      id: "vigilcomp-ai",
      title: "VigilComp AI — Autonomous Compliance & Policy Copilot",
      subtitle: "Inspired by Comp AI ($34M Series A)",
      status: "Completed",
      year: "2026",
      description:
        "AI-native SOC 2, ISO 27001, HIPAA, and GDPR readiness platform combining live GitHub repository security scanning with Gemini 4 Hydrogen structured gap audits.",
      highlights: [
        "Built real-time GitHub REST API evidence collection verifying LICENSE, SECURITY.md, Dependabot, CI/CD workflows, CODEOWNERS, and secrets hygiene.",
        "Integrated Google Gemini 4 Hydrogen Interactions API with Zod-validated JSON schemas, natural-language policy editing, and Supabase PostgreSQL persistence.",
      ],
      techStack: [
        "Next.js",
        "TypeScript",
        "Supabase",
        "Gemini 4 Hydrogen",
        "Tailwind CSS",
      ],
      githubUrl: "https://github.com/suryanshasayth936-ux/VigilComp_AI",
      liveDemoUrl: "https://vigil-comp-ai.vercel.app/",
    },
    {
      id: "oiml-r76-calibration",
      title: "OIML R-76 Weighing Scale Calibration System",
      subtitle: "Smart India Hackathon (SIH 2026)",
      status: "Completed",
      year: "2026",
      description:
        "Offline-first metrology web application automating Non-Automatic Weighing Instrument (NAWI) Maximum Permissible Error (MPE) calculations per OIML R-76 standards.",
      highlights: [
        "Engineered multi-point load testing validation to verify calibration accuracy across measurement intervals.",
        "Implemented client-side PDF generation to produce legally compliant calibration reports with zero network dependency or heavy backend infrastructure.",
      ],
      techStack: [
        "React.js",
        "Node.js",
        "JavaScript (ES6+)",
        "Client-Side PDF Generation",
      ],
      githubUrl: "[ADD_GITHUB_LINK]",
      liveDemoUrl: "[ADD_LIVE_DEMO_LINK]",
    },
    {
      id: "collaborative-dsa-sandbox",
      title: "Real-Time Collaborative Code Execution & DSA Sandbox",
      status: "In Progress",
      year: "2026",
      description:
        "Multi-user collaborative coding and algorithm execution platform powered by stateful WebSockets and isolated Docker sandboxes.",
      highlights: [
        "Building real-time multi-user editing and execution synchronization over bidirectional WebSockets with concurrency handling.",
        "Designing isolated Docker containers to safely execute untrusted C++ and Python submissions with runtime/memory profiling and a target execution latency under [X ms].",
      ],
      techStack: [
        "React.js",
        "Node.js",
        "WebSockets",
        "Docker",
        "C++",
        "Python",
      ],
      githubUrl: "[ADD_GITHUB_LINK]",
      liveDemoUrl: "[ADD_LIVE_DEMO_LINK]",
      placeholderNote: "Target execution latency [X ms] pending benchmark finalization",
    },
    {
      id: "agentic-pr-triage",
      title: "Agentic GitHub PR Triage & Codebase Intelligence Assistant",
      status: "In Progress",
      year: "2026",
      description:
        "Event-driven code review assistant combining deterministic AST static analysis with Gemini API structured outputs for automated PR triage.",
      highlights: [
        "Developing a FastAPI event-driven backend that ingests GitHub repository webhooks and parses Abstract Syntax Trees (AST) to flag logic regressions and style issues.",
        "Integrating Gemini API structured outputs to produce grounded architecture explanations and deterministic JSON review summaries.",
      ],
      techStack: [
        "FastAPI",
        "Python",
        "AST Parsing",
        "Gemini API",
        "GitHub Webhooks",
      ],
      githubUrl: "[ADD_GITHUB_LINK]",
      liveDemoUrl: "[ADD_LIVE_DEMO_LINK]",
    },
  ] satisfies ProjectItem[],

  skills: [
    {
      id: "languages",
      category: "Languages",
      items: ["C++", "Python", "JavaScript (ES6+)", "HTML5", "CSS3"],
    },
    {
      id: "frontend",
      category: "Frontend",
      items: ["React.js", "Tailwind CSS", "EJS"],
    },
    {
      id: "backend-db",
      category: "Backend & Databases",
      items: [
        "Node.js",
        "Express.js",
        "FastAPI",
        "MongoDB",
        "Mongoose",
        "REST APIs",
      ],
    },
    {
      id: "ai-ml",
      category: "AI, ML & Data",
      items: [
        "Generative AI",
        "Retrieval-Augmented Generation (RAG)",
        "Vector Embeddings",
        "Gemini API",
      ],
    },
    {
      id: "tools-cs",
      category: "Developer Tools & Core CS",
      items: [
        "Git",
        "GitHub",
        "Linux / macOS CLI",
        "Data Structures & Algorithms",
        "Object-Oriented Programming (OOP)",
      ],
    },
  ] satisfies SkillCategory[],

  education: {
    institution:
      "Dr. A.P.J. Abdul Kalam Technical University (AKTU) / Mirai School of Technology",
    location: "Ghaziabad, UP",
    degree: "B.Tech in Computer Science and Engineering (AI and ML)",
    graduation: "Expected Graduation: 2029",
    standing: "Second-Year Undergraduate",
  },

  certifications: [
    {
      id: "icpc-2026",
      title: "ICPC India Preliminary Round — Team QUBit",
      year: "2026",
      badge: "Competitive Programming",
      description:
        "Competed in the collegiate programming contest, solving algorithmic optimization problems under strict time constraints.",
    },
    {
      id: "amcat-2026",
      title: "AMCAT Employability Assessment",
      year: "2026",
      badge: "100 / 100 Automata",
      description:
        "Achieved a perfect 100/100 score in the Automata coding module.",
    },
    {
      id: "mongodb-2026",
      title: "MongoDB University Certification",
      year: "2026",
      badge: "Verified Credential",
      description:
        "Completed the CRUD Operations in MongoDB certification.",
    },
  ] satisfies CertificationItem[],
} as const;
