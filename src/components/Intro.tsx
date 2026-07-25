"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const LINES = [
  "I care about the whole lifecycle of a product,",
  "not just the part that renders on screen.",
  "  I write the frontend, wire up the backend,",
  "  containerise it, and ship it through a pipeline",
  "  I trust to keep it running in production.",
];

export default function Intro() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const lines = ref.current?.querySelectorAll(".intro-line");
      lines?.forEach((line) => {
        gsap.from(line, {
          opacity: 0,
          y: 40,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: line,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        });
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="about" className="py-28 md:py-40 px-6 md:px-16 border-t border-line">
      <div ref={ref} className="max-w-4xl">
        {LINES.map((line, i) => (
          <p
            key={i}
            className="intro-line font-display text-[7vw] sm:text-[42px] md:text-[46px] leading-[1.3]"
          >
            {line}
          </p>
        ))}
      </div>
    </section>
  );
}
