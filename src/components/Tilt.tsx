import type { PointerEvent, ReactNode } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

export default function Tilt({ children }: { children: ReactNode }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(x, { stiffness: 150, damping: 18 });
  const rotateY = useSpring(y, { stiffness: 150, damping: 18 });

  return (
    <motion.div
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      onPointerMove={(event: PointerEvent) => {
        if (event.pointerType !== "mouse") return;
        const box = (event.currentTarget as HTMLElement).getBoundingClientRect();
        x.set(((event.clientY - box.top) / box.height - 0.5) * -10);
        y.set(((event.clientX - box.left) / box.width - 0.5) * 10);
      }}
      onPointerLeave={() => { x.set(0); y.set(0); }}
    >
      {children}
    </motion.div>
  );
}
