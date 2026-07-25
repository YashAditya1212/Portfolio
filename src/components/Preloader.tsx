"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import StarBurst from "./StarBurst";

const NAME = "Yash Aditya Mishra";
const ANCHOR_INDEX = 0; // "Y" — the letter left standing after the rest fade away

type Stage = 0 | 1 | 2 | 3 | 4;

export default function Preloader({ onDone }: { onDone?: () => void }) {
  const [stage, setStage] = useState<Stage>(0);
  const [mounted, setMounted] = useState(true);

  // Store the latest onDone in a ref so the timer effect below never needs
  // it as a dependency — this is what makes the sequence run exactly once
  // per real page load, completely immune to the parent re-rendering for
  // unrelated reasons (like scroll-driven state elsewhere on the page).
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;

  useEffect(() => {
    const timers = [
      setTimeout(() => setStage(1), 150), // starburst + name appear
      setTimeout(() => setStage(2), 1350), // collapse to the anchor letter
      setTimeout(() => setStage(3), 2250), // anchor letter fades too
      setTimeout(() => setStage(4), 2750), // overlay lifts away
      setTimeout(() => {
        setMounted(false);
        onDoneRef.current?.();
      }, 3500),
    ];
    return () => timers.forEach(clearTimeout);
  }, []); // empty deps — this must run exactly once, ever, per mount

  if (!mounted) return null;

  return (
    <motion.div
      className="fixed inset-0 z-[999] bg-ink flex flex-col items-center justify-center gap-8"
      animate={stage === 4 ? { clipPath: "inset(0 0 100% 0)" } : { clipPath: "inset(0 0 0% 0)" }}
      transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
    >
      <motion.div
        animate={{ opacity: stage >= 1 && stage < 3 ? 1 : stage >= 3 ? 0 : 0 }}
        transition={{ duration: 0.5, ease: "easeInOut" }}
      >
        <StarBurst size={48} color="var(--text)" speed={10} />
      </motion.div>

      <div className="flex" aria-hidden={stage >= 3}>
        {NAME.split("").map((char, i) => {
          const isAnchor = i === ANCHOR_INDEX;
          return (
            <motion.span
              key={i}
              className={`font-display ${
                isAnchor ? "text-cyanBright italic" : ""
              } text-[6vw] md:text-[46px]`}
              style={{ display: "inline-block" }}
              initial={{ opacity: 0, y: 16 }}
              animate={
                stage === 0
                  ? { opacity: 0, y: 16 }
                  : stage === 1
                  ? { opacity: 1, y: 0, scale: 1 }
                  : stage >= 2 && !isAnchor
                  ? { opacity: 0, scale: 0.4 }
                  : stage === 2
                  ? { opacity: 1, scale: 1.3 }
                  : { opacity: 0, scale: 0.6 } // stage >= 3, anchor fading too
              }
              transition={{
                duration: stage === 1 ? 0.5 : 0.55,
                delay: stage === 1 ? i * 0.025 : isAnchor ? 0 : i * 0.012,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              {char === " " ? "\u00A0" : char}
            </motion.span>
          );
        })}
      </div>
    </motion.div>
  );
}
