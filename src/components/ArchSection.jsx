import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const stats = [
  {
    value: "200+",
    label: "DSA Problems Solved",
    sub: "LeetCode & GeeksforGeeks (Java)",
  },
  {
    value: "OCI",
    label: "Oracle Cloud Certified",
    sub: "Foundations Associate (2025)",
  },
  {
    value: "PERN",
    label: "Core Full-Stack",
    sub: "PostgreSQL, Express, React, Node",
  },
  {
    value: "8.0",
    label: "CGPA (B.Tech CSE)",
    sub: "Computer Science & Engineering",
  },
];

export default function ArchSection() {
  const sectionRef = useRef(null);
  const archRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Arch-portal scroll morph
      gsap.fromTo(
        archRef.current,
        {
          scale: 0.82,
          borderTopLeftRadius: "999px",
          borderTopRightRadius: "999px",
        },
        {
          scale: 1,
          borderTopLeftRadius: "28px",
          borderTopRightRadius: "28px",
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
            end: "top 18%",
            scrub: 0.6,
          },
        }
      );

      // Staggered stat cards reveal
      gsap.fromTo(
        cardsRef.current,
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: archRef.current,
            start: "top 45%",
            once: true,
          },
        }
      );
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen w-full bg-[#0a0a0a] flex items-center justify-center px-4 py-20 overflow-hidden"
    >
      <div
        ref={archRef}
        className="relative w-full max-w-6xl min-h-[80vh] bg-zinc-950/90 border border-zinc-800/90 px-6 py-16 sm:px-10 md:p-20 flex flex-col justify-between text-center overflow-hidden shadow-[0_30px_100px_rgba(0,0,0,0.85)]"
      >
        {/* Subtle Liquid Chrome Top Glow */}
        <div className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 w-[520px] h-[220px] rounded-full bg-white/[0.06] blur-[95px]" />

        <div className="relative z-10">
          <p className="text-xs uppercase tracking-[0.28em] text-zinc-500 mb-4">
            About Me
          </p>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight bg-gradient-to-b from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent max-w-3xl mx-auto leading-[1.08]">
            Code that earns real results.
          </h2>
          <p className="mt-6 text-zinc-400 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            I build full-stack web apps with the PERN stack and practice Data
            Structures &amp; Algorithms in Java every day—focusing on clean
            logic, fast interfaces, and real-world problem solving.
          </p>
        </div>

        {/* 4-Column Proof Stats Grid */}
        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-14">
          {stats.map((item, idx) => (
            <div
              key={item.label}
              ref={(el) => (cardsRef.current[idx] = el)}
              className="group rounded-2xl border border-zinc-800/80 bg-zinc-900/50 p-6 sm:p-7 hover:border-zinc-600 hover:bg-zinc-900/80 transition-all duration-300"
            >
              <div className="text-4xl md:text-5xl font-bold tracking-tight bg-gradient-to-b from-white to-zinc-400 bg-clip-text text-transparent">
                {item.value}
              </div>
              <div className="mt-2.5 text-sm font-medium text-zinc-200">
                {item.label}
              </div>
              <div className="mt-1 text-xs text-zinc-500">{item.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}