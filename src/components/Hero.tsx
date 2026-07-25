"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import StarBurst from "./StarBurst";

export default function Hero() {
  return (
    <section id="top" className="relative min-h-screen flex flex-col justify-center px-6 md:px-16 pt-36 pb-16">
      <div className="overflow-hidden">
        <motion.h1
          initial={{ y: "100%" }}
          animate={{ y: "0%" }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
          className="font-display font-normal leading-[0.94] text-[15vw] md:text-[9vw]"
        >
          Yash
        </motion.h1>
      </div>
      <div className="overflow-hidden">
        <motion.h1
          initial={{ y: "100%" }}
          animate={{ y: "0%" }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.42 }}
          className="font-display font-normal leading-[0.94] text-[15vw] md:text-[9vw]"
        >
          Aditya Mishra<span className="text-cyanBright italic">.</span>
        </motion.h1>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.05, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="flex items-center gap-5 mt-6 md:mt-8 font-mono text-xs md:text-sm uppercase tracking-widest text-cyanBright"
      >
        <span>Full Stack Developer</span>
        <span className="w-7 h-px bg-lineStrong" />
        <span>DevOps Engineer</span>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-[1fr_1.1fr_1.4fr] items-end gap-6 md:gap-10 mt-10 md:mt-16">
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.25, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center justify-center order-2 md:order-1"
        >
          <StarBurst size={140} color="var(--text)" speed={20} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40, clipPath: "inset(100% 0 0 0)" }}
          animate={{ opacity: 1, y: 0, clipPath: "inset(0% 0 0 0)" }}
          transition={{ delay: 1.15, duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-2xl overflow-hidden bg-panel border border-line aspect-[4/5] order-1 md:order-2"
        >
          <Image
            src="/assets/photo.png"
            alt="Portrait of Yash Aditya Mishra"
            width={900}
            height={1125}
            className="w-full h-full object-cover object-top grayscale-[25%] contrast-105"
            priority
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.35, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="order-3"
        >
          <p className="text-[15px] md:text-[17px] leading-relaxed text-ivoryDim max-w-[40ch]">
            I build systems end-to-end — from the interface someone clicks, through
            the code that ships it, to the infrastructure that keeps it running.
          </p>
          <a
            href="#work"
            className="inline-flex items-center gap-2.5 mt-6 px-6 py-3.5 border border-lineStrong rounded-full font-mono text-xs uppercase tracking-widest hover:border-cyanBright hover:bg-cyan hover:text-ink transition-colors"
          >
            View Work
          </a>
        </motion.div>
      </div>
    </section>
  );
}
