import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Bot, Send, X } from "lucide-react";
import { answer, type Answer } from "../data/chatAnswers";

type Message = Answer & { from: "bot" | "you" };

const questions = ["What does Riddhi do at Vayon?", "Show me the projects", "Does Riddhi know Docker?", "Is Riddhi open to work?", "Show the résumé", "How do I contact Riddhi?"];

// Reveals a reply a few characters at a time.
function Typewriter({ text, onStep }: { text: string; onStep: () => void }) {
  const [length, setLength] = useState(0);

  useEffect(() => {
    if (length >= text.length) return;
    const timer = setTimeout(() => {
      setLength(length + 4);
      onStep();
    }, 16);
    return () => clearTimeout(timer);
  }, [length, text, onStep]);

  return <>{text.slice(0, length)}</>;
}

export default function Chatbot({ onOpenResume }: { onOpenResume: () => void }) {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");
  const [typing, setTyping] = useState(false);
  const [messages, setMessages] = useState<Message[]>([{ from: "bot", text: "Hi, I'm Riddhi's portfolio bot. What would you like to know?" }]);
  const log = useRef(null);
  const timer = useRef(0);

  const scroll = useRef(() => {
    const node = log.current as unknown as HTMLElement | null;
    if (node) node.scrollTop = node.scrollHeight;
  }).current;

  useEffect(() => scroll(), [messages, typing, open, scroll]);

  useEffect(() => {
    const show = () => setOpen(true);
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("open-chat", show);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("open-chat", show);
      window.removeEventListener("keydown", onKey);
      clearTimeout(timer.current);
    };
  }, []);

  const ask = (question: string) => {
    if (!question.trim() || typing) return;
    setValue("");
    setMessages((list: Message[]) => [...list, { from: "you", text: question.trim() }]);
    setTyping(true);
    timer.current = window.setTimeout(() => {
      const reply = answer(question);
      setTyping(false);
      setMessages((list: Message[]) => [...list, { from: "bot", ...reply }]);
      if (reply.action === "resume") onOpenResume();
    }, 600);
  };

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div role="dialog" aria-label="Chat about Riddhi" initial={{ opacity: 0, y: 30, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 30, scale: 0.9 }} transition={{ type: "spring", stiffness: 300, damping: 26 }} style={{ originX: 1, originY: 1 }} className="fixed bottom-24 right-4 z-40 flex h-[min(34rem,calc(100dvh-8rem))] w-[min(24rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-3xl border border-line bg-card shadow-2xl shadow-indigo-950/80 sm:right-6">
            <header className="flex items-center gap-3 border-b border-line bg-gradient-to-r from-cyan-500/15 via-indigo-500/15 to-fuchsia-500/15 px-4 py-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-cyan-300 to-fuchsia-400 text-ink"><Bot className="h-5 w-5" /></span>
              <div className="flex-1">
                <p className="text-sm font-semibold">Ask about Riddhi</p>
                <p className="flex items-center gap-1.5 text-[11px] text-muted"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />Answers from the résumé</p>
              </div>
              <button onClick={() => setOpen(false)} aria-label="Close chat" className="cursor-pointer rounded-full p-1.5 text-muted hover:text-ivory"><X className="h-4 w-4" /></button>
            </header>

            <div ref={log} role="log" className="flex-1 space-y-3 overflow-y-auto p-4">
              {messages.map((message, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className={message.from === "you" ? "flex justify-end" : ""}>
                  <div className={`max-w-[88%] whitespace-pre-line break-words rounded-2xl px-3.5 py-2.5 text-sm leading-6 ${message.from === "you" ? "rounded-br-sm bg-accent text-ink" : "rounded-bl-sm bg-ink text-ivory/90"}`}>
                    {message.from === "bot" && i > 0 ? <Typewriter text={message.text} onStep={scroll} /> : message.text}
                    {message.links && (
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {message.links.map(([label, url]) => (
                          <a key={label} href={url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 rounded-full border border-accent/40 px-2.5 py-1 text-xs text-accent hover:bg-accent/10">{label}<ArrowUpRight className="h-3 w-3" /></a>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
              {typing && (
                <div className="flex w-16 justify-center gap-1 rounded-2xl rounded-bl-sm bg-ink py-3.5" aria-label="Typing">
                  {[0, 1, 2].map((dot) => (
                    <motion.span key={dot} className="h-1.5 w-1.5 rounded-full bg-accent" animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.7, delay: dot * 0.12 }} />
                  ))}
                </div>
              )}
            </div>

            <div className="flex gap-2 overflow-x-auto border-t border-line px-3 py-2.5">
              {questions.map((question) => (
                <button key={question} onClick={() => ask(question)} className="shrink-0 cursor-pointer rounded-full border border-line px-3 py-1.5 text-xs text-muted transition-colors hover:border-accent hover:text-ivory">{question}</button>
              ))}
            </div>

            <form onSubmit={(e) => { e.preventDefault(); ask(value); }} className="flex items-center gap-2 border-t border-line p-3">
              <input autoFocus value={value} onChange={(e) => setValue(e.target.value)} aria-label="Your question" placeholder="Ask a question..." className="min-w-0 flex-1 rounded-full border border-line bg-ink px-4 py-2.5 text-sm outline-none focus:border-accent" />
              <button type="submit" aria-label="Send" className="cursor-pointer rounded-full bg-accent p-2.5 text-ink transition-transform hover:scale-110"><Send className="h-4 w-4" /></button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button onClick={() => setOpen(!open)} aria-label={open ? "Close chat" : "Open chat"} aria-expanded={open} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1, type: "spring", stiffness: 260, damping: 18 }} whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.94 }} className="group fixed bottom-5 right-4 z-40 flex h-14 w-14 cursor-pointer items-center justify-center rounded-full sm:right-6">
        <span aria-hidden="true" className="chat-ring absolute inset-0 rounded-full" />
        <span className="absolute inset-[3px] flex items-center justify-center rounded-full bg-card text-accent">
          {open ? <X className="h-5 w-5" /> : <Bot className="h-6 w-6" />}
        </span>
        {!open && <span className="pointer-events-none absolute right-16 hidden whitespace-nowrap rounded-full border border-line bg-card px-3 py-1.5 text-xs text-ivory sm:block">Ask me anything</span>}
      </motion.button>
    </>
  );
}
