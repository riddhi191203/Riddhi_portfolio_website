import type { ReactNode } from "react";

export default function Spotlight({ id, className, children }: { id?: string; className: string; children: ReactNode }) {
  return (
    <article
      id={id}
      className={`spotlight relative ${className}`}
      onPointerMove={(event) => {
        const box = event.currentTarget.getBoundingClientRect();
        event.currentTarget.style.setProperty("--x", `${event.clientX - box.left}px`);
        event.currentTarget.style.setProperty("--y", `${event.clientY - box.top}px`);
      }}
    >
      {children}
    </article>
  );
}
