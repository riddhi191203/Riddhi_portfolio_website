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
    "summary": "Full Stack Developer and final-year B.Tech Computer Science (AI) student, graduating 2027, with production experience in Next.js, React, TypeScript, NestJS and PostgreSQL. Implemented subscription billing and manage CI/CD on AWS at Vayon Cloud. Built and deployed 3 AI SaaS apps with Node.js, Express.js, REST APIs and MongoDB.",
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
      "metric": "23 Pull Requests",
      "context": "Merged on the Vayon production platform since August 2026, out of the team's 40.",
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
        "Implemented subscription billing end to end: 11 API endpoints, seat and storage purchases, GST invoices and daily reminders.",
        "Added 9-currency support with live conversion and filters, plus a Revenue Tracker table for finance.",
        "Manage CI/CD: each deploy builds 3 Docker images and ships to AWS EC2; nightly S3 backups are kept for 14 days.",
        "Set up a new-user demo project and guided tours for 15 modules, and fixed audit findings on access and validation.",
        "Developed the company website (30+ API routes) and added billing, trials and plan limits to the admin panel.",
        "Merged 23 of the team's 40 pull requests since August 2026, on a 3-developer team."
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
        "Multi-tenant architecture with 1,450+ API endpoints, 345+ database tables and 128 screens.",
        "Data is protected by role-based access, PostgreSQL row-level security, server-side encryption and virus scanning of uploads."
      ],
      "highlights": [
        "9 production stages",
        "1,450+ API endpoints",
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
        "Strong password rules, emailed one-time reset links, session revocation and rate limiting, with 31 unit and API tests in CI and 5 end-to-end tests."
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
        "Content Studio with project history, search, editing and PDF export, a Prompt Lab, and light and dark themes, with 27 automated tests."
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
        "SQL"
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
        "CSS3",
        "Vite",
        "React Flow",
        "Responsive Design"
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
        "Supabase",
        "Row-Level Security"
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
        "Playwright",
        "Supertest",
        "Unit Testing"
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
        "Microsoft Azure",
        "Docker Compose"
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
    },
    {
      "category": "CS Fundamentals",
      "skills": [
        "Object-Oriented Programming",
        "DBMS",
        "Operating Systems",
        "Computer Networks"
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
      "title": "Microsoft Certified: Azure AI Engineer Associate (AI-102)",
      "issuer": "Microsoft",
      "date": "April 2026",
      "url": "https://learn.microsoft.com/api/credentials/share/en-us/riddhijain-7131/3C3C6176E8642823?sharingId=4245B2D6109AE10F"
    }
  ],
  "awards": [],
  "extra": []
};
