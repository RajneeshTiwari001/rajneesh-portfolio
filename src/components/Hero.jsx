import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import MagneticButton from "./MagneticButton";

const showcaseCards = [
  {
    title: "TaskFlow Dashboard",
    tag: "FRONTEND APP",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=700&q=80",
    accent: "bg-emerald-400",
  },
  {
    title: "Polish UI",
    tag: "JAVASCRIPT TOOL",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=700&q=80",
    accent: "bg-sky-400",
  },
  {
    title: "Exam Intelligence Dashboard",
    tag: "UPCOMING PROJECT",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=700&q=80",
    accent: "bg-violet-400",
  },
  {
    title: "Java DSA Vault",
    tag: "200+ SOLVED",
    image:
      "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=700&q=80",
    accent: "bg-amber-400",
  },
  {
    title: "Oracle Cloud OCI",
    tag: "CERTIFIED 2025",
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=700&q=80",
    accent: "bg-red-400",
  },
  {
    title: "Daily Live Coding",
    tag: "YOUTUBE STREAM",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=700&q=80",
    accent: "bg-purple-400",
  },
];

export default function Hero() {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen w-full bg-[#0a0b10] text-white overflow-hidden flex flex-col justify-end pt-20">
      {/* Subtle Top Studio Glow */}
      <div className="pointer-events-none absolute top-[-10%] left-1/2 -translate-x-1/2 w-[720px] h-[420px] rounded-full bg-sky-400/[0.06] blur-[140px] z-0" />

      {/* ============================================================
          LAYER 1 (BEHIND PORTRAIT): CONTINUOUS SCROLLING IMAGE CARDS
         ============================================================ */}
      <div className="pointer-events-none absolute top-[12%] sm:top-[16%] left-0 right-0 z-[5] overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-40 bg-gradient-to-r from-[#0a0b10] to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-40 bg-gradient-to-l from-[#0a0b10] to-transparent z-10" />

        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
          className="flex gap-4 sm:gap-5 w-max px-4"
        >
          {[...showcaseCards, ...showcaseCards].map((card, idx) => (
            <div
              key={idx}
              className="relative w-[240px] sm:w-[320px] h-[150px] sm:h-[200px] rounded-2xl border border-white/15 bg-zinc-900 overflow-hidden shrink-0 shadow-[0_20px_50px_rgba(0,0,0,0.75)]"
            >
              {/* Background Visual Image */}
              <img
                src={card.image}
                alt={card.title}
                loading="lazy"
                className="w-full h-full object-cover opacity-75 scale-105"
              />

              {/* Dark Editorial Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/20" />

              {/* Top Tag Pill */}
              <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-md border border-white/10 text-[9px] sm:text-[10px] font-mono uppercase tracking-[0.18em] text-zinc-200">
                  <span className={`w-1.5 h-1.5 rounded-full ${card.accent}`} />
                  {card.tag}
                </span>
              </div>

              {/* Bottom Title */}
              <div className="absolute bottom-3 left-3.5 right-3.5">
                <div className="text-xs sm:text-sm font-semibold tracking-tight text-white drop-shadow">
                  {card.title}
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* ============================================================
          LAYER 2: RISING PORTRAIT (NO OVERLAP ON MOBILE)
         ============================================================ */}
      <div className="pointer-events-none relative lg:absolute lg:inset-x-0 lg:bottom-0 z-10 flex justify-center items-end mt-16 lg:mt-0">
        <motion.div
          initial={{ y: 180, opacity: 0, scale: 0.96 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          className="relative flex justify-center items-end"
        >
          <img
            src="/profile.png"
            alt="Rajneesh Tiwari"
            style={{
              WebkitMaskImage:
                "radial-gradient(ellipse 70% 82% at 50% 45%, black 50%, rgba(0,0,0,0.6) 72%, transparent 98%)",
              maskImage:
                "radial-gradient(ellipse 70% 82% at 50% 45%, black 50%, rgba(0,0,0,0.6) 72%, transparent 98%)",
            }}
            className="h-[38vh] sm:h-[52vh] lg:h-[84vh] w-auto max-w-[90vw] object-contain object-bottom select-none"
          />
        </motion.div>
      </div>

      {/* Bottom Fade so Mobile Text Reads Cleanly */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#0a0b10] via-[#0a0b10]/85 to-transparent z-[15] lg:hidden" />

      {/* ============================================================
          LAYER 3: BOTTOM LEFT TITLE + BOTTOM RIGHT BIO
         ============================================================ */}
      <div className="relative z-20 max-w-7xl w-full mx-auto px-6 md:px-10 pb-24 lg:pb-16 -mt-6 lg:mt-0 grid grid-cols-1 lg:grid-cols-12 items-end gap-6 lg:gap-8">
        {/* Left: Intro + Role + CTA */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-4 text-left"
        >
          <p className="text-[11px] uppercase tracking-[0.26em] text-zinc-400 mb-2">
            Hi, I&apos;m Rajneesh
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.06] text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.85)]">
            Full-Stack &amp; AI Developer
          </h1>

          <div className="mt-5 flex items-center gap-3">
            <MagneticButton
              onClick={() => scrollTo("contact")}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black font-semibold text-sm hover:bg-zinc-200 transition cursor-pointer shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
            >
              Let&apos;s talk <ArrowUpRight size={16} />
            </MagneticButton>
          </div>
        </motion.div>

        {/* Center Spacer for Desktop Portrait */}
        <div className="hidden lg:block lg:col-span-4" />

        {/* Right: Short Bio */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-4 text-left lg:text-right"
        >
          <p className="text-sm md:text-[15px] text-zinc-300 leading-relaxed max-w-sm lg:ml-auto drop-shadow-[0_2px_14px_rgba(0,0,0,0.9)]">
            B.Tech CS undergraduate engineering scalable{" "}
            <span className="text-white font-medium">PERN stack</span> web apps
            and sharpening{" "}
            <span className="text-white font-medium">Java DSA</span> daily.
          </p>
          <div className="mt-3.5 inline-flex items-center gap-2 text-xs text-emerald-400">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            Open to SWE Internships
          </div>
        </motion.div>
      </div>
    </section>
  );
}