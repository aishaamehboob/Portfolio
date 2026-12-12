import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import "./RotatingText.css";

export default function RotatingText({ words }) {
  const [index, setIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion || words.length < 2) return undefined;
    const timer = window.setInterval(() => setIndex((current) => (current + 1) % words.length), 2800);
    return () => window.clearInterval(timer);
  }, [reduceMotion, words]);

  return (
    <span className="rotating-text" aria-live="polite">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          className="rotating-text-word"
          key={words[index]}
          initial={reduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? undefined : { opacity: 0, y: -10 }}
          transition={{ duration: reduceMotion ? 0 : 0.3, ease: "easeOut" }}
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
