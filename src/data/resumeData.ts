export interface ResumeBasics {
  name: string;
  title: string;
  summary: string;
  location: string;
  email: string;
  phone: string;
  links: {
    github: string;
    linkedin: string;
  };
}

export interface ResumeAchievement {
  metric: string;
  context: string;
  category: "shipping" | "performance" | "academic" | "security" | "user-impact";
}

export interface ResumeProject {
  title: string;
  github: string;
  demo: string;
  stack: string[];
  bullets: string[];
  highlights: string[];
}

export interface ResumeExperience {
  role: string;
  company: string;
  period: string;
  mode: string;
  stack: string[];
  bullets: string[];
}

export interface ResumeSkillGroup {
  category: string;
  skills: string[];
}

export interface ResumeEducation {
  institution: string;
  degree: string;
  branch?: string;
  period: string;
  location: string;
  cgpaOrYear: string;
}

export interface ResumeCertification {
  title: string;
  issuer: string;
  date: string;
  url?: string;
}

export interface ResumeAward {
  title: string;
  context: string;
}

export interface ResumeData {
  basics: ResumeBasics;
  achievements: ResumeAchievement[];
  experience: ResumeExperience[];
  projects: ResumeProject[];
  skills: ResumeSkillGroup[];
  education: ResumeEducation[];
  certifications: ResumeCertification[];
  awards: ResumeAward[];
  extra: string[];
}

