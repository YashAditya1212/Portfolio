"use client";

import { motion } from "framer-motion";

function BadgeIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <circle cx="20" cy="15" r="9" stroke="currentColor" strokeWidth="1.5" />
      <path d="M14 22L11 34L20 29L29 34L26 22" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M16 15L19 18L25 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Achievements() {
  return (
    <section id="achievements" className="border-t border-line py-24 md:py-32 px-6 md:px-16">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-4xl mx-auto"
      >
        <span className="font-mono text-xs uppercase tracking-widest text-ivoryFaint">
          Certifications
        </span>
        <h2 className="font-display text-3xl md:text-5xl mt-3 mb-10">
          Achievements &amp; Badges
        </h2>

        <a
          href="https://www.credly.com/users/yash-aditya-mishra"
          target="_blank"
          rel="noreferrer"
          className="group flex items-center justify-between gap-6 bg-panel border border-line hover:border-cyanBright rounded-2xl px-8 py-8 md:py-10 transition-colors"
        >
          <div className="flex items-center gap-6">
            <div className="text-cyanBright">
              <BadgeIcon />
            </div>
            <div>
              <h3 className="font-display text-2xl md:text-3xl">
                View my badges on Credly
              </h3>
              <p className="text-sm text-ivoryDim mt-1">
                Verified certifications and completed credentials, kept up to date on my
                Credly profile.
              </p>
            </div>
          </div>
          <span className="font-mono text-sm text-ivoryDim group-hover:text-cyanBright group-hover:translate-x-1 transition-all shrink-0">
            ↗
          </span>
        </a>
        <br></br>
         <a
          href="https://leetcode.com/u/yash_aditya/"
          target="_blank"
          rel="noreferrer"
          className="group flex items-center justify-between gap-6 bg-panel border border-line hover:border-cyanBright rounded-2xl px-8 py-8 md:py-10 transition-colors"
        >
          <div className="flex items-center gap-6">
            <div className="text-cyanBright">
              <BadgeIcon />
            </div>
            <div>
              <h3 className="font-display text-2xl md:text-3xl">
                View my Leetcode profile
              </h3>
              
            </div>
          </div>
          <span className="font-mono text-sm text-ivoryDim group-hover:text-cyanBright group-hover:translate-x-1 transition-all shrink-0">
            ↗
          </span>
        </a>
        <br></br>
        <a
          href="https://www.linkedin.com/in/yash-aditya-mishra/"
          target="_blank"
          rel="noreferrer"
          className="group flex items-center justify-between gap-6 bg-panel border border-line hover:border-cyanBright rounded-2xl px-8 py-8 md:py-10 transition-colors"
        >
          <div className="flex items-center gap-6">
            <div className="text-cyanBright">
              <BadgeIcon />
            </div>
            <div>
              <h3 className="font-display text-2xl md:text-3xl">
                View on linkedin
              </h3>
              
            </div>
          </div>
          <span className="font-mono text-sm text-ivoryDim group-hover:text-cyanBright group-hover:translate-x-1 transition-all shrink-0">
            ↗
          </span>
        </a>
      </motion.div>
    </section>
  );
}
