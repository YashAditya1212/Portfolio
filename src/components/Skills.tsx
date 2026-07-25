"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function CategoryIcon({ type }: { type: string }) {
  const common = { width: 22, height: 22, viewBox: "0 0 24 24", fill: "none", stroke: "#d9691a", strokeWidth: 1.6 };
  switch (type) {
    case "containers":
      return (
        <svg {...common}><rect x="3" y="7" width="18" height="12" rx="1.5" /><path d="M3 11h18M8 7V4h8v3" /></svg>
      );
    case "pipeline":
      return (
        <svg {...common}><circle cx="5" cy="12" r="2.5" /><circle cx="19" cy="12" r="2.5" /><circle cx="12" cy="5" r="2.5" /><path d="M7 12h10M12 7.5v2" /></svg>
      );
    case "shield":
      return (
        <svg {...common}><path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z" /><path d="M9 12l2 2 4-4" /></svg>
      );
    case "cloud":
      return (
        <svg {...common}><path d="M7 18h10a4 4 0 0 0 0-8 5.5 5.5 0 0 0-10.5-1.5A4 4 0 0 0 7 18z" /></svg>
      );
    case "branch":
      return (
        <svg {...common}><circle cx="6" cy="6" r="2" /><circle cx="6" cy="18" r="2" /><circle cx="18" cy="14" r="2" /><path d="M6 8v8M6 10c0 4 6 4 10 4" /></svg>
      );
    case "code":
      return (
        <svg {...common}><path d="M8 8l-4 4 4 4M16 8l4 4-4 4" /></svg>
      );
    case "web":
      return (
        <svg {...common}><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 8h18" /><circle cx="6" cy="6" r="0.6" fill="#d9691a" /></svg>
      );
    default:
      return null;
  }
}

const SKILLS = [
  { title: "Containerisation", icon: "containers", items: ["Docker", "Kubernetes"] },
  { title: "CI / CD & GitOps", icon: "pipeline", items: ["Jenkins", "GitHub Actions", "ArgoCD"] },
  { title: "Code Quality & Security", icon: "shield", items: ["SonarQube"] },
  { title: "Infrastructure as Code", icon: "cloud", items: ["AWS", "Terraform", "Linux", "Bash Scripting"] },
  { title: "Version Control", icon: "branch", items: ["Git", "GitHub"] },
  { title: "Programming", icon: "code", items: ["Python", "Java", "DSA"] },
  { title: "Web Development", icon: "web", items: ["HTML5", "CSS3", "JavaScript", "MERN"] },
];

export default function Skills() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = cardRefs.current.filter(Boolean) as HTMLDivElement[];
      gsap.set(cards, { yPercent: 100 });
      gsap.set(cards[0], { yPercent: 0 });

      const st = ScrollTrigger.create({
        trigger: wrapperRef.current,
        start: "top top",
        end: () => `+=${cards.length * window.innerHeight}`,
        pin: true,
        scrub: true,
        onUpdate: (self) => {
          const progress = self.progress * cards.length;
          cards.forEach((card, i) => {
            const segment = progress - i;
            let y = 100;
            if (segment < 0) y = 100;
            else if (segment > 1) y = -100;
            else y = 100 - segment * 200;
            gsap.set(card, { yPercent: y });
          });
        },
      });

      return () => st.kill();
    }, wrapperRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="skills"
      ref={wrapperRef}
      className="relative h-screen overflow-hidden border-t border-line"
    >
      {/* Ambient warm glow behind everything — the missing depth that made this feel flat */}
      <div
        className="absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(circle at 50% 45%, rgba(217,105,26,0.16), transparent 60%)",
        }}
      />

      {/* Background marquee — "SKILLS" repeating, scrolling left to right */}
      <div className="absolute inset-0 z-[1] flex items-center overflow-hidden pointer-events-none">
        <motion.div
          className="flex whitespace-nowrap"
          animate={{ x: ["-50%", "0%"] }}
          transition={{ repeat: Infinity, duration: 18, ease: "linear" }}
        >
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="flex items-center">
              {Array.from({ length: 6 }).map((_, j) => (
                <span
                  key={j}
                  className="font-sans font-bold uppercase text-[13vw] md:text-[9vw] px-10 text-ivoryFaint/20"
                >
                  Skills
                </span>
              ))}
            </div>
          ))}
        </motion.div>
      </div>

      {/* Pinned skill cards, cycling one at a time */}
      <div className="absolute inset-0 z-10 flex items-center justify-center px-6 md:px-16">
        {SKILLS.map((s, i) => (
          <div
            key={s.title}
            ref={(el) => {
              cardRefs.current[i] = el;
            }}
            className="absolute w-full max-w-xl bg-panel border border-lineStrong rounded-2xl p-8 md:p-10 shadow-[0_20px_60px_rgba(0,0,0,0.5)]"
            style={{ willChange: "transform" }}
          >
            <div className="absolute top-0 left-8 right-8 h-[2px] bg-gradient-to-r from-transparent via-cyanBright to-transparent opacity-70" />

            <div className="flex items-center gap-3 mb-1">
              <div className="w-11 h-11 rounded-full bg-ink border border-lineStrong flex items-center justify-center">
                <CategoryIcon type={s.icon} />
              </div>
              <span className="font-mono text-xs text-ivoryFaint">0{i + 1}</span>
            </div>

            <h3 className="font-display text-2xl md:text-3xl text-cyanBright mt-4 mb-6">
              {s.title}
            </h3>

            <div className="flex flex-wrap gap-2.5">
              {s.items.map((it) => (
                <span
                  key={it}
                  className="font-display text-lg md:text-xl border border-lineStrong rounded-full px-5 py-2 text-ivory bg-ink/40"
                >
                  {it}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