export const resumeData: ResumeData = {
  "basics": {
    "name": "RIDDHI JAIN",
    "title": "Full Stack Developer",
    "summary": "Full stack developer building, securing and deploying production web applications and AI-powered SaaS platforms. Associate Full Stack Developer at Vayon Cloud Private Limited, working with Next.js, React, NestJS, TypeScript, PostgreSQL, Docker and AWS. Built and deployed 3 independent AI SaaS platforms. Microsoft Certified: Azure AI Engineer Associate (AI-102).",
    "location": "Udaipur, Rajasthan",
    "phone": "+91 8233615161",
    "email": "riddhijain.rj47@gmail.com",
    "links": {
      "linkedin": "www.linkedin.com/in/riddhi-jain-1467a8270",
      "github": "github.com/riddhi191203"
    }
  },
  "achievements": [
    {
      "metric": "3 AI SaaS Platforms",
      "context": "Zenith AI, CodeMind AI and ATSync AI, each built and deployed independently.",
      "category": "shipping"
    },
    {
      "metric": "9.77 / 10 CGPA",
      "context": "B.Tech in Computer Science and Engineering (AI) at Geetanjali Institute of Technical Studies.",
      "category": "academic"
    },
    {
      "metric": "330+ Commits",
      "context": "Across 13 merged pull requests on the Vayon production platform since August 2026.",
      "category": "shipping"
    },
    {
      "metric": "9 Languages",
      "context": "CodeMind AI reviews, fixes and translates code across nine programming languages.",
      "category": "user-impact"
    },
    {
      "metric": "86 Tests",
      "context": "Automated Jest and Supertest tests on ATSync AI, run by a GitHub Actions pipeline.",
      "category": "shipping"
    },
    {
      "metric": "Azure AI-102",
      "context": "Microsoft Certified: Azure AI Engineer Associate, April 2026.",
      "category": "academic"
    }
  ],
  "experience": [
    {
      "role": "Associate Full Stack Developer",
      "company": "Vayon Cloud Private Limited",
      "period": "June 2026 - Present",
      "mode": "Part-Time",
      "stack": [
        "Next.js",
        "React",
        "NestJS",
        "TypeScript",
        "PostgreSQL",
        "Drizzle ORM",
        "Docker",
        "AWS",
        "REST APIs",
        "JWT"
      ],
      "bullets": [
        "Own full-stack features end to end: 330+ commits across 13 merged pull requests since August 2026, reporting to the CEO and technical leadership.",
        "Built and manage the CI/CD pipeline and AWS infrastructure: GitHub Actions builds Docker images and deploys to AWS EC2, with automated migrations and nightly backups to S3.",
        "Built subscription billing with Razorpay seat purchases, GST invoices, receipts and renewal reminders.",
        "Built multi-currency support and the Revenue Tracker for the finance modules.",
        "Built the new-user demo project with sample data and guided tours, and fixed audit findings on access rules, validation and mobile layouts.",
        "Built the company website and extended the internal admin panel with billing, trials and plan limits.",
        "Shipped script auto-tagging, campaign notes, version history, download logs and an owner activity page."
      ]
    }
  ],
  "projects": [
    {
      "title": "Vayon",
      "github": "",
      "demo": "https://app.vayon.co",
      "stack": [
        "Next.js 16",
        "React 19",
        "NestJS 11",
        "TypeScript",
        "PostgreSQL",
        "Drizzle ORM",
        "Redis",
        "Docker",
        "GitHub Actions",
        "AWS S3"
      ],
      "bullets": [
        "Cloud platform that takes film and media teams through 9 production stages, from the first idea to the final payout.",
        "Modules include a real-time collaborative idea canvas, script editor, call sheets, budgeting and payout tools.",
        "Multi-tenant architecture with 1,400+ API endpoints, 345+ database tables and 128 screens.",
        "Data is protected by role-based access, PostgreSQL row-level security, server-side encryption and virus scanning of uploads."
      ],
      "highlights": [
        "9 production stages",
        "1,400+ API endpoints",
        "Built at Vayon Cloud"
      ]
    },
    {
      "title": "CodeMind AI",
      "github": "https://github.com/riddhi191203/CodeMind-AI",
      "demo": "https://code-mind-ai-rho.vercel.app",
      "stack": [
        "React 19",
        "Vite",
        "Tailwind CSS",
        "Monaco Editor",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Groq API",
        "JWT",
        "Playwright",
        "GitHub Actions"
      ],
      "bullets": [
        "AI developer workspace for code review, error solving, refactoring, complexity analysis and code translation across 9 languages.",
        "Side-by-side code diffs, shareable report links, a quality-score analytics dashboard, AI chat and PDF export.",
        "Strong password rules, emailed one-time reset links, session revocation and rate limiting, covered by automated tests in CI."
      ],
      "highlights": [
        "9 programming languages",
        "Side-by-side diffs",
        "Shareable reports",
        "Score analytics"
      ]
    },
    {
      "title": "Zenith AI",
      "github": "https://github.com/riddhi191203/Zenith-AI",
      "demo": "https://zenith-ai-seven.vercel.app",
      "stack": [
        "React 19",
        "Vite",
        "Tailwind CSS",
        "Node.js",
        "Express.js",
        "PostgreSQL (Neon)",
        "JWT",
        "Groq API",
        "ClipDrop API",
        "Cloudinary"
      ],
      "bullets": [
        "Full-stack AI SaaS workspace combining content generation, image processing, resume analysis and community sharing.",
        "Article writer, blog title generator and resume review on the Groq API, plus image generation and background removal.",
        "Content Studio with project history, search, editing and PDF export, a Prompt Lab, and light and dark themes."
      ],
      "highlights": [
        "4 integrated modules",
        "Content Studio",
        "Prompt Lab",
        "Image tools"
      ]
    },
    {
      "title": "ATSync AI",
      "github": "https://github.com/riddhi191203/ATSync",
      "demo": "https://at-sync.vercel.app",
      "stack": [
        "React 19",
        "Vite",
        "Tailwind CSS",
        "Node.js",
        "Express.js",
        "MongoDB",
        "JWT",
        "Google Gemini AI",
        "Zod",
        "Puppeteer",
        "Jest",
        "Docker"
      ],
      "bullets": [
        "AI career platform for resume analysis, ATS scoring, skill gap detection and interview preparation.",
        "Google Gemini pipeline that parses PDF resumes, scores ATS compatibility and builds a preparation roadmap, with tailored resume PDF export.",
        "Telegram bot that analyses a resume against a job description in chat.",
        "Fixed a password-reset account-takeover flaw, added ownership checks and rate limiting, and wrote 86 automated tests."
      ],
      "highlights": [
        "ATS scoring",
        "Telegram bot",
        "86 automated tests",
        "Docker and CI"
      ]
    }
  ],
  "skills": [
    {
      "category": "Languages",
      "skills": [
        "JavaScript (ES6+)",
        "TypeScript",
        "Python",
        "SQL",
        "C++"
      ]
    },
    {
      "category": "Frontend",
      "skills": [
        "React.js (v19)",
        "Next.js",
        "Zustand",
        "Mantine UI",
        "Tailwind CSS",
        "Zod",
        "HTML5",
        "CSS3"
      ]
    },
    {
      "category": "Backend",
      "skills": [
        "Node.js",
        "Express.js",
        "NestJS",
        "REST API Design",
        "Swagger",
        "JWT Authentication",
        "Role-Based Access Control",
        "Razorpay"
      ]
    },
    {
      "category": "Databases",
      "skills": [
        "PostgreSQL",
        "MongoDB",
        "Drizzle ORM",
        "Redis",
        "Supabase"
      ]
    },
    {
      "category": "Developer Tools",
      "skills": [
        "Git",
        "GitHub",
        "Postman",
        "Jest",
        "Biome",
        "ESLint",
        "Playwright"
      ]
    },
    {
      "category": "Cloud & DevOps",
      "skills": [
        "AWS (EC2, S3)",
        "Docker",
        "GitHub Actions (CI/CD)",
        "Vercel",
        "Render",
        "Microsoft Azure"
      ]
    },
    {
      "category": "AI & Security",
      "skills": [
        "LLM Integration (Groq, Google Gemini)",
        "Prompt Engineering",
        "Server-Side Encryption",
        "Multi-Tenant Architecture"
      ]
    }
  ],
  "education": [
    {
      "institution": "GEETANJALI INSTITUTE OF TECHNICAL STUDIES",
      "degree": "Bachelor of Technology (B.Tech)",
      "branch": "Computer Science and Engineering (AI)",
      "period": "2023 - 2027",
      "location": "Udaipur (Raj.)",
      "cgpaOrYear": "CGPA: 9.77 / 10.00"
    }
  ],
  "certifications": [
    {
      "title": "Microsoft Azure AI-102: Azure AI Engineer Associate",
      "issuer": "Microsoft",
      "date": "April 2026",
      "url": "https://learn.microsoft.com/api/credentials/share/en-us/riddhijain-7131/3C3C6176E8642823?sharingId=4245B2D6109AE10F"
    }
  ],
  "awards": [],
  "extra": []
};
