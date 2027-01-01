const V = "Vayon", C = "CodeMind AI", Z = "Zenith AI", A = "ATSync AI";
const all = [V, C, Z, A];
const own = [C, Z, A];

// Where each skill is really used, checked against the code of each project.
export const usage: Record<string, string[]> = {
  "JavaScript (ES6+)": own, TypeScript: [V], Python: [], SQL: [V, Z], 
  "React.js (v19)": all, "Next.js": [V], Zustand: [V], "Mantine UI": [V], "Tailwind CSS": all, Zod: [V, Z, A], HTML5: all, CSS3: all, Vite: own, "React Flow": [V], "Responsive Design": all,
  "Node.js": all, "Express.js": own, NestJS: [V], "REST API Design": all, Swagger: [V], "JWT Authentication": all, "Role-Based Access Control": [V], Razorpay: [V],
  PostgreSQL: [V, Z], MongoDB: [C, A], "Drizzle ORM": [V], Redis: [V], Supabase: [V], "Row-Level Security": [V],
  Git: all, GitHub: all, Postman: [], Jest: [V, A], Biome: [V], ESLint: all, Playwright: [C, Z, A], Supertest: [A], "Unit Testing": all,
  "AWS (EC2, S3)": [V], Docker: [V, A], "GitHub Actions (CI/CD)": all, Vercel: own, Render: own, "Microsoft Azure": [], "Docker Compose": [V, A],
  "LLM Integration (Groq, Google Gemini)": own, "Prompt Engineering": own, "Server-Side Encryption": [V], "Multi-Tenant Architecture": [V],
  "Object-Oriented Programming": [], DBMS: [], "Operating Systems": [], "Computer Networks": [],
};

// Said instead of project names when no project on this page uses the skill.
export const notes: Record<string, string> = {
  "Microsoft Azure": "is covered by my Azure AI Engineer Associate (AI-102) certification.",
  "Object-Oriented Programming": "is part of my computer science coursework.",
  DBMS: "is part of my computer science coursework.",
  "Operating Systems": "is part of my computer science coursework.",
  "Computer Networks": "is part of my computer science coursework.",
};
