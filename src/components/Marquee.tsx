const tech = ["Next.js", "React", "TypeScript", "NestJS", "Node.js", "Express", "PostgreSQL", "MongoDB", "Redis", "Drizzle ORM", "Docker", "AWS", "GitHub Actions", "Tailwind CSS", "Groq", "Gemini"];

// The list is rendered twice so the strip can loop without a gap.
export default function Marquee() {
  return (
    <div className="marquee-wrap overflow-hidden border-b border-line bg-card/50 py-4" aria-hidden="true">
      <div className="marquee">
        {[...tech, ...tech].map((name, i) => (
          <span key={i} className="flex items-center gap-10 pr-10 font-mono text-sm text-muted">
            {name}
            <span className="text-accent-2">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}
