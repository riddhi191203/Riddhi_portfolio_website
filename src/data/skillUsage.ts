const V = "Vayon", C = "CodeMind AI", Z = "Zenith AI", A = "ATSync AI";
const all = [V, C, Z, A];
const own = [C, Z, A];

// Where each skill is really used, checked against the code of each project.
export const usage: Record<string, string[]> = {
  "JavaScript (ES6+)": own, TypeScript: [V], Python: [], SQL: [V, Z], "C++": [],
  "React.js (v19)": all, "Next.js": [V], Zustand: [V], "Mantine UI": [V], "Tailwind CSS": all, Zod: [V, Z, A], HTML5: all, CSS3: all,
  "Node.js": all, "Express.js": own, NestJS: [V], "REST API Design": all, Swagger: [V], "JWT Authentication": all, "Role-Based Access Control": [V], Razorpay: [V],
  PostgreSQL: [V, Z], MongoDB: [C, A], "Drizzle ORM": [V], Redis: [V], Supabase: [V],
  Git: all, GitHub: all, Postman: [], Jest: [V, A], Biome: [V], ESLint: all, Playwright: [C, Z],
  "AWS (EC2, S3)": [V], Docker: [V, A], "GitHub Actions (CI/CD)": all, Vercel: own, Render: own, "Microsoft Azure": [],
  "LLM Integration (Groq, Google Gemini)": own, "Prompt Engineering": own, "Server-Side Encryption": [V], "Multi-Tenant Architecture": [V],
};

// Said instead of project names when no project on this page uses the skill.
export const notes: Record<string, string> = {
  "Microsoft Azure": "is covered by my Azure AI Engineer Associate (AI-102) certification.",
};
