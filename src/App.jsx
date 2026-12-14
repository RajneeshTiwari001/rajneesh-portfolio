import { useEffect } from "react";
import Lenis from "lenis";
import Preloader from "./components/Preloader";
import CustomCursor from "./components/CustomCursor";
import CommandPalette from "./components/CommandPalette";
import Hero from "./components/Hero";
import ArchSection from "./components/ArchSection";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Journey from "./components/Journey";
import Contact from "./components/Contact";
import ScrollProgress from "./components/ScrollProgress";
import AmbientEffects from "./components/AmbientEffects";
import DevTerminal from "./components/DevTerminal";
import FloatingDock from "./components/FloatingDock";

export default function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      smoothWheel: true,
    });

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <main className="bg-[#0a0a0a] text-white min-h-screen">
      <Preloader />
      <ScrollProgress />
      <AmbientEffects />
      <CustomCursor />
      <CommandPalette />
      <FloatingDock />

      <div id="home">
        <Hero />
      </div>
      <div id="about">
        <ArchSection />
      </div>
      <div id="projects">
        <Projects />
      </div>
      <div id="skills">
        <Skills />
      </div>
      <div id="journey">
        <Journey />
        <DevTerminal />
      </div>
      <div id="contact">
        <Contact />
      </div>
    </main>
  );
}
