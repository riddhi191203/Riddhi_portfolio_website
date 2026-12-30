import { useEffect, useRef } from "react";

// A faint light that follows the mouse. Touch screens have no pointer to follow.
export default function CursorGlow() {
  const ref = useRef(null);

  useEffect(() => {
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const node = ref.current as unknown as HTMLElement;
      node.style.opacity = "1";
      node.style.transform = `translate(${event.clientX - 250}px, ${event.clientY - 250}px)`;
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  return <div ref={ref} aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-30 h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle,rgba(129,140,248,0.10),transparent_65%)] opacity-0 transition-[opacity,transform] duration-300 ease-out motion-reduce:hidden" />;
}
