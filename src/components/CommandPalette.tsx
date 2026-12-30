import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { resumeData } from "../data/resumeData";

type Action = { label: string; hint: string; run: () => void };

export default function CommandPalette({ open, setOpen, onOpenResume }: { open: boolean; setOpen: (open: boolean) => void; onOpenResume: () => void }) {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const [notice, setNotice] = useState("");
  const { basics, projects } = resumeData;

  const go = (id: string) => () => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  const visit = (url: string) => () => window.open(url, "_blank", "noopener");

  const actions: Action[] = [
    { label: "Go to work", hint: "section", run: go("projects") },
    { label: "Go to experience", hint: "section", run: go("experience") },
    { label: "Go to skills", hint: "section", run: go("skills") },
    { label: "Chat about Riddhi", hint: "action", run: () => window.dispatchEvent(new Event("open-chat")) },
    { label: "Go to contact", hint: "section", run: go("contact") },
    { label: "View résumé", hint: "action", run: onOpenResume },
    {
      label: "Copy email address",
      hint: "action",
      run: () => {
        navigator.clipboard.writeText(basics.email).then(() => {
          setNotice("Email copied");
          setTimeout(() => setNotice(""), 2000);
        });
      },
    },
    { label: "Open GitHub", hint: "link", run: visit(`https://${basics.links.github}`) },
    { label: "Open LinkedIn", hint: "link", run: visit(`https://${basics.links.linkedin}`) },
    ...projects.map((p) => ({ label: `Visit ${p.title}`, hint: "live", run: visit(p.demo) })),
  ];

  const matches = actions.filter((action) => action.label.toLowerCase().includes(query.toLowerCase()));

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen(!open);
      } else if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, setOpen]);

  useEffect(() => {
    setQuery("");
    setSelected(0);
  }, [open]);

  const choose = (action?: Action) => {
    if (!action) return;
    setOpen(false);
    action.run();
  };

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)} className="fixed inset-0 z-50 flex items-start justify-center bg-ink/70 px-4 pt-[15vh] backdrop-blur-sm">
            <motion.div role="dialog" aria-label="Quick menu" initial={{ scale: 0.96, y: -8 }} animate={{ scale: 1, y: 0 }} onClick={(e) => e.stopPropagation()} className="w-full max-w-lg overflow-hidden rounded-2xl border border-line bg-card shadow-2xl">
              <input
                autoFocus
                value={query}
                onChange={(e) => { setQuery(e.target.value); setSelected(0); }}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown") { e.preventDefault(); setSelected(Math.min(selected + 1, matches.length - 1)); }
                  if (e.key === "ArrowUp") { e.preventDefault(); setSelected(Math.max(selected - 1, 0)); }
                  if (e.key === "Enter") choose(matches[selected]);
                }}
                placeholder="Where do you want to go?"
                aria-label="Search actions"
                className="w-full border-b border-line bg-transparent px-5 py-4 text-sm outline-none"
              />
              <ul className="max-h-80 overflow-y-auto p-2">
                {matches.map((action, i) => (
                  <li key={action.label}>
                    <button onMouseEnter={() => setSelected(i)} onClick={() => choose(action)} className={`flex w-full cursor-pointer items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm ${i === selected ? "bg-accent/15 text-ivory" : "text-muted"}`}>
                      {action.label}
                      <span className="font-mono text-[10px] uppercase">{action.hint}</span>
                    </button>
                  </li>
                ))}
                {!matches.length && <li className="px-3 py-4 text-sm text-muted">Nothing matches.</li>}
              </ul>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <p role="status" className={`fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-ink transition-opacity ${notice ? "opacity-100" : "pointer-events-none opacity-0"}`}>{notice}</p>
    </>
  );
}
