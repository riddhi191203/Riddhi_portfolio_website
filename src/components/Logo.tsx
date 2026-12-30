import { motion } from "motion/react";

// The same mark as public/logo.svg; here the two strokes draw themselves in.
export default function Logo({ size = 36, className = "" }: { size?: number; className?: string }) {
  // Opacity hides the dot a round line cap would leave before the stroke starts.
  const draw = { initial: { pathLength: 0, opacity: 0 }, whileInView: { pathLength: 1, opacity: 1 }, viewport: { once: true } };

  return (
    <motion.svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true" className={`shrink-0 rounded-[29%] shadow-lg shadow-indigo-500/30 ${className}`} whileHover={{ rotate: -6, scale: 1.08 }}>
      <rect width="48" height="48" rx="14" fill="url(#rj-bg)" />
      <defs>
        <linearGradient id="rj-bg" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
          <stop stopColor="#67e8f9" />
          <stop offset=".55" stopColor="#818cf8" />
          <stop offset="1" stopColor="#e879f9" />
        </linearGradient>
      </defs>
      <g stroke="#060a1c" strokeWidth="4.4" strokeLinecap="round" strokeLinejoin="round">
        <motion.path d="M12 36V12h9.5a7 7 0 0 1 0 14H12" {...draw} transition={{ duration: 0.9, ease: "easeInOut", opacity: { duration: 0.01, delay: 0 } }} />
        <motion.path d="m20.5 26 6.7 8.3c2.9 3.6 8.8 1.6 8.8-3V12" {...draw} transition={{ duration: 0.8, delay: 0.6, ease: "easeInOut", opacity: { duration: 0.01, delay: 0.6 } }} />
      </g>
    </motion.svg>
  );
}
