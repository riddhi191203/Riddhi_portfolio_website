import { motion } from "motion/react";
import { resumeData } from "../data/resumeData";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Experience() {
  return (
    <section id="experience" className="overflow-x-clip border-y border-line bg-card/40">
      <div className="shell py-20">
        <SectionHeading eyebrow="Experience" title="Where I work" />
        {resumeData.experience.map((job) => (
          <Reveal key={job.company}>
            <article className="grid gap-8 lg:grid-cols-[1fr_2fr]">
              <div className="self-start lg:sticky lg:top-24">
                <h3 className="font-display text-3xl">{job.company}</h3>
                <p className="mt-2 font-semibold">{job.role}</p>
                <p className="mt-1 text-sm text-muted">{job.period} · {job.mode}</p>
                <p className="mt-5 text-xs leading-6 text-ivory/70">{job.stack.join("  ·  ")}</p>
              </div>
              <ol className="relative">
                <motion.span aria-hidden="true" className="absolute left-0 top-0 h-full w-px origin-top bg-gradient-to-b from-cyan-300 via-indigo-400 to-transparent" initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true }} transition={{ duration: 1.6, ease: "easeOut" }} />
                {job.bullets.map((bullet, index) => (
                  <motion.li initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08, duration: 0.5 }} key={bullet} className="relative pb-6 pl-7 text-sm leading-7 text-muted last:pb-0">
                    <span className="absolute -left-[5px] top-2.5 h-[9px] w-[9px] rounded-full border border-accent bg-ink" />
                    {bullet}
                  </motion.li>
                ))}
              </ol>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
