import { useState, useEffect } from "react";
import {
  Home,
  Cpu,
  Compass,
  FolderGit2,
  Mail,
  Volume2,
  VolumeX,
} from "lucide-react";
import { setSoundEnabled, playClickSound } from "../utils/soundEngine";

const dockItems = [
  { id: "home", label: "Home", icon: Home, fallbackIndex: 0 },
  { id: "skills", label: "Skills", icon: Cpu, fallbackIndex: 1 },
  { id: "journey", label: "Journey", icon: Compass, fallbackIndex: 2 },
  { id: "projects", label: "Projects", icon: FolderGit2, fallbackIndex: 3 },
  { id: "contact", label: "Contact", icon: Mail, fallbackIndex: -1 },
];

export default function FloatingDock() {
  const [activeId, setActiveId] = useState("home");
  const [soundOn, setSoundOn] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + window.innerHeight * 0.45;

      for (let i = dockItems.length - 1; i >= 0; i--) {
        const item = dockItems[i];
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveId(item.id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (item) => {
    playClickSound("tap");
    setActiveId(item.id);

    const byId = document.getElementById(item.id);
    if (byId) {
      byId.scrollIntoView({ behavior: "smooth" });
      return;
    }

    const sections = document.querySelectorAll("section");
    if (item.fallbackIndex === -1 && sections.length > 0) {
      sections[sections.length - 1].scrollIntoView({ behavior: "smooth" });
    } else if (sections[item.fallbackIndex]) {
      sections[item.fallbackIndex].scrollIntoView({ behavior: "smooth" });
    }
  };

  const toggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    setSoundEnabled(next);
  };

  return (
    <div className="fixed bottom-4 sm:bottom-5 inset-x-0 z-50 flex justify-center pointer-events-none px-6">
      <nav
        aria-label="Portfolio floating dock"
        className="pointer-events-auto inline-flex items-center gap-1 sm:gap-2 px-2 sm:px-3 py-1.5 sm:py-2 rounded-2xl border border-white/15 bg-zinc-950/90 backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.9)]"
      >
        {dockItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeId === item.id;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollToSection(item)}
              onMouseEnter={() => playClickSound("hover")}
              aria-label={item.label}
              title={item.label}
              className={`group relative p-2 sm:px-3 sm:py-2.5 rounded-xl border transition-all duration-200 cursor-pointer inline-flex items-center gap-2 ${
                isActive
                  ? "bg-white text-black border-white shadow-[0_0_20px_rgba(255,255,255,0.22)] -translate-y-0.5"
                  : "bg-zinc-900/80 text-zinc-400 border-white/5 hover:text-white hover:border-white/20 hover:-translate-y-0.5"
              }`}
            >
              <Icon size={15} className="sm:w-4 sm:h-4" />
              <span
                className={`hidden sm:inline text-[11px] font-medium tracking-tight transition-all duration-200 overflow-hidden whitespace-nowrap ${
                  isActive
                    ? "max-w-[70px] opacity-100"
                    : "max-w-0 opacity-0 group-hover:max-w-[70px] group-hover:opacity-100"
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}

        <span className="h-5 sm:h-6 w-[1px] bg-white/10 mx-0.5" aria-hidden="true" />

        <button
          type="button"
          onClick={toggleSound}
          onMouseEnter={() => playClickSound("hover")}
          aria-label={soundOn ? "Mute UI sounds" : "Enable UI sounds"}
          title={soundOn ? "Sound On" : "Sound Off"}
          className={`p-2 sm:p-2.5 rounded-xl border transition-all duration-200 cursor-pointer flex items-center justify-center ${
            soundOn
              ? "bg-emerald-400/15 text-emerald-300 border-emerald-400/35"
              : "bg-zinc-900/80 text-zinc-400 border-white/5 hover:text-white hover:border-white/20"
          }`}
        >
          {soundOn ? (
            <Volume2 size={15} className="sm:w-4 sm:h-4" />
          ) : (
            <VolumeX size={15} className="sm:w-4 sm:h-4" />
          )}
        </button>
      </nav>
    </div>
  );
}
