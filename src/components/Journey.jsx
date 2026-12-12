import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

const milestones = [
  {
    period: "Present",
    title: "Daily Java DSA & PERN Stack",
    subtitle: "Consistency & Full-Stack Engineering",
    description:
      "Solving Data Structures & Algorithms problems in Java every day while building responsive full-stack web apps with PostgreSQL, Express, React, and Node.js.",
    tags: ["Java", "LeetCode", "PERN Stack", "Live Study"],
  },
  {
    period: "3rd Year",
    title: "B.Tech — Core CS & Systems",
    subtitle: "Computer Science & Engineering",
    description:
      "Diving deep into Operating Systems, High-Performance Computing (OpenMP, MPI, CUDA), Data Warehousing, and collaborative software engineering projects.",
    tags: ["OS", "HPC", "Database Modeling", "Team Projects"],
  },
  {
    period: "1st – 2nd Year",
    title: "Engineering Foundations & Web Dev",
    subtitle: "B.Tech Undergraduate",
    description:
      "Built a strong foundation in programming logic, object-oriented design in Java, relational databases, and modern frontend development.",
    tags: ["Java OOP", "SQL", "HTML/CSS/JS", "Problem Solving"],
  },
];

export default function Journey() {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 70%"],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 25,
    restDelta: 0.001,
  });

  return (
    <section
      ref={containerRef}
      className="relative w-full bg-[#0a0a0a] text-white px-6 py-24"
    >
      <div className="max-w-4xl mx-auto">
        <p className="text-xs uppercase tracking-[0.25em] text-zinc-500 mb-3">
          My Path
        </p>
        <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-16">
          Education &amp; Journey.
        </h2>

        <div className="relative pl-8 md:pl-12">
          {/* Background Static Track Line */}
          <div className="absolute left-[11px] md:left-[15px] top-2 bottom-2 w-[2px] bg-zinc-800/80" />

          {/* Scroll-Driven Glowing Chrome Line */}
          <motion.div
            style={{ scaleY, transformOrigin: "top" }}
            className="absolute left-[11px] md:left-[15px] top-2 bottom-2 w-[2px] bg-gradient-to-b from-white via-zinc-300 to-zinc-500 shadow-[0_0_12px_rgba(255,255,255,0.65)]"
          />

          <div className="space-y-12">
            {milestones.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="relative"
              >
                {/* Glowing Timeline Node */}
                <span className="absolute -left-[29px] md:-left-[41px] top-6 flex h-4 w-4 items-center justify-center">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-white/30 blur-[3px]" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-white border border-zinc-900" />
                </span>

                {/* Milestone Card */}
                <div className="rounded-3xl border border-zinc-800 bg-zinc-950/80 p-7 md:p-8 hover:border-zinc-700 transition-colors">
                  <span className="text-xs uppercase tracking-[0.2em] text-zinc-500">
                    {item.period}
                  </span>
                  <h3 className="text-2xl font-bold mt-2 text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm text-zinc-400 mt-1">{item.subtitle}</p>
                  <p className="text-sm md:text-base text-zinc-400 mt-4 leading-relaxed">
                    {item.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mt-5">
                    {item.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="text-xs px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}