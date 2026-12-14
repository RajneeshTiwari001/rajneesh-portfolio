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
} from "lucide-react";

const projects = [
  {
    title: "TaskFlow Dashboard",
    category: "Frontend Web App",
    status: "Open Source",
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
    title: "Onroad Vehicle Breakdown Assistance",
    category: "Full-Stack Mini Project",
    status: "PERN Stack Build",
    description:
      "Web platform connecting stranded drivers with nearby mechanics and emergency roadside support, featuring service tracking and quick request workflows.",
    tech: ["React", "Node.js", "Express", "PostgreSQL"],
    github: "https://github.com/RajneeshTiwari001",
    live: "",
    problem:
      "Stranded motorists often struggle to locate verified roadside mechanics quickly. This platform streamlines emergency dispatch by pairing a responsive React client with a relational PostgreSQL backend.",
    highlights: [
      "Designed RESTful API endpoints in Node.js & Express for breakdown request creation, mechanic assignment, and status tracking.",
      "Modeled normalized PostgreSQL tables for users, mechanics, and active service requests to ensure reliable transactional updates.",
      "Built responsive React workflows tailored for low-friction emergency reporting on mobile screens.",
    ],
    metrics: [
      { label: "Stack", value: "PERN Full-Stack" },
      { label: "Role", value: "Full-Stack Developer" },
    ],
  },
  {
    title: "Java DSA & Algorithm Vault",
    category: "Daily Problem Solving",
    status: "Active Daily",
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
];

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

    rotateXRaw.set(((y - centerY) / centerY) * -8);
    rotateYRaw.set(((x - centerX) / centerX) * 8);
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
        className="group relative h-full rounded-3xl border border-zinc-800 bg-zinc-950/90 p-7 flex flex-col justify-between overflow-hidden transition-colors hover:border-zinc-600 cursor-pointer"
      >
        {/* Cursor-Following Chrome Spotlight */}
        <motion.div
          style={{ background: spotlight }}
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        />

        <div className="relative z-10">
          <div className="flex items-center justify-between gap-2 mb-4">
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
                  aria-label={`${project.title} Live Link`}
                >
                  <ArrowUpRight size={15} />
                </a>
              )}
            </div>
          </div>

          <h3 className="text-2xl font-bold text-white tracking-tight">
            {project.title}
          </h3>
          <p className="mt-3 text-sm text-zinc-400 leading-relaxed">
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
            <span>View Case Study</span>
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
                  Engineering Highlights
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
                  <ArrowUpRight size={15} />
                  Open Live Profile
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
        <p className="text-xs uppercase tracking-[0.25em] text-zinc-500 mb-3">
          Selected Work
        </p>
        <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-4">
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