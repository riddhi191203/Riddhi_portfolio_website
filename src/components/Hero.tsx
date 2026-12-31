import { ArrowDown, FileText, Github, Linkedin, Mail } from "lucide-react";
import { resumeData } from "../data/resumeData";
import CodeWindow from "./CodeWindow";
import CountUp from "./CountUp";
import Reveal from "./Reveal";
import Typed from "./Typed";
import Tilt from "./Tilt";

const roles = ["production SaaS", "secure APIs", "AI products", "cloud pipelines"];

const numbers = [
  ["23", "pull requests merged at Vayon since Aug 2026"],
  ["1,450+", "API endpoints on the platform I build"],
  ["3", "AI SaaS products of my own, live"],
  ["9.77", "CGPA out of 10"],
];

export default function Hero({ onOpenResume }: { onOpenResume: () => void }) {
  const { basics } = resumeData;
  const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(basics.email)}`;

  return (
    <section id="top" className="relative border-b border-line">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="grid-bg absolute inset-0" />
        <div className="blob -left-24 top-10 h-80 w-80 bg-cyan-500" />
        <div className="blob right-0 -top-16 h-96 w-96 bg-indigo-600" />
        <div className="blob bottom-0 left-1/2 h-64 w-64 bg-fuchsia-600" />
      </div>
      <div className="shell relative pb-10 pt-12 lg:pt-16">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.35fr_1fr]">
          <Reveal>
            <p className="inline-flex items-center gap-2 rounded-full border border-line px-3 py-1.5 text-xs text-muted">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Open to full-time roles · {basics.location}
            </p>
            <h1 className="mt-6 font-display text-6xl font-bold leading-[0.98] tracking-tight sm:text-7xl lg:text-8xl">
              <span className="gradient-text">Riddhi Jain</span>
            </h1>
            <p className="mt-4 max-w-xl font-display text-2xl leading-snug sm:text-3xl">
              Full stack developer who ships{" "}
              <Typed words={roles} />
            </p>
            <p className="mt-4 max-w-xl text-sm leading-7 text-muted">
              I build and secure web applications with React and Node.js, and run the pipelines that deploy them.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button onClick={onOpenResume} className="btn btn-accent"><FileText className="h-4 w-4" />View résumé</button>
              <a href="#projects" className="btn">See my work<ArrowDown className="h-4 w-4" /></a>
              <a href={gmail} target="_blank" rel="noreferrer" className="btn !px-3" aria-label="Email"><Mail className="h-4 w-4" /></a>
              <a href={`https://${basics.links.github}`} target="_blank" rel="noreferrer" className="btn !px-3" aria-label="GitHub"><Github className="h-4 w-4" /></a>
              <a href={`https://${basics.links.linkedin}`} target="_blank" rel="noreferrer" className="btn !px-3" aria-label="LinkedIn"><Linkedin className="h-4 w-4" /></a>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <Tilt>
              <CodeWindow />
            </Tilt>
          </Reveal>
        </div>

        <Reveal delay={0.2}>
          <dl className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-4">
            {numbers.map(([value, label]) => (
              <div key={label} className="flex flex-col-reverse bg-ink p-5">
                <dt className="mt-1 text-xs leading-5 text-muted">{label}</dt>
                <dd className="font-display text-3xl font-bold text-accent sm:text-4xl"><CountUp value={value} /></dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
