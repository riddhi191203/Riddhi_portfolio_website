import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

// Types each phrase, pauses, deletes it and moves to the next.
export default function Typed({ words }: { words: string[] }) {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [length, setLength] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const word = words[index % words.length];

  useEffect(() => {
    if (reduced) return;
    const done = !deleting && length === word.length;
    const timer = setTimeout(() => {
      if (done) setDeleting(true);
      else if (deleting && length === 0) {
        setDeleting(false);
        setIndex(index + 1);
      } else setLength(length + (deleting ? -1 : 1));
    }, done ? 1800 : deleting ? 35 : 75);
    return () => clearTimeout(timer);
  }, [length, deleting, index, word, reduced]);

  return (
    <>
      <span className="sr-only">{words.join(", ")}.</span>
      <span aria-hidden="true" className="block min-h-[1.4em] text-accent">
        {reduced ? words[0] : word.slice(0, length)}
        <span className="caret ml-1" />
      </span>
    </>
  );
}
