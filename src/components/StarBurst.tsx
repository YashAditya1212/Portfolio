"use client";

import { motion } from "framer-motion";

/**
 * A rotating spiky sunburst — a common, generic decorative motif
 * (radiating lines from a center point) rendered with our own SVG
 * geometry. Continuous slow rotation, no easing pause.
 */
export default function StarBurst({
  size = 96,
  color = "currentColor",
  speed = 18,
  className = "",
}: {
  size?: number;
  color?: string;
  speed?: number;
  className?: string;
}) {
  const spikes = 16;
  const points: string[] = [];

  for (let i = 0; i < spikes; i++) {
    const angle = (i / spikes) * Math.PI * 2;
    const long = i % 2 === 0;
    const outer = long ? 48 : 30;
    const inner = 3;
    const a1 = angle + 0.055;
    const a2 = angle - 0.055;
    points.push(
      `${50 + Math.cos(angle) * inner},${50 + Math.sin(angle) * inner} ` +
        `${50 + Math.cos(a1) * outer},${50 + Math.sin(a1) * outer} ` +
        `${50 + Math.cos(a2) * outer},${50 + Math.sin(a2) * outer}`
    );
  }

  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={className}
      animate={{ rotate: 360 }}
      transition={{ repeat: Infinity, ease: "linear", duration: speed }}
      aria-hidden="true"
    >
      {points.map((pts, i) => (
        <polygon key={i} points={pts} fill={color} />
      ))}
    </motion.svg>
  );
}
