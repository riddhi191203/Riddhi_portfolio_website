import type { ReactNode } from "react";
import { motion } from "motion/react";

export default function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string; key?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ delay, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}
