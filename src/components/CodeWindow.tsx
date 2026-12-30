import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

// Each line is a list of [text, colour] pieces.
const lines: string[][][] = [
  [["const ", "text-fuchsia-400"], ["riddhi", "text-cyan-300"], [" = {", ""]],
  [["  role", "text-indigo-300"], [": ", ""], ['"Associate Full Stack Developer"', "text-emerald-300"], [",", ""]],
  [["  company", "text-indigo-300"], [": ", ""], ['"Vayon Cloud"', "text-emerald-300"], [",", ""]],
  [["  stack", "text-indigo-300"], [": [", ""], ['"Next.js"', "text-emerald-300"], [", ", ""], ['"NestJS"', "text-emerald-300"], [", ", ""], ['"Node"', "text-emerald-300"], ["],", ""]],
  [["  data", "text-indigo-300"], [": [", ""], ['"PostgreSQL"', "text-emerald-300"], [", ", ""], ['"MongoDB"', "text-emerald-300"], ["],", ""]],
  [["  cloud", "text-indigo-300"], [": [", ""], ['"AWS"', "text-emerald-300"], [", ", ""], ['"Docker"', "text-emerald-300"], ["],", ""]],
  [["  certified", "text-indigo-300"], [": ", ""], ['"Azure AI-102"', "text-emerald-300"], [",", ""]],
  [["  openToWork", "text-indigo-300"], [": ", ""], ["true", "text-amber-300"], [",", ""]],
  [["};", ""]],
];

const total = lines.flat().reduce((sum, [text]) => sum + text.length, 0);

export default function CodeWindow() {
  const reduced = useReducedMotion();
  const [typed, setTyped] = useState(0);
  const shown = reduced ? total : typed;

  useEffect(() => {
    if (reduced || typed >= total) return;
    const timer = setTimeout(() => setTyped(typed + 2), 22);
    return () => clearTimeout(timer);
  }, [typed, reduced]);

  let left = shown;

  return (
    <figure className="overflow-hidden rounded-2xl border border-line bg-card/85 shadow-2xl shadow-indigo-950/60 backdrop-blur">
      <figcaption className="flex items-center gap-2 border-b border-line px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-rose-400/80" />
        <span className="h-3 w-3 rounded-full bg-amber-300/80" />
        <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
        <span className="ml-2 font-mono text-xs text-muted">riddhi.ts</span>
      </figcaption>
      <pre className="overflow-x-auto p-4 font-mono text-[11px] leading-6 sm:p-5 sm:text-[13px] sm:leading-7">
        {lines.map((line, row) => (
          <div key={row} className="flex min-h-[1.5rem] whitespace-pre">
            <span aria-hidden="true" className="w-7 shrink-0 select-none text-muted/40">{row + 1}</span>
            <code>
              {line.map(([text, colour], i) => {
                const part = text.slice(0, Math.max(0, left));
                left -= text.length;
                return <span key={i} className={colour}>{part}</span>;
              })}
            </code>
          </div>
        ))}
      </pre>
      <div className="border-t border-line px-5 py-3 font-mono text-xs text-muted">
        <span className="text-emerald-300">$</span> {shown >= total ? "build passed. ready to ship " : "compiling "}
        <span className="caret" />
      </div>
    </figure>
  );
}
