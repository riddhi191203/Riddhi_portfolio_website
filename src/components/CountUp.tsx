import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";

// Counts up to a value written like "330+", "1,400+" or "9.77".
export default function CountUp({ value }: { value: string }) {
  const ref = useRef(null);
  const visible = useInView(ref, { once: true });
  const reduced = useReducedMotion();

  useEffect(() => {
    const node = ref.current as unknown as HTMLElement;
    const target = Number(value.replace(/[^\d.]/g, ""));
    const decimals = value.split(".")[1]?.replace(/\D/g, "").length ?? 0;
    if (!visible || reduced) return;

    const controls = animate(0, target, {
      duration: 1.6,
      ease: "easeOut",
      onUpdate: (n) => {
        node.textContent = n.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) + (value.endsWith("+") ? "+" : "");
      },
    });
    return () => controls.stop();
  }, [visible, reduced, value]);

  return <span ref={ref}>{value}</span>;
}
