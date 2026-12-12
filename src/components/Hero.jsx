import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import MagneticButton from "./MagneticButton";

const marqueeItems = [
  "PERN Stack",
  "Java DSA",
  "TaskFlow Dashboard",
  "System Design",
  "React & Framer Motion",
  "PostgreSQL",
  "LeetCode Daily",
];

export default function Hero() {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen w-full bg-[#0a0a0a] text-white overflow-hidden flex flex-col justify-end pt-24">
      {/* Subtle Ambient Top Glow */}
      <div className="pointer-events-none absolute top-[-10%] left-1/2 -translate-x-1/2 w-[700px] h-[420px] rounded-full bg-white/[0.04] blur-[130px]" />

      {/* Background Scrolling Strip (Behind the Rising Portrait) */}
      <div className="pointer-events-none absolute top-[18%] left-0 right-0 z-0 opacity-30 overflow-hidden">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
          className="flex gap-5 w-max"
        >
          {[...marqueeItems, ...marqueeItems].map((item, idx) => (
            <div
              key={idx}
              className="w-60 h-36 rounded-2xl border border-white/10 bg-zinc-900/60 backdrop-blur-md flex items-end p-4 shrink-0"
            >
              <span className="text-xs uppercase tracking-[0.2em] text-zinc-400">
                {item}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Main Content Grid */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 items-end gap-8 min-h-[82vh]">
        {/* Left Side: Intro + Title + Magnetic CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-4 pb-12 lg:pb-24 text-left z-20"
        >
          <p className="text-xs uppercase tracking-[0.25em] text-zinc-400 mb-3">
            Hi, I&apos;m Rajneesh
          </p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.05] bg-gradient-to-b from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent">
            Full-Stack &amp; AI Engineer
          </h1>

          <div className="mt-7 flex items-center gap-3">
            <MagneticButton
              onClick={() => scrollTo("contact")}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black font-medium text-sm hover:bg-zinc-200 transition cursor-pointer"
            >
              Let&apos;s talk <ArrowUpRight size={16} />
            </MagneticButton>

            <MagneticButton
              onClick={() => scrollTo("projects")}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-zinc-800 bg-zinc-900/60 text-zinc-200 font-medium text-sm hover:bg-zinc-800 transition cursor-pointer"
            >
              Work
            </MagneticButton>
          </div>
        </motion.div>

        {/* Center: Bottom-Rising Portrait with Seamless Radial Edge Blend */}
        <div className="lg:col-span-4 flex justify-center items-end self-end z-10">
          <motion.div
            initial={{ y: 140, opacity: 0, scale: 0.95 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-[300px] sm:w-[360px] lg:w-[420px] max-w-full"
          >
            <img
              src="/profile.png"
              alt="Rajneesh Tiwari"
              className="w-full h-auto object-contain object-bottom select-none pointer-events-none"
              style={{
                WebkitMaskImage:
                  "radial-gradient(ellipse 68% 72% at 50% 45%, black 50%, transparent 100%)",
                maskImage:
                  "radial-gradient(ellipse 68% 72% at 50% 45%, black 50%, transparent 100%)",
              }}
            />
          </motion.div>
        </div>

        {/* Right Side: Short Bio */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-4 pb-12 lg:pb-24 text-left lg:text-right z-20"
        >
          <p className="text-sm md:text-base text-zinc-400 leading-relaxed max-w-sm lg:ml-auto">
            B.Tech CS undergraduate engineering scalable{" "}
            <span className="text-zinc-200">PERN stack</span> web apps and
            sharpening <span className="text-zinc-200">Java DSA</span> daily.
          </p>
          <div className="mt-4 inline-flex items-center gap-2 text-xs text-emerald-400">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            Open to SWE Internships
          </div>
        </motion.div>
      </div>
    </section>
  );
}