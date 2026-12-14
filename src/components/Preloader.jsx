import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const PRELOADER_KEY = "rajneesh_preloader_seen";

export default function Preloader() {
  const [phase, setPhase] = useState(() => {
    if (typeof window === "undefined") return "loading";
    const alreadySeen = sessionStorage.getItem(PRELOADER_KEY) === "true";
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    return alreadySeen || prefersReducedMotion ? "done" : "loading";
  });

  const [count, setCount] = useState(0);

  // Lock page scroll while curtains are closed
  useEffect(() => {
    if (phase === "loading" || phase === "splitting") {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [phase]);

  useEffect(() => {
    if (phase === "done") return;

    let openTimer, doneTimer;

    const interval = setInterval(() => {
      setCount((prev) => {
        const next = Math.min(prev + 2, 100);
        if (next >= 100) {
          clearInterval(interval);
          sessionStorage.setItem(PRELOADER_KEY, "true");
          setPhase("splitting");

          openTimer = setTimeout(() => {
            setPhase("opening");
          }, 320);

          doneTimer = setTimeout(() => {
            setPhase("done");
          }, 1700);

          return 100;
        }
        return next;
      });
    }, 22);

    return () => {
      clearInterval(interval);
      clearTimeout(openTimer);
      clearTimeout(doneTimer);
    };
  }, [phase === "done"]);

  if (phase === "done") return null;

  const isOpening = phase === "opening";
  const isSplitting = phase === "splitting";

  const radius = 108;
  const circumference = 2 * Math.PI * radius;
  const strokeOffset = circumference - (count / 100) * circumference;

  const statusText =
    count < 35
      ? "Initializing Experience"
      : count < 75
      ? "Crafting Interface"
      : count < 100
      ? "Polishing Details"
      : "Welcome";

  const chromeCurtainTexture = {
    backgroundImage: `
      radial-gradient(circle at 50% 45%, rgba(255, 255, 255, 0.07), transparent 60%),
      repeating-linear-gradient(
        90deg,
        #030303 0px,
        #0b0b0c 24px,
        #141416 48px,
        #09090a 72px,
        #020202 96px
      )
    `,
  };

  return (
    <div
      className={`fixed inset-0 z-[200] overflow-hidden ${
        isOpening ? "pointer-events-none" : "pointer-events-auto"
      }`}
    >
      {/* LAYER 1: Secondary Metallic Gunmetal Lining */}
      <motion.div
        initial={{ x: "0%" }}
        animate={{ x: isOpening ? "-110%" : "0%" }}
        transition={{ duration: 1.25, delay: 0.1, ease: [0.76, 0, 0.24, 1] }}
        className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-r from-[#050505] via-[#18181b] to-[#3f3f46]"
      />
      <motion.div
        initial={{ x: "0%" }}
        animate={{ x: isOpening ? "110%" : "0%" }}
        transition={{ duration: 1.25, delay: 0.1, ease: [0.76, 0, 0.24, 1] }}
        className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#050505] via-[#18181b] to-[#3f3f46]"
      />

      {/* LAYER 2: Main Pitch-Black Chrome Curtains with Pull Skew */}
      <motion.div
        initial={{ x: "0%", skewX: 0 }}
        animate={{
          x: isOpening ? "-108%" : "0%",
          skewX: isOpening ? 4 : 0,
        }}
        transition={{ duration: 1.15, ease: [0.76, 0, 0.24, 1] }}
        style={chromeCurtainTexture}
        className="absolute top-0 left-0 w-1/2 h-full origin-top border-r border-white/20 shadow-[20px_0_60px_rgba(0,0,0,0.95)]"
      />
      <motion.div
        initial={{ x: "0%", skewX: 0 }}
        animate={{
          x: isOpening ? "108%" : "0%",
          skewX: isOpening ? -4 : 0,
        }}
        transition={{ duration: 1.15, ease: [0.76, 0, 0.24, 1] }}
        style={chromeCurtainTexture}
        className="absolute top-0 right-0 w-1/2 h-full origin-top border-l border-white/20 shadow-[-20px_0_60px_rgba(0,0,0,0.95)]"
      />

      {/* Center Razor-Sharp Silver/White Laser Seam */}
      <motion.div
        initial={{ scaleY: 0, opacity: 0 }}
        animate={{
          scaleY: isSplitting ? 1 : isOpening ? 1.2 : 0,
          opacity: isSplitting ? 1 : 0,
        }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className="absolute left-1/2 top-0 -translate-x-1/2 w-[2px] h-full bg-gradient-to-b from-transparent via-white to-transparent shadow-[0_0_35px_8px_rgba(255,255,255,0.85)]"
      />

      {/* Centerpiece: Liquid Chrome Ring + Counter */}
      <motion.div
        initial={{ opacity: 1, scale: 1 }}
        animate={{
          opacity: isSplitting || isOpening ? 0 : 1,
          scale: isSplitting || isOpening ? 1.15 : 1,
        }}
        transition={{ duration: 0.4, ease: "easeInOut" }}
        className="absolute inset-0 flex flex-col items-center justify-center select-none"
      >
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-[11px] uppercase tracking-[0.45em] text-zinc-400 mb-8"
        >
          Rajneesh Tiwari
        </motion.p>

        <div className="relative flex items-center justify-center w-64 h-64">
          <div className="absolute inset-6 rounded-full bg-white/10 blur-2xl" />

          <svg className="w-full h-full -rotate-90" viewBox="0 0 240 240">
            <defs>
              <linearGradient id="chromeRing" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="50%" stopColor="#d4d4d8" />
                <stop offset="100%" stopColor="#52525b" />
              </linearGradient>
            </defs>
            <circle
              cx="120"
              cy="120"
              r={radius}
              fill="none"
              stroke="rgba(255, 255, 255, 0.1)"
              strokeWidth="2"
            />
            <circle
              cx="120"
              cy="120"
              r={radius}
              fill="none"
              stroke="url(#chromeRing)"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeOffset}
              style={{
                filter: "drop-shadow(0 0 10px rgba(255, 255, 255, 0.7))",
                transition: "stroke-dashoffset 50ms linear",
              }}
            />
          </svg>

          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-6xl md:text-7xl font-bold tracking-tighter tabular-nums bg-gradient-to-b from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent">
              {count}
              <span className="text-2xl md:text-3xl align-top ml-0.5 text-zinc-400">
                %
              </span>
            </span>
          </div>
        </div>

        <p className="mt-8 text-xs uppercase tracking-[0.35em] text-zinc-500">
          {statusText}
        </p>
      </motion.div>
    </div>
  );
}