"use client";

import { motion } from "framer-motion";
import ThemeToggle from "./ThemeToggle";

export default function Nav({
  menuOpen,
  setMenuOpen,
}: {
  menuOpen: boolean;
  setMenuOpen: (v: boolean) => void;
}) {
  return (
    <header className="fixed top-0 left-0 right-0 z-[100] flex items-center justify-between px-6 md:px-16 py-6">
      <a href="#top" className="font-display text-xl tracking-wide">
        YM<span className="text-cyanBright italic">.</span>
      </a>

      <div className="flex items-center gap-3">
        <ThemeToggle />
        <div className="hidden sm:flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-ivoryDim border border-line rounded-full px-3.5 py-2">
          <span className="w-1.5 h-1.5 rounded-full bg-cyanBright shadow-[0_0_8px_var(--accentBright)]" />
          Open to work
        </div>
      </div>

      <motion.button
        onClick={() => setMenuOpen(!menuOpen)}
        whileTap={{ scale: 0.92 }}
        className="font-mono text-xs uppercase tracking-widest border border-lineStrong rounded-full px-5 py-2.5 hover:border-cyanBright hover:bg-cyan/20 transition-colors"
      >
        {menuOpen ? "Close" : "Menu"}
      </motion.button>
    </header>
  );
}
