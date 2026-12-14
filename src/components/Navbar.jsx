import { useState, useEffect } from "react";
import { Volume2, VolumeX, Command } from "lucide-react";
import { setSoundEnabled, playClickSound } from "../utils/soundEngine";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Journey", href: "#journey" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [pastFirstPage, setPastFirstPage] = useState(false);
  const [soundOn, setSoundOn] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const threshold = Math.max(400, window.innerHeight * 0.85);
      setPastFirstPage(window.scrollY > threshold);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    setSoundEnabled(next);
  };

  const openCommandPalette = () => {
    playClickSound("tap");
    window.dispatchEvent(
      new KeyboardEvent("keydown", {
        key: "k",
        metaKey: true,
        ctrlKey: true,
        bubbles: true,
      })
    );
  };

  const handleNavClick = (e, href) => {
    e.preventDefault();
    playClickSound("tap");
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        pastFirstPage
          ? "opacity-0 -translate-y-full pointer-events-none"
          : "opacity-100 translate-y-0 py-3.5 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 pr-28 sm:pr-32 md:pr-36 flex items-center justify-between gap-4">
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            playClickSound("tap");
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          onMouseEnter={() => playClickSound("hover")}
          className="text-sm sm:text-base font-bold tracking-tight text-white hover:opacity-85 transition shrink-0"
        >
          RAJNEESH<span className="text-zinc-500">.</span>
        </a>

        <nav className="hidden md:flex items-center gap-7">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              onMouseEnter={() => playClickSound("hover")}
              className="text-xs uppercase tracking-[0.2em] text-zinc-400 hover:text-white transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={openCommandPalette}
            onMouseEnter={() => playClickSound("hover")}
            aria-label="Open command palette"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/10 bg-zinc-900/80 text-xs text-zinc-300 hover:text-white hover:border-white/25 transition cursor-pointer"
          >
            <Command size={13} className="text-zinc-400" />
            <span className="hidden sm:inline font-mono text-[11px]">K</span>
          </button>

          <button
            type="button"
            onClick={toggleSound}
            onMouseEnter={() => playClickSound("hover")}
            aria-label={soundOn ? "Mute UI sounds" : "Enable UI sounds"}
            title={soundOn ? "Sound On" : "Sound Off"}
            className="p-2 rounded-full border border-white/10 bg-zinc-900/80 text-zinc-300 hover:text-white hover:border-white/25 transition cursor-pointer"
          >
            {soundOn ? <Volume2 size={15} /> : <VolumeX size={15} />}
          </button>
        </div>
      </div>
    </header>
  );
}
