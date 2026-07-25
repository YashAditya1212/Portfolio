"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

const LINKS = [
  { label: "Intro", href: "#top", id: "top" },
  { label: "About", href: "#about", id: "about" },
  { label: "Work", href: "#work", id: "work" },
  { label: "Skills", href: "#skills", id: "skills" },
  { label: "Contact", href: "#contact", id: "contact" },
];

export default function MenuOverlay({
  open,
  setOpen,
  activeSection,
}: {
  open: boolean;
  setOpen: (v: boolean) => void;
  activeSection: string;
}) {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[200] bg-ink flex flex-col items-center justify-center gap-10"
          initial={{ clipPath: "inset(0 0 100% 0)" }}
          animate={{ clipPath: "inset(0 0 0% 0)" }}
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
        >
          <button
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            className="absolute top-8 right-6 md:right-16 hover:text-cyanBright hover:rotate-90 transition-all duration-300"
          >
            <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
              <path d="M2 2L24 24M24 2L2 24" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </button>

          <nav className="flex flex-col items-center gap-1 md:gap-3">
            {LINKS.map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                initial={{ y: 60, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.15 + i * 0.07, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="relative font-display text-[13vw] sm:text-[64px] md:text-[80px] leading-none px-4"
              >
                <span className={link.id === activeSection ? "line-through decoration-2" : ""}>
                  {link.label}
                </span>
                <motion.span
                  className="absolute left-4 right-4 bottom-1 h-[2px] bg-cyanBright origin-left"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: hovered === i ? 1 : 0 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                />
              </motion.a>
            ))}
          </nav>

          <div className="flex gap-7 font-mono text-xs uppercase tracking-widest text-ivoryDim">
            <a
              href="https://github.com/YashAditya1212"
              target="_blank"
              rel="noreferrer"
              className="hover:text-cyanBright"
            >
              Github
            </a>
            <a href="#contact" onClick={() => setOpen(false)} className="hover:text-cyanBright">
              Email
            </a>
            <a href="#contact" onClick={() => setOpen(false)} className="hover:text-cyanBright">
              LinkedIn
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
