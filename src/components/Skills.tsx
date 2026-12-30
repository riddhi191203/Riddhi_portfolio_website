import { useState } from "react";
import { motion } from "motion/react";
import { resumeData } from "../data/resumeData";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { notes, usage } from "../data/skillUsage";

export default function Skills() {
  const [picked, setPicked] = useState("React.js (v19)");
  const found = usage[picked] ?? [];

  return (
    <section id="skills" className="shell py-20">
      <SectionHeading eyebrow="Skills" title="What I work with" text="Pick any skill to see where I have used it." />

      <div role="status" className="mb-6 flex flex-wrap items-center gap-2 rounded-2xl border border-accent/30 bg-accent/5 px-5 py-4 font-mono text-sm">
        <span className="text-accent">{picked}</span>
        <span className="text-muted">{found.length ? "is used in" : notes[picked] ?? "is part of my toolkit, outside the projects shown here."}</span>
        {found.map((title) => (
          <motion.a key={picked + title} href="#projects" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="rounded-full bg-accent-2/20 px-3 py-1 text-xs text-ivory hover:bg-accent-2/40">{title}</motion.a>
        ))}
      </div>

      <dl className="border-t border-line">
        {resumeData.skills.map((group) => (
          <Reveal key={group.category}>
            <div className="grid gap-3 border-b border-line py-5 md:grid-cols-[14rem_1fr]">
              <dt className="font-display text-2xl">{group.category}</dt>
              <dd className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <button key={skill} onClick={() => setPicked(skill)} aria-pressed={picked === skill} className={`cursor-pointer rounded-full border px-3 py-1.5 text-xs transition-colors duration-200 ${picked === skill ? "border-accent bg-accent font-semibold text-ink" : "border-accent-2/50 text-ivory hover:border-accent"}`}>
                    {skill}
                  </button>
                ))}
              </dd>
            </div>
          </Reveal>
        ))}
      </dl>
    </section>
  );
}
