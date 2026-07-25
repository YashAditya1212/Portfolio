"use client";

import { useState } from "react";
import SmoothScroll from "@/components/SmoothScroll";
import Preloader from "@/components/Preloader";
import Nav from "@/components/Nav";
import MenuOverlay from "@/components/MenuOverlay";
import Hero from "@/components/Hero";
import Intro from "@/components/Intro";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Achievements from "@/components/Achievements";
import GithubActivity from "@/components/GithubActivity";
import Contact from "@/components/Contact";
import { useActiveSection } from "@/hooks/useActiveSection";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const activeSection = useActiveSection();

  return (
    <SmoothScroll>
      <Preloader onDone={() => setLoaded(true)} />
      <Nav menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <MenuOverlay open={menuOpen} setOpen={setMenuOpen} activeSection={activeSection} />
      <main style={{ opacity: loaded ? 1 : 0 }}>
        <Hero />
        <Intro />
        <Projects />
        <Skills />
        <Achievements />
        <GithubActivity />
        <Contact />
      </main>
    </SmoothScroll>
  );
}
