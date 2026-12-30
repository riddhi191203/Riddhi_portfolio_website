import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Logo from "./Logo";

// Shown once per tab. A click skips it, and it is left out for reduced motion.
export default function Loader() {
  const reduced = useReducedMotion();
  const [show, setShow] = useState(() => !sessionStorage.getItem("loaded"));

  useEffect(() => {
    if (!show) return;
    const timer = setTimeout(() => {
      sessionStorage.setItem("loaded", "1");
      setShow(false);
    }, 1600);
    return () => clearTimeout(timer);
  }, [show]);

  return (
    <AnimatePresence>
      {show && !reduced && (
        <motion.div aria-hidden="true" onClick={() => setShow(false)} exit={{ opacity: 0 }} transition={{ duration: 0.45 }} className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-ink">
          <motion.div className="relative" initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 1.6 }} transition={{ type: "spring", stiffness: 180, damping: 16 }}>
            <span className="chat-ring absolute -inset-2 rounded-[34px] opacity-60 blur-md" />
            <Logo size={104} className="relative" />
          </motion.div>
          <motion.p className="mt-7 font-mono text-xs uppercase tracking-[0.35em] text-muted" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
            Riddhi Jain
          </motion.p>
          <div className="mt-4 h-0.5 w-40 overflow-hidden rounded-full bg-line">
            <motion.div className="h-full origin-left bg-gradient-to-r from-cyan-300 via-indigo-400 to-fuchsia-400" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.5, ease: "easeInOut" }} />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
