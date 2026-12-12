import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { value: "8.0", label: "CGPA (B.Tech)" },
  { value: "Daily", label: "DSA in Java" },
  { value: "PERN", label: "Core Tech Stack" },
];

export default function ArchSection() {
  const sectionRef = useRef(null);
  const archRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        archRef.current,
        {
          scale: 0.75,
          borderTopLeftRadius: "999px",
          borderTopRightRadius: "999px",
        },
        {
          scale: 1,
          borderTopLeftRadius: "24px",
          borderTopRightRadius: "24px",
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            end: "top 15%",
            scrub: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen w-full bg-[#0a0a0a] flex items-center justify-center px-4 py-20 overflow-hidden"
    >
      <div
        ref={archRef}
        className="w-full max-w-6xl min-h-[80vh] bg-zinc-900 border border-zinc-800 px-8 py-20 md:p-20 flex flex-col justify-between text-center"
      >
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-zinc-500 mb-4">
            About Me
          </p>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-white max-w-3xl mx-auto">
            Code that earns real results.
          </h2>
          <p className="mt-6 text-zinc-400 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            I build full-stack web apps with the PERN stack and practice Data
            Structures &amp; Algorithms in Java every day—focusing on clean
            logic, fast interfaces, and real-world problem solving.
          </p>
        </div>

        {/* 3-Column Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-14">
          {stats.map((item, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-zinc-800 bg-zinc-950/70 p-8"
            >
              <div className="text-4xl md:text-5xl font-bold text-white">
                {item.value}
              </div>
              <div className="mt-2 text-sm text-zinc-400">{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}