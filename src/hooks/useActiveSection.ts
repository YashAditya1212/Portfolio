"use client";

import { useEffect, useState } from "react";

const SECTION_IDS = ["top", "about", "work", "skills", "contact"];

export function useActiveSection() {
  const [active, setActive] = useState<string>("top");

  useEffect(() => {
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        // Pick the entry closest to the top of the viewport among those
        // currently intersecting, so the "active" section always matches
        // whatever the user is actually looking at.
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible.length > 0) {
          setActive(visible[0].target.id);
        }
      },
      {
        // Treat a section as "active" once its top has scrolled past ~35%
        // of the viewport, and until its bottom passes the same line.
        rootMargin: "-35% 0px -55% 0px",
        threshold: 0,
      }
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return active;
}
