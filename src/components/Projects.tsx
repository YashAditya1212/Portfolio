"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { projects } from "@/data/projects";

export default function Projects() {
  return (
    <section id="work" className="py-24 md:py-32 border-t border-line">
      <div className="container mx-auto px-6 md:px-16">
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className="font-display font-normal text-[13vw] md:text-[7vw] leading-[0.95]">
            Selected
          </h2>
          <h2 className="font-display font-normal italic text-cyanBright text-[13vw] md:text-[7vw] leading-[0.95]">
            Projects.
          </h2>
        </motion.div>

        <div className="flex flex-col items-center gap-10 md:gap-14">
          {projects.map((p, i) => {
            const tilt = i % 2 === 0 ? -1.5 : 1.5;
            return (
              <motion.a
                key={p.title}
                href={p.link ?? undefined}
                target={p.link ? "_blank" : undefined}
                rel={p.link ? "noreferrer" : undefined}
                onClick={(e) => {
                  if (!p.link) e.preventDefault();
                }}
                initial={{ opacity: 0, y: 40, rotate: tilt }}
                whileInView={{ opacity: 1, y: 0, rotate: tilt }}
                whileHover={{ rotate: 0, scale: 1.03, y: -6 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className={`relative w-full max-w-sm rounded-[1.75rem] border overflow-hidden bg-panel shadow-[0_20px_50px_rgba(0,0,0,0.45)] cursor-pointer ${
                  p.current ? "border-cyanBright" : "border-line"
                }`}
              >
                {p.current && (
                  <div className="absolute top-4 right-4 z-10 flex items-center gap-2 bg-cyanBright text-ink font-mono text-[10px] uppercase tracking-widest px-3 py-1.5 rounded-full">
                    <span className="w-1.5 h-1.5 rounded-full bg-ink animate-pulse" />
                    Currently building
                  </div>
                )}

                <div className="relative aspect-[4/3] w-full">
                  <Image src={p.image} alt={p.title} fill className="object-cover" />
                </div>

                <div className="p-6">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-display text-2xl">{p.title}</h3>
                    <span className="font-mono text-[11px] text-ivoryFaint">0{i + 1}</span>
                  </div>

                  <p className="text-sm text-ivoryDim leading-snug mb-4">{p.description}</p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {p.tags.map((t) => (
                      <span
                        key={t}
                        className="font-mono text-[10px] uppercase tracking-wider border border-line rounded-full px-2.5 py-1 text-ivoryDim"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <span className="font-mono text-xs text-cyanBright">
                    {p.link ? "View repo ↗" : "Private build —"}
                  </span>
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
