import { useRef, useState, useEffect } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useMotionTemplate,
} from "framer-motion";
import {
  ArrowUpRight,
  Code2,
  X,
  Layers,
  CheckCircle2,
  Sparkles,
  Terminal,
} from "lucide-react";

const YoutubeIcon = ({ size = 18, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M23.5 6.2a3.01 3.01 0 0 0-2.12-2.13C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.38.57A3.01 3.01 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3.01 3.01 0 0 0 2.12 2.13c1.88.57 9.38.57 9.38.57s7.5 0 9.38-.57a3.01 3.01 0 0 0 2.12-2.13A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8zM9.6 15.6V8.4L15.8 12l-6.2 3.6z" />
  </svg>
);

const projects = [
  {
    id: "taskflow",
    title: "TaskFlow Dashboard",
    category: "Frontend Web App",
    status: "Open Source",
    urlLabel: "taskflow.app/dashboard",
    description:
      "Interactive task management dashboard with dynamic DOM task creation, status cycling (Pending, In Progress, Completed), deletion, and real-time summary counters.",
    tech: ["JavaScript", "HTML5", "CSS3", "DOM API"],
    github: "https://github.com/RajneeshTiwari001/Task-Manager-UI",
    live: "",
    problem:
      "Built to master vanilla JavaScript state management and DOM lifecycle without relying on frontend frameworks—ensuring instant UI updates and clean separation between data state and rendered elements.",
    highlights: [
      "Centralized in-memory task array with unique timestamp IDs (`Date.now()`) driving a single `renderTasks()` pipeline.",
      "Multi-state status cycling (`Pending → In Progress → Completed`) with live badge updates and deletion via event delegation.",
      "Real-time summary counters (`updateStats()`) computed dynamically using array filtering on every state mutation.",
    ],
    metrics: [
      { label: "Architecture", value: "Vanilla JS State" },
      { label: "Dependencies", value: "Zero Frameworks" },
    ],
  },
  {
    id: "polish-ui",
    title: "Polish UI",
    category: "JavaScript UI Tool",
    status: "Open Source",
    urlLabel: "github.com/polish-ui",
    description:
      "An AI-assisted JavaScript toolkit that applies design presets to existing websites without rebuilding their markup from scratch.",
    tech: ["JavaScript", "HTML", "CSS"],
    github: "https://github.com/RajneeshTiwari001/polish-ui",
    live: "https://www.youtube.com/watch?v=1vYI0GzT1P4",
    linkLabel: "YouTube Tutorial",
    problem:
      "Student portfolios often need a visual refresh. Polish UI explores a simple drop-in workflow for trying design presets on an existing site.",
    highlights: [
      "Defined a one-script integration workflow and design-preset behavior using AI-assisted implementation.",
      "Tested the integration on an existing portfolio and compared before-and-after results.",
      "Published a YouTube tutorial demonstrating the setup and visual changes.",
    ],
    metrics: [
      { label: "Integration", value: "One Script Tag" },
      { label: "Demo", value: "YouTube Tutorial" },
    ],
  },
  {
    id: "dsa",
    title: "Java DSA & Algorithm Vault",
    category: "Daily Problem Solving",
    status: "Active Daily",
    urlLabel: "leetcode.com/Rajneesh_Tiwari001",
    description:
      "Structured Java implementations of core patterns—Two Pointers, Sliding Window, Prefix Sum, Merge Intervals, BFS/DFS, and sorting algorithms.",
    tech: ["Java", "DSA", "LeetCode", "GeeksforGeeks"],
    github: "https://github.com/RajneeshTiwari001",
    live: "https://leetcode.com/u/Rajneesh_Tiwari001/",
    problem:
      "Consistent algorithmic rigor is critical for technical interviews. This vault documents pattern-based Java solutions with time/space complexity analysis across LeetCode and GeeksforGeeks.",
    highlights: [
      "Solved 100+ problems on LeetCode and 100+ problems on GeeksforGeeks using clean, idiomatic Java.",
      "Focused on high-frequency interview patterns: Sliding Window, Two Pointers, Kadane's Algorithm, Prefix Sum, and Graph traversals.",
      "Reinforced daily through public 1–2 hour live coding and study streams on YouTube for accountability.",
    ],
    metrics: [
      { label: "Problems Solved", value: "200+ Combined" },
      { label: "Primary Language", value: "Java" },
    ],
  },
  {
    id: "exam-intelligence",
    title: "Exam Intelligence Dashboard",
    category: "Upcoming Full-Stack Project",
    status: "Planned",
    urlLabel: "Concept preview",
    description:
      "A planned learning analytics tool for students practicing past exam papers, with chapter-wise mistake tracking and personalized revision suggestions.",
    tech: ["React (planned)", "Backend API (planned)", "PostgreSQL (planned)", "Data Analytics"],
    github: "",
    live: "",
    problem:
      "Students need more than marks after a mock exam. The goal is to turn their mistakes into a focused revision plan and track improvement across practice attempts.",
    highlights: [
      "Planned: Record question attempts and categorize concept, calculation, and time-management errors.",
      "Planned: Analyze chapter-level accuracy and recommend topics for the next practice session.",
      "Planned: Build a React interface, backend API, and PostgreSQL database using privacy-conscious student records.",
    ],
    metrics: [
      { label: "Stage", value: "Planning" },
      { label: "Goal", value: "Targeted Revision" },
    ],
  },
];

function ProjectMockup({ id, urlLabel, large = false }) {
  return (
    <div
      className={`relative w-full overflow-hidden rounded-2xl border border-zinc-800/90 bg-[#09090b] ${
        large ? "h-52" : "h-40"
      }`}
    >
      {/* Browser Top Chrome Bar */}
      <div className="flex items-center justify-between px-3 py-2 border-b border-zinc-800/80 bg-zinc-950/90">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-zinc-700" />
          <span className="w-2 h-2 rounded-full bg-zinc-700" />
          <span className="w-2 h-2 rounded-full bg-zinc-700" />
        </div>
        <span className="text-[10px] font-mono text-zinc-500 truncate max-w-[180px]">
          {urlLabel}
        </span>
        <span className="w-6" />
      </div>

      {/* Custom UI Preview per Project */}
      {id === "taskflow" && (
        <div className="p-3.5 space-y-2.5">
          <div className="grid grid-cols-3 gap-2">
            <div className="rounded-lg border border-zinc-800 bg-zinc-900/70 px-2.5 py-1.5">
              <p className="text-[9px] text-zinc-500 uppercase">Total</p>
              <p className="text-xs font-bold text-white">12</p>
            </div>
            <div className="rounded-lg border border-amber-500/20 bg-amber-500/10 px-2.5 py-1.5">
              <p className="text-[9px] text-amber-400/80 uppercase">Active</p>
              <p className="text-xs font-bold text-amber-300">04</p>
            </div>
            <div className="rounded-lg border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1.5">
              <p className="text-[9px] text-emerald-400/80 uppercase">Done</p>
              <p className="text-xs font-bold text-emerald-300">08</p>
            </div>
          </div>

          <div className="space-y-1.5">
            {[
              { name: "Ship Portfolio v2", badge: "Completed", cls: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20" },
              { name: "Refactor DOM State", badge: "In Progress", cls: "text-amber-300 bg-amber-500/10 border-amber-500/20" },
            ].map((row) => (
              <div
                key={row.name}
                className="flex items-center justify-between rounded-lg border border-zinc-800/80 bg-zinc-900/50 px-2.5 py-1.5"
              >
                <span className="text-[11px] text-zinc-300 truncate">{row.name}</span>
                <span className={`text-[9px] px-2 py-0.5 rounded-full border ${row.cls}`}>
                  {row.badge}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {id === "polish-ui" && (
        <div className="h-[calc(100%-30px)] p-3 grid grid-cols-2 gap-3">
          <div className="rounded-lg bg-zinc-900 border border-zinc-700 p-2 flex flex-col gap-2">
            <span className="text-[9px] font-mono text-zinc-400 uppercase">Before</span>
            <div className="h-2 w-3/4 bg-zinc-700 rounded" />
            <div className="h-2 w-1/2 bg-zinc-800 rounded" />
            <div className="flex-1 rounded bg-zinc-800/70 border border-zinc-700" />
          </div>
          <div className="rounded-lg bg-gradient-to-br from-sky-950 via-zinc-900 to-violet-950 border border-sky-500/30 p-2 flex flex-col gap-2">
            <span className="text-[9px] font-mono text-sky-300 uppercase">After</span>
            <div className="h-2 w-3/4 bg-gradient-to-r from-sky-400 to-violet-400 rounded" />
            <div className="h-2 w-1/2 bg-sky-900 rounded" />
            <div className="flex-1 rounded bg-violet-500/15 border border-violet-400/25 flex items-center justify-center">
              <Sparkles size={15} className="text-violet-300" />
            </div>
          </div>
        </div>
      )}

      {id === "exam-intelligence" && (
        <div className="h-[calc(100%-30px)] p-3 flex flex-col gap-2">
          <div className="flex justify-between items-center">
            <span className="text-[10px] font-mono text-violet-300">Revision insights</span>
            <span className="rounded-full border border-violet-500/30 px-2 py-0.5 text-[9px] text-violet-300">CONCEPT</span>
          </div>
          {["Concept gaps", "Calculation errors", "Time management"].map((label, index) => (
            <div key={label} className="flex items-center gap-2">
              <span className="w-28 text-[9px] text-zinc-400">{label}</span>
              <div className="h-2 flex-1 rounded-full bg-zinc-800">
                <div className="h-2 rounded-full bg-violet-500/60" style={{ width: ["75%", "48%", "28%"][index] }} />
              </div>
            </div>
          ))}
        </div>
      )}

      {id === "dsa" && (
        <div className="p-3.5 font-mono text-[10px] sm:text-[11px] leading-relaxed flex flex-col justify-between h-[calc(100%-30px)]">
          <div className="space-y-0.5 text-zinc-400">
            <div className="flex items-center gap-1.5 text-zinc-500 mb-1">
              <Terminal size={11} />
              <span>SlidingWindow.java</span>
            </div>
            <p>
              <span className="text-sky-400">int</span> l = 0, maxLen = 0;
            </p>
            <p>
              <span className="text-purple-400">for</span> (<span className="text-sky-400">int</span> r = 0; r &lt; n; r++) {"{"}
            </p>
            <p className="pl-3 text-zinc-300">
              maxLen = Math.max(maxLen, r - l + 1);
            </p>
            <p>{"}"}</p>
          </div>

          <div className="pt-2 border-t border-zinc-900 flex items-center justify-between text-[10px]">
            <span className="text-amber-400">200+ Solved</span>
            <span className="text-zinc-500">O(n) Time • O(1) Space</span>
          </div>
        </div>
      )}
    </div>
  );
}

function TiltProjectCard({ project, index, onSelect }) {
  const cardRef = useRef(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateXRaw = useMotionValue(0);
  const rotateYRaw = useMotionValue(0);

  const rotateX = useSpring(rotateXRaw, { stiffness: 220, damping: 20 });
  const rotateY = useSpring(rotateYRaw, { stiffness: 220, damping: 20 });

  const spotlight = useMotionTemplate`radial-gradient(320px circle at ${mouseX}px ${mouseY}px, rgba(255, 255, 255, 0.14), transparent 75%)`;

  const handleMouseMove = (e) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    mouseX.set(x);
    mouseY.set(y);

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    rotateXRaw.set(((y - centerY) / centerY) * -6);
    rotateYRaw.set(((x - centerX) / centerX) * 6);
  };

  const handleMouseLeave = () => {
    rotateXRaw.set(0);
    rotateYRaw.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      style={{ perspective: 1000 }}
    >
      <motion.div
        ref={cardRef}
        onClick={() => onSelect(project)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="group relative h-full rounded-3xl border border-zinc-800 bg-zinc-950/90 p-6 flex flex-col justify-between overflow-hidden transition-colors hover:border-zinc-600 cursor-pointer"
      >
        {/* Cursor-Following Chrome Spotlight */}
        <motion.div
          style={{ background: spotlight }}
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        />

        <div className="relative z-10">
          {/* Interactive Browser Mockup Preview */}
          <div className="mb-5 transition-transform duration-300 group-hover:scale-[1.015]">
            <ProjectMockup id={project.id} urlLabel={project.urlLabel} />
          </div>

          <div className="flex items-center justify-between gap-2 mb-3">
            <span className="text-[11px] uppercase tracking-[0.2em] text-zinc-500">
              {project.category}
            </span>
            <div className="flex items-center gap-2">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="p-2 rounded-full border border-zinc-800 bg-zinc-900/70 text-zinc-400 hover:text-white hover:border-zinc-600 transition"
                  aria-label={`${project.title} GitHub`}
                >
                  <Code2 size={15} />
                </a>
              )}
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="p-2 rounded-full border border-zinc-800 bg-zinc-900/70 text-zinc-400 hover:text-white hover:border-zinc-600 transition"
                  aria-label={`${project.title} ${project.linkLabel || "Live Link"}`}
                  title={project.linkLabel || "Live Link"}
                >
                  {project.id === "polish-ui" ? (
                    <YoutubeIcon size={19} className="text-red-500" />
                  ) : (
                    <ArrowUpRight size={15} />
                  )}
                </a>
              )}
            </div>
          </div>

          <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            {project.title}
          </h3>
          <p className="mt-2.5 text-sm text-zinc-400 leading-relaxed">
            {project.description}
          </p>
        </div>

        <div className="relative z-10 mt-6 pt-5 border-t border-zinc-900">
          <div className="flex flex-wrap gap-2">
            {project.tech.map((item, i) => (
              <span
                key={i}
                className="text-xs px-3 py-1 rounded-full bg-zinc-900/90 border border-zinc-800 text-zinc-300"
              >
                {item}
              </span>
            ))}
          </div>

          <div className="mt-4 flex items-center gap-1.5 text-xs font-medium text-zinc-400 group-hover:text-white transition-colors">
            <Sparkles size={13} className="text-zinc-500 group-hover:text-white transition-colors" />
            <span>{project.status === "Planned" ? "View Project Plan" : "View Case Study"}</span>
            <ArrowUpRight
              size={14}
              className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
            />
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function CaseStudyDrawer({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div className="fixed inset-0 z-[150] flex justify-end">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/75 backdrop-blur-sm"
          />

          {/* Slide-over Liquid Chrome Drawer */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-xl h-full bg-[#0c0c0e] border-l border-zinc-800/90 shadow-[-20px_0_80px_rgba(0,0,0,0.9)] overflow-y-auto p-6 sm:p-10 flex flex-col justify-between"
          >
            <div>
              {/* Header */}
              <div className="flex items-start justify-between gap-4 pb-6 border-b border-zinc-800/80">
                <div>
                  <div className="flex items-center gap-2.5 mb-2">
                    <span className="text-[11px] uppercase tracking-[0.2em] text-zinc-400">
                      {project.category}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-medium border border-zinc-700 bg-zinc-900 text-zinc-300">
                      {project.status}
                    </span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                    {project.title}
                  </h3>
                </div>

                <button
                  onClick={onClose}
                  aria-label="Close case study"
                  className="p-2 rounded-full border border-zinc-800 bg-zinc-900/80 text-zinc-400 hover:text-white hover:border-zinc-600 transition cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Large UI Preview */}
              <div className="mt-6">
                <ProjectMockup id={project.id} urlLabel={project.urlLabel} large />
              </div>

              {/* Key Metrics */}
              <div className="grid grid-cols-2 gap-3 my-6">
                {project.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-2xl border border-zinc-800/80 bg-zinc-950/90 p-4"
                  >
                    <p className="text-[11px] uppercase tracking-[0.18em] text-zinc-500">
                      {metric.label}
                    </p>
                    <p className="mt-1 text-sm sm:text-base font-semibold text-zinc-100">
                      {metric.value}
                    </p>
                  </div>
                ))}
              </div>

              {/* Problem Statement */}
              <div className="mb-6">
                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-zinc-400 mb-2.5">
                  <Layers size={14} />
                  <span>Problem &amp; Context</span>
                </div>
                <p className="text-sm text-zinc-300 leading-relaxed">
                  {project.problem}
                </p>
              </div>

              {/* Architecture & Highlights */}
              <div className="mb-7">
                <p className="text-xs uppercase tracking-[0.2em] text-zinc-400 mb-3">
                  {project.status === "Planned" ? "Planned Features" : "Engineering Highlights"}
                </p>
                <ul className="space-y-3">
                  {project.highlights.map((point, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-zinc-300 leading-relaxed"
                    >
                      <CheckCircle2
                        size={16}
                        className="mt-0.5 shrink-0 text-zinc-400"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack */}
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-zinc-400 mb-3">
                  Tech Stack
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((item) => (
                    <span
                      key={item}
                      className="text-xs px-3 py-1.5 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer Action Bar */}
            <div className="mt-8 pt-6 border-t border-zinc-800/80 flex flex-wrap gap-3">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-white text-black text-xs font-semibold hover:bg-zinc-200 transition"
                >
                  <Code2 size={15} />
                  View Source Code
                </a>
              )}
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full border border-zinc-700 bg-zinc-900 text-zinc-100 text-xs font-semibold hover:border-zinc-500 transition"
                >
                  {project.id === "polish-ui" ? (
                    <YoutubeIcon size={18} className="text-red-500" />
                  ) : (
                    <ArrowUpRight size={15} />
                  )}
                  {project.linkLabel || "Open Live Profile"}
                </a>
              )}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section className="relative w-full bg-[#0a0a0a] text-white px-6 py-24">
      <div className="max-w-6xl mx-auto">
        <p className="text-xs uppercase tracking-[0.28em] text-zinc-500 mb-3">
          Selected Work
        </p>
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight bg-gradient-to-b from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent mb-4 leading-[1.08]">
          Featured Projects.
        </h2>
        <p className="text-sm text-zinc-400 mb-14 max-w-xl">
          Click any project to inspect the problem statement, architecture
          decisions, and technical highlights.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, idx) => (
            <TiltProjectCard
              key={project.title}
              project={project}
              index={idx}
              onSelect={setSelectedProject}
            />
          ))}
        </div>
      </div>

      <CaseStudyDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}