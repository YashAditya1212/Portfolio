"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import StarBurst from "./StarBurst";
import ContactFormSection from "./ContactFormSection";

const SOCIALS = [
  { label: "Email", href: "mailto:yashaditya1212@gmail.com" },
  { label: "Github", href: "https://github.com/YashAditya1212" },
  { label: "LinkedIn", href: "www.linkedin.com/in/yash-aditya-mishra" },
];

export default function Contact() {
  const [hovered, setHovered] = useState(false);
  const [formOpen, setFormOpen] = useState(false);

  return (
    <section id="contact" className="border-t border-line bg-panel/40">
      <div
        className="relative overflow-hidden border-b border-line cursor-pointer select-none"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onClick={() => setFormOpen(true)}
      >
        <motion.div
          className="flex whitespace-nowrap py-5"
          animate={{ x: hovered ? 0 : ["0%", "-50%"] }}
          transition={
            hovered
              ? { duration: 0.3 }
              : { repeat: Infinity, duration: 14, ease: "linear" }
          }
        >
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="flex items-center">
              {Array.from({ length: 4 }).map((_, j) => (
                <span
                  key={j}
                  className={`font-display text-[7vw] md:text-[46px] px-6 transition-all duration-300 ${
                    hovered ? "bg-cyanBright text-ink rounded-full py-2 px-8" : ""
                  }`}
                >
                  Let&rsquo;s Talk {j % 2 === 0 ? "→" : "✦"}
                </span>
              ))}
            </div>
          ))}
        </motion.div>
      </div>

      <div className="relative flex flex-col items-center text-center px-6 py-24 md:py-32 overflow-hidden">
        <video
          className="absolute inset-0 w-full h-full object-cover z-0"
          src="/assets/contact-bg.mp4"
          autoPlay
          loop
          muted
          playsInline
        />
        <div className="absolute inset-0 bg-ink/70 z-[1]" />

        <div className="relative z-10 flex flex-col items-center">
          <StarBurst size={72} color="var(--text)" speed={16} className="mb-6" />
          <h2 className="font-display text-3xl md:text-6xl leading-tight max-w-[16ch]">
            Any project in mind? Let&rsquo;s make it real.
          </h2>

          <div className="flex flex-col items-center gap-8 mt-14">
            <div className="flex gap-7 font-mono text-xs uppercase tracking-widest text-ivoryDim">
              {SOCIALS.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="hover:text-cyanBright">
                  {s.label}
                </a>
              ))}
            </div>

            <button
              onClick={() => setFormOpen(true)}
              className="inline-flex items-center gap-3 font-display text-lg md:text-2xl px-8 py-4 border border-lineStrong rounded-full hover:bg-cyanBright hover:text-ink hover:border-cyanBright transition-colors"
            >
              Let&rsquo;s Connect <span>↗</span>
            </button>

            <a
              href="mailto:yashaditya1212@gmail.com"
              className="font-mono text-xs uppercase tracking-widest text-ivoryDim hover:text-cyanBright transition-colors"
            >
              or email directly ↗
            </a>
          </div>
        </div>
      </div>

      <ContactFormSection open={formOpen} onOpenChange={setFormOpen} />

      <div className="relative z-10 w-full flex flex-col sm:flex-row justify-between gap-2 px-6 pb-10 pt-6 border-t border-line font-mono text-[11px] uppercase tracking-wider text-ivoryFaint">
        <span>Design by Yash Aditya Mishra </span>
        <span>Based in India</span>
        <span className="flex items-center gap-2 justify-center">
          <span className="w-1.5 h-1.5 rounded-full bg-cyanBright animate-pulse" />
          Available for work
        </span>
      </div>
    </section>
  );
}
