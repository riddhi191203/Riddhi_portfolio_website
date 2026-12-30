import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { FileText, Menu, X } from "lucide-react";
import Logo from "./Logo";

const links = [
  ["Work", "#projects"],
  ["Experience", "#experience"],
  ["Skills", "#skills"],
  ["Education", "#education"],
  ["Contact", "#contact"],
];

export default function Header({ onOpenResume, onOpenMenu }: { onOpenResume: () => void; onOpenMenu: () => void }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  // Highlight the section that is crossing the upper third of the screen.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActive(`#${entry.target.id}`)),
      { rootMargin: "-30% 0px -65% 0px" },
    );
    document.querySelectorAll("section[id], footer[id]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ink/85 backdrop-blur">
      <div className="shell flex h-16 items-center justify-between gap-4">
        <a href="#top" className="flex items-center gap-3" aria-label="Riddhi Jain, back to top">
          <Logo size={36} />
          <span className="whitespace-nowrap font-display text-xl max-[359px]:hidden">Riddhi Jain</span>
        </a>

        <nav className="hidden gap-5 text-sm text-muted md:flex lg:gap-8">
          {links.map(([name, href]) => (
            <a key={href} href={href} className={`relative py-1 transition-colors hover:text-ivory ${active === href ? "text-ivory" : ""}`}>
              {name}
              {active === href && <motion.span layoutId="nav-line" className="absolute inset-x-0 -bottom-1 h-0.5 rounded bg-accent" />}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button onClick={onOpenMenu} className="hidden cursor-pointer rounded-full border border-line px-3 py-2 font-mono text-xs text-muted transition-colors hover:border-accent hover:text-ivory sm:max-md:block lg:block" aria-label="Open quick menu">
            Ctrl K
          </button>
          <button onClick={onOpenResume} className="btn btn-accent !py-2">
            <FileText className="h-4 w-4" />
            Résumé
          </button>
          <button onClick={() => setOpen(!open)} className="rounded-full border border-line p-2 md:hidden" aria-label="Toggle menu" aria-expanded={open}>
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <motion.div aria-hidden="true" style={{ scaleX: progress }} className="h-0.5 origin-left bg-gradient-to-r from-cyan-300 via-indigo-400 to-fuchsia-400" />

      {open && (
        <nav className="shell grid gap-1 border-t border-line py-3 md:hidden">
          {links.map(([name, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)} className="py-2 text-muted">{name}</a>
          ))}
        </nav>
      )}
    </header>
  );
}
