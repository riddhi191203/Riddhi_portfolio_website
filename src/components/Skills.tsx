import { useState } from "react";
import { motion } from "motion/react";
import { resumeData } from "../data/resumeData";
import SectionHeading from "./SectionHeading";
import { notes, usage } from "../data/skillUsage";

const row = { hidden: {}, shown: { transition: { staggerChildren: 0.05 } } };
// Chips start scattered and fly into place. The offsets are fixed per position.
const chip = {
  hidden: (i: number) => ({ opacity: 0, x: ((i * 137) % 420) - 210, y: ((i * 89) % 180) - 90, rotate: ((i * 67) % 120) - 60 }),
  shown: { opacity: 1, x: 0, y: 0, rotate: 0, transition: { type: "spring" as const, stiffness: 110, damping: 14 } },
};
const title = { hidden: { opacity: 0, x: -24 }, shown: { opacity: 1, x: 0 } };
const line = { hidden: { scaleX: 0 }, shown: { scaleX: 1, transition: { duration: 0.8 } } };

export default function Skills() {
  const [picked, setPicked] = useState("React.js (v19)");
  const found = usage[picked] ?? [];

  return (
    <section id="skills" className="shell overflow-x-clip py-20">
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
          <motion.div key={group.category} variants={row} initial="hidden" whileInView="shown" viewport={{ once: true, amount: 0.6 }} className="relative grid gap-3 py-5 md:grid-cols-[14rem_1fr]">
            <motion.dt variants={title} className="font-display text-2xl">{group.category}</motion.dt>
            <dd className="flex flex-wrap gap-2">
              {group.skills.map((skill, i) => (
                <motion.button key={skill} custom={i} variants={chip} onClick={() => setPicked(skill)} aria-pressed={picked === skill} whileHover={{ y: -4 }} whileTap={{ scale: 0.92 }} className={`relative isolate cursor-pointer rounded-full border px-3 py-1.5 text-xs transition-colors duration-300 ${picked === skill ? "border-transparent font-semibold text-ink" : "border-accent-2/50 text-ivory hover:border-accent hover:shadow-[0_0_18px_-4px_#67e8f9]"}`}>
                  {picked === skill && (
                    <>
                      <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute -inset-px -z-10 rounded-full bg-accent shadow-[0_0_24px_-4px_#67e8f9]" />
                      <motion.span aria-hidden initial={{ scale: 1, opacity: 0.9 }} animate={{ scale: 1.9, opacity: 0 }} transition={{ duration: 0.7 }} className="pointer-events-none absolute inset-0 rounded-full border-2 border-accent" />
                    </>
                  )}
                  {skill}
                </motion.button>
              ))}
            </dd>
            <motion.span aria-hidden variants={line} className="absolute inset-x-0 bottom-0 h-px origin-left bg-line" />
          </motion.div>
        ))}
      </dl>
    </section>
  );
}
