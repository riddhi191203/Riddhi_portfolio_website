import { motion } from "motion/react";

export default function SectionHeading({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div>
        <p className="eyebrow">{"// "}{eyebrow}</p>
        <motion.h2 className="title mt-3" aria-label={title} initial="hidden" whileInView="shown" viewport={{ once: true }} transition={{ staggerChildren: 0.09 }}>
          {title.split(" ").map((word, i) => (
            <span key={word + i} aria-hidden="true" className="mr-[0.25em] inline-block overflow-hidden pb-1 align-bottom">
              <motion.span className="inline-block" variants={{ hidden: { y: "110%" }, shown: { y: 0 } }} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}>{word}</motion.span>
            </span>
          ))}
        </motion.h2>
      </div>
      {text && <p className="max-w-md text-sm leading-7 text-muted">{text}</p>}
    </div>
  );
}
