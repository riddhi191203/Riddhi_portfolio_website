import { useState, type ReactNode } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, Github, Lock } from "lucide-react";
import { resumeData, type ResumeProject } from "../data/resumeData";
import SectionHeading from "./SectionHeading";

type Info = { label: string; summary: string; image: string; color: string; points: number[] };

// `points` picks which of the project's bullets fit on its card.
const about: Record<string, Info> = {
  Vayon: { label: "At work · Film and media production", summary: "The multi-tenant SaaS I build at Vayon Cloud. It takes a production through 9 stages, from the first idea to payouts.", image: "/work/vayon.jpg", color: "#67e8f9", points: [1, 3] },
  CollabSpace: { label: "Real-time team workspace", summary: "Plan work on boards and timelines, write documents together and chat, with everyone's changes appearing live.", image: "/work/collabspace.jpg", color: "#fcd34d", points: [0, 1, 3] },
  "CodeMind AI": { label: "AI developer workspace", summary: "Reviews, fixes and translates code, and answers questions about a whole project.", image: "/work/codemind.jpg?v=2", color: "#a5b4fc", points: [0, 1, 2] },
  "Zenith AI": { label: "AI creative workspace", summary: "Writes, designs, answers questions about your documents and chains the steps into workflows.", image: "/work/zenith.jpg?v=2", color: "#f0abfc", points: [0, 1, 2] },
  "ATSync AI": { label: "AI career platform", summary: "Checks a resume against a job description, plans interview preparation and tracks applications.", image: "/work/atsync.jpg?v=3", color: "#6ee7b7", points: [1, 2, 3] },
};

const vayonNumbers = [
  ["1,450+", "API endpoints"],
  ["345+", "database tables"],
  ["128", "screens"],
];

