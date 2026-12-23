import { useRef, useState } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useMotionValueEvent,
  useMotionValue,
  useMotionTemplate,
} from "framer-motion";
import {
  Award,
  Code2,
  Radio,
  ArrowUpRight,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";

const milestones = [
  {
    index: "01",
    period: "Present",
    title: "Daily Java DSA & PERN Stack",
    subtitle: "Consistency & Full-Stack Engineering",
    description:
      "Solving Data Structures & Algorithms in Java daily while engineering responsive full-stack web apps with PostgreSQL, Express, React, and Node.js.",
    tags: ["Java", "200+ DSA", "PERN Stack", "Live Study"],
  },
  {
    index: "02",
    period: "May 2026",
    title: "Oracle Cloud Infrastructure Certified",
    subtitle: "OCI 2025 Certified Foundations Associate",
    description:
      "Earned official Oracle University certification covering cloud architecture, core OCI services, networking, IAM security, and deployment fundamentals.",
    tags: ["Oracle Cloud", "Cloud Architecture", "IAM", "Verified"],
  },
  {
    index: "03",
    period: "3rd Year",
    title: "B.Tech — Core CS & Systems",
    subtitle: "Computer Science & Engineering",
    description:
      "Deepening core systems knowledge across Operating Systems, DBMS, Computer Networks, Cloud Computing, and collaborative full-stack builds.",
    tags: ["OS", "DBMS", "Networks", "Team Projects"],
  },
  {
    index: "04",
    period: "1st – 2nd Year",
    title: "Engineering Foundations & Web Dev",
    subtitle: "B.Tech Undergraduate",
    description:
      "Built a strong foundation in programming logic, object-oriented design in Java, relational databases, and modern frontend engineering.",
    tags: ["Java OOP", "SQL", "HTML/CSS/JS", "Problem Solving"],
  },
];

const proofCards = [
  {
    id: "oci",
    eyebrow: "Cloud Credential",
    metric: "OCI Certified",
    title: "Oracle Cloud Foundations Associate",
    detail: "Credential ID: 103037229OCI25FNDCFA • Oracle University (May 2026)",
    icon: Award,
    accent: "text-amber-400",
    glow: "rgba(251, 191, 36, 0.18)",
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80",
    href: "https://www.linkedin.com/",
    cta: "Verify on LinkedIn",
  },
  {
    id: "dsa",
    eyebrow: "Algorithmic Rigor",
    metric: "200+ DSA",
    title: "LeetCode & GeeksforGeeks (Java)",
    detail:
      "100+ problems each on LeetCode & GFG — Sliding Window, Two Pointers, Graphs.",
    icon: Code2,
    accent: "text-sky-400",
    glow: "rgba(56, 189, 248, 0.18)",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80",
    href: "https://leetcode.com/u/Rajneesh_Tiwari001/",
    cta: "View LeetCode",
  },
  {
    id: "live",
    eyebrow: "Public Accountability",
    metric: "Daily Live",
    title: "1–2 Hr Coding & Study Streams",
    detail:
      "Building in public every day on YouTube — live DSA practice & full-stack dev.",
    icon: Radio,
    accent: "text-red-400",
    glow: "rgba(248, 113, 113, 0.18)",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80",
    href: "https://www.youtube.com/@ObliteratedEngineers",
    cta: "Watch Streams",
  },
];

// Mini heatmap pattern for DSA card
const HEATMAP_LEVELS = [
  1, 2, 3, 2, 1, 3, 4, 2, 3, 4, 2, 1, 3, 4, 3, 2, 4, 3, 2, 3, 4, 4, 2, 3,
];

function ProofBentoCard({ card, idx }) {
  const cardRef = useRef(null);
  const Icon = card.icon;

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateXRaw = useMotionValue(0);
  const rotateYRaw = useMotionValue(0);

  const rotateX = useSpring(rotateXRaw, { stiffness: 200, damping: 20 });
  const rotateY = useSpring(rotateYRaw, { stiffness: 200, damping: 20 });

  const spotlight = useMotionTemplate`radial-gradient(280px circle at ${mouseX}px ${mouseY}px, ${card.glow}, transparent 75%)`;

  const handleMouseMove = (e) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    mouseX.set(x);
    mouseY.set(y);
    rotateXRaw.set(((y - rect.height / 2) / (rect.height / 2)) * -5);
    rotateYRaw.set(((x - rect.width / 2) / (rect.width / 2)) * 5);
  };

  const handleMouseLeave = () => {
    rotateXRaw.set(0);
    rotateYRaw.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.5, delay: idx * 0.1 }}
      style={{ perspective: 1000 }}
    >
      <motion.a
        ref={cardRef}
        href={card.href}
        target="_blank"
        rel="noreferrer"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="group relative h-full min-h-[340px] rounded-3xl border border-zinc-800/90 bg-zinc-950 p-6 sm:p-7 flex flex-col justify-between overflow-hidden hover:border-zinc-500/80 transition-colors duration-300 shadow-[0_20px_60px_rgba(0,0,0,0.75)]"
      >
        {/* Background Visual Image with Hover Zoom */}
        <img
          src={card.image}
          alt={card.title}
          loading="lazy"
          className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-25 group-hover:opacity-40 group-hover:scale-110 transition-all duration-700 ease-out"
        />

        {/* Deep Dark Gradient Overlay so Text Always Pops */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090b] via-[#09090b]/85 to-[#09090b]/45" />

        {/* Cursor-Following Colored Chrome Spotlight */}
        <motion.div
          style={{ background: spotlight }}
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        />

        {/* Top Row: Eyebrow + Icon */}
        <div className="relative z-10 flex items-center justify-between">
          <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-zinc-300 px-2.5 py-1 rounded-full bg-black/50 backdrop-blur-md border border-white/10">
            {card.eyebrow}
          </span>
          <div className="p-2.5 rounded-xl border border-white/10 bg-black/50 backdrop-blur-md">
            <Icon size={16} className={card.accent} />
          </div>
        </div>

        {/* Middle Custom Micro-Visual per Card */}
        <div className="relative z-10 my-5">
          {card.id === "oci" && (
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border border-amber-400/25 bg-amber-400/10 backdrop-blur-md text-amber-300 text-xs font-medium">
              <ShieldCheck size={14} />
              <span>Oracle University Verified</span>
            </div>
          )}

          {card.id === "dsa" && (
            <div className="grid grid-cols-12 gap-1 max-w-[210px] p-2 rounded-xl bg-black/45 border border-white/10 backdrop-blur-md">
              {HEATMAP_LEVELS.map((lvl, i) => (
                <span
                  key={i}
                  className={`h-2.5 w-2.5 rounded-[3px] transition-transform duration-300 group-hover:scale-110 ${
                    lvl === 4
                      ? "bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.6)]"
                      : lvl === 3
                      ? "bg-emerald-500/75"
                      : lvl === 2
                      ? "bg-emerald-700/70"
                      : "bg-zinc-800"
                  }`}
                />
              ))}
            </div>
          )}

          {card.id === "live" && (
            <div className="inline-flex items-center gap-3 px-3 py-1.5 rounded-xl border border-red-500/25 bg-red-500/10 backdrop-blur-md">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold text-red-400">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                LIVE DAILY
              </span>
              <div className="flex items-end gap-0.5 h-3.5">
                {[0.5, 0.9, 0.65, 1].map((h, i) => (
                  <motion.span
                    key={i}
                    animate={{ scaleY: [0.35, h, 0.35] }}
                    transition={{
                      duration: 0.9 + i * 0.15,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    style={{ originY: 1 }}
                    className="w-1 h-full rounded-full bg-red-400"
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Bottom Content */}
        <div className="relative z-10">
          <div className="text-3xl sm:text-4xl font-bold tracking-tight bg-gradient-to-b from-white to-zinc-300 bg-clip-text text-transparent">
            {card.metric}
          </div>
          <h4 className="mt-1.5 text-base font-semibold text-white">
            {card.title}
          </h4>
          <p className="mt-1.5 text-xs sm:text-sm text-zinc-400 leading-relaxed">
            {card.detail}
          </p>

          <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-medium text-zinc-300 group-hover:text-white transition-colors">
            <span>{card.cta}</span>
            {card.href && (
              <ArrowUpRight
                size={15}
                className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
              />
            )}
          </div>
        </div>
      </motion.a>
    </motion.div>
  );
}

export default function Journey() {
  const timelineRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 70%", "end 65%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    restDelta: 0.001,
  });

  const dialRotation = useTransform(smoothProgress, [0, 1], [0, 270]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const idx = Math.min(
      milestones.length - 1,
      Math.max(0, Math.floor(latest * milestones.length))
    );
    setActiveIdx(idx);
  });

  const activeMilestone = milestones[activeIdx];

  return (
    <section className="relative w-full bg-[#0a0a0a] text-white px-6 py-24">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="mb-16">
          <p className="text-xs uppercase tracking-[0.28em] text-zinc-500 mb-3">
            My Path
          </p>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight bg-gradient-to-b from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent leading-[1.08]">
            Education &amp; Journey.
          </h2>
        </div>

        {/* Split Layout: Sticky Rotating Chrome Dial (Left) + Glowing Timeline (Right) */}
        <div
          ref={timelineRef}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start"
        >
          {/* Left Sticky Chrome Dial (Desktop) */}
          <div className="hidden lg:flex lg:col-span-4 sticky top-28 flex-col items-center">
            <div className="relative w-64 h-64 flex items-center justify-center">
              <motion.div
                style={{ rotate: dialRotation }}
                className="absolute inset-0 rounded-full border border-zinc-800"
              >
                <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-white shadow-[0_0_16px_rgba(255,255,255,0.9)]" />
                <div className="absolute inset-3 rounded-full border border-dashed border-zinc-800/90" />
              </motion.div>

              <div className="relative z-10 w-44 h-44 rounded-full border border-zinc-800/90 bg-zinc-950/90 backdrop-blur-xl flex flex-col items-center justify-center text-center px-4 shadow-[inset_0_1px_1px_rgba(255,255,255,0.15),0_20px_50px_rgba(0,0,0,0.8)]">
                <span className="text-[10px] uppercase tracking-[0.28em] text-zinc-500">
                  Phase {activeMilestone.index}
                </span>
                <span className="mt-1.5 text-xl font-bold tracking-tight text-white">
                  {activeMilestone.period}
                </span>
                <span className="mt-1 text-[11px] text-zinc-400 line-clamp-2">
                  {activeMilestone.title}
                </span>
              </div>
            </div>

            <div className="mt-8 flex items-center gap-2">
              {milestones.map((m, i) => (
                <span
                  key={m.index}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === activeIdx ? "w-8 bg-white" : "w-2 bg-zinc-800"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Right Scroll-Driven Timeline */}
          <div className="lg:col-span-8 relative pl-8 md:pl-12">
            <div className="absolute left-[11px] md:left-[15px] top-2 bottom-2 w-[2px] bg-zinc-800/80" />

            <motion.div
              style={{ scaleY: smoothProgress, transformOrigin: "top" }}
              className="absolute left-[11px] md:left-[15px] top-2 bottom-2 w-[2px] bg-gradient-to-b from-white via-zinc-300 to-zinc-500 shadow-[0_0_12px_rgba(255,255,255,0.65)]"
            />

            <div className="space-y-8">
              {milestones.map((item, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <motion.div
                    key={item.index}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.5, delay: idx * 0.08 }}
                    className="relative"
                  >
                    <span className="absolute -left-[29px] md:-left-[41px] top-7 flex h-4 w-4 items-center justify-center">
                      <span
                        className={`absolute inline-flex h-full w-full rounded-full transition-opacity duration-300 ${
                          isActive
                            ? "bg-white/40 blur-[4px] opacity-100"
                            : "bg-white/15 blur-[2px] opacity-50"
                        }`}
                      />
                      <span
                        className={`relative inline-flex h-2.5 w-2.5 rounded-full border border-zinc-900 transition-colors duration-300 ${
                          isActive ? "bg-white" : "bg-zinc-500"
                        }`}
                      />
                    </span>

                    <div
                      className={`rounded-3xl border p-7 md:p-8 transition-all duration-300 ${
                        isActive
                          ? "border-zinc-600 bg-zinc-900/70 shadow-[0_20px_60px_rgba(0,0,0,0.7)]"
                          : "border-zinc-800/90 bg-zinc-950/80 hover:border-zinc-700"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-xs uppercase tracking-[0.22em] text-zinc-400">
                          {item.period}
                        </span>
                        <span className="text-xs font-mono text-zinc-600">
                          {item.index}
                        </span>
                      </div>

                      <h3 className="text-xl sm:text-2xl font-bold mt-2 text-white tracking-tight">
                        {item.title}
                      </h3>
                      <p className="text-sm text-zinc-400 mt-1">
                        {item.subtitle}
                      </p>
                      <p className="text-sm md:text-[15px] text-zinc-400 mt-4 leading-relaxed">
                        {item.description}
                      </p>

                      <div className="flex flex-wrap gap-2 mt-5">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-xs px-3 py-1 rounded-full bg-zinc-900/90 border border-zinc-800 text-zinc-300"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* "The numbers, and the proof." Upgraded Visual Bento */}
        <div className="mt-24 pt-16 border-t border-zinc-900">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-zinc-500 mb-3">
                Verified Credentials
              </p>
              <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight bg-gradient-to-b from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent">
                The numbers, and the proof.
              </h3>
            </div>
            <div className="inline-flex items-center gap-2 text-xs text-zinc-400">
              <CheckCircle2 size={14} className="text-emerald-400" />
              <span>Explore credentials and linked profiles</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {proofCards.map((card, idx) => (
              <ProofBentoCard key={card.id} card={card} idx={idx} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}