const host = (url: string) => url.replace(/^https?:\/\//, "").replace(/\/$/, "");

// A browser window around a project's screenshot.
function Frame({ url, children }: { url: string; children: ReactNode }) {
  return (
    <span className="block overflow-hidden rounded-2xl border border-line bg-card shadow-2xl shadow-black/60">
      <span className="flex items-center gap-1.5 border-b border-line px-4 py-2.5">
        <span className="h-2 w-2 rounded-full bg-rose-400/70" />
        <span className="h-2 w-2 rounded-full bg-amber-300/70" />
        <span className="h-2 w-2 rounded-full bg-emerald-400/70" />
        <span className="ml-2 truncate rounded bg-ink px-2 py-0.5 font-mono text-[10px] text-muted">{host(url)}</span>
      </span>
      <span className="relative block aspect-[16/11] overflow-hidden">{children}</span>
    </span>
  );
}

// Tall screenshots scroll to the bottom while hovered.
const shot = "h-full w-full object-cover object-top transition-[object-position] duration-[1200ms] ease-in-out group-hover:object-bottom group-hover:duration-[7000ms] motion-reduce:transition-none";

const wipe = { hidden: { clipPath: "inset(0% 0% 100% 0%)" }, shown: { clipPath: "inset(0% 0% 0% 0%)", transition: { duration: 0.8, ease: "easeInOut" as const } } };

function Entry({ project, index, active, onActive }: { key?: string; project: ResumeProject; index: number; active: boolean; onActive: (index: number) => void }) {
  const info = about[project.title];

  return (
    <motion.article
      id={`project-card-${index}`}
      // Becomes the active project when it crosses the middle of the screen.
      onViewportEnter={() => onActive(index)}
      viewport={{ margin: "-50% 0px -50% 0px" }}
      className={`flex flex-col justify-center gap-4 border-t border-line py-10 transition-opacity duration-500 focus-within:opacity-100 lg:min-h-[80vh] lg:border-0 ${active ? "" : "lg:opacity-25"}`}
    >
      {/* Small screens get a screenshot with each project. */}
      <motion.a href={project.demo} target="_blank" rel="noreferrer" aria-label={`Open ${project.title}`} className="group block lg:hidden" initial="hidden" whileInView="shown" viewport={{ once: true, amount: 0.4 }}>
        <motion.span variants={wipe} className="block">
          <Frame url={project.demo}>
            <img src={info.image} alt={`Screenshot of ${project.title}`} loading="lazy" className={shot} />
          </Frame>
        </motion.span>
      </motion.a>

      <p className="font-mono text-[11px] uppercase tracking-[0.2em]" style={{ color: info.color }}>0{index + 1} · {info.label}</p>
      <h3 className="font-display text-4xl font-bold leading-none tracking-tight sm:text-5xl">{project.title}</h3>
      <span aria-hidden="true" className={`block h-0.5 rounded-full transition-all duration-700 ${active ? "w-24" : "w-8"}`} style={{ background: info.color }} />
      <p className="text-base leading-7 text-ivory/85">{info.summary}</p>
      <ul className="space-y-1.5 text-sm leading-6 text-muted">
        {info.points.map((i) => project.bullets[i]).filter(Boolean).map((bullet) => (
          <li key={bullet} className="flex gap-2.5">
            <span className="font-mono" style={{ color: info.color }}>›</span>
            {bullet}
          </li>
        ))}
      </ul>
      {project.title === "Vayon" && (
        <dl className="grid grid-cols-3 gap-px overflow-hidden rounded-xl border border-line bg-line">
          {vayonNumbers.map(([value, label]) => (
            <div key={label} className="flex flex-col-reverse bg-ink px-3 py-2">
              <dt className="text-[10px] text-muted">{label}</dt>
              <dd className="font-display text-xl font-bold" style={{ color: info.color }}>{value}</dd>
            </div>
          ))}
        </dl>
      )}
      <div className="flex flex-wrap gap-1.5">
        {project.stack.slice(0, 8).map((tech) => (
          <span key={tech} className="rounded-md border border-line bg-card px-2 py-0.5 font-mono text-[10px] text-ivory/70">{tech}</span>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-3 pt-1">
        <a href={project.demo} target="_blank" rel="noreferrer" className="btn btn-accent !py-2">
          Live project<ArrowUpRight className="h-4 w-4" />
        </a>
        {project.github ? (
          <a href={project.github} target="_blank" rel="noreferrer" className="btn !py-2">
            <Github className="h-4 w-4" />Source
          </a>
        ) : (
          <span className="inline-flex items-center gap-2 text-xs text-muted"><Lock className="h-3.5 w-3.5" />Private code</span>
        )}
      </div>
    </motion.article>
  );
}

// The pinned screen: each screenshot wipes up over the one before it.
function Stage({ active }: { active: number }) {
  const project = resumeData.projects[active];
  const { color } = about[project.title];

  return (
    <div className="sticky top-16 flex h-[calc(100vh-4rem)] flex-col justify-center gap-5">
      <a href={project.demo} target="_blank" rel="noreferrer" aria-label={`Open ${project.title}`} className="group relative block">
        <span aria-hidden="true" className="absolute -inset-10 transition-[background] duration-700" style={{ background: `radial-gradient(closest-side, ${color}30, transparent)` }} />
        <span className="relative block">
          <Frame url={project.demo}>
            {resumeData.projects.map((item, index) => (
              <motion.span key={item.title} className="absolute inset-0 block" initial={false} animate={index <= active ? "shown" : "hidden"} variants={wipe}>
                <img src={about[item.title].image} alt={index === active ? `Screenshot of ${item.title}` : ""} className={shot} />
              </motion.span>
            ))}
            {/* A line of the project's colour rides the edge of the wipe. */}
            <motion.span key={active} aria-hidden="true" initial={{ top: "100%", opacity: 1 }} animate={{ top: "0%", opacity: 0 }} transition={{ duration: 0.8, ease: "easeInOut", opacity: { delay: 0.6, duration: 0.2 } }} className="absolute inset-x-0 h-0.5" style={{ background: color, boxShadow: `0 0 18px 3px ${color}` }} />
          </Frame>
        </span>
      </a>
      <div aria-hidden="true" className="flex gap-2">
        {resumeData.projects.map((item, index) => (
          <span key={item.title} className="h-1 flex-1 rounded-full bg-line transition-colors duration-500" style={index === active ? { background: color } : undefined} />
        ))}
      </div>
    </div>
  );
}

export default function Projects() {
  const [active, setActive] = useState(0);

  return (
    <section id="projects" className="shell overflow-x-clip py-20">
      <SectionHeading eyebrow="Selected work" title="Products in production" text="One platform built with a team at work, and four of my own, designed, built and deployed end to end." />
      <div className="lg:grid lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
        <div>
          {resumeData.projects.map((project, index) => (
            <Entry key={project.title} project={project} index={index} active={index === active} onActive={setActive} />
          ))}
        </div>
        <div className="hidden lg:block">
          <Stage active={active} />
        </div>
      </div>
    </section>
  );
}
