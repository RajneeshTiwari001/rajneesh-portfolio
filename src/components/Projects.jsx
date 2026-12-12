import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionTemplate,
} from "framer-motion";
import { ArrowUpRight, Code2 } from "lucide-react";

const projects = [
  {
    title: "TaskFlow Dashboard",
    category: "Frontend Web App",
    description:
      "Interactive task management dashboard with dynamic DOM task creation, status cycling (Pending, In Progress, Completed), deletion, and real-time summary counters.",
    tech: ["JavaScript", "HTML5", "CSS3", "DOM API"],
    github: "https://github.com/RajneeshTiwari001",
    live: "#",
  },
  {
    title: "Onroad Vehicle Breakdown Assistance",
    category: "Full-Stack Mini Project",
    description:
      "Web platform connecting stranded drivers with nearby mechanics and emergency roadside support, featuring service tracking and quick request workflows.",
    tech: ["React", "Node.js", "Express", "PostgreSQL"],
    github: "https://github.com/RajneeshTiwari001",
    live: "#",
  },
  {
    title: "Java DSA & Algorithm Vault",
    category: "Daily Problem Solving",
    description:
      "Structured Java implementations of core patterns—Two Pointers, Sliding Window, Prefix Sum, Merge Intervals, BFS/DFS, and sorting algorithms.",
    tech: ["Java", "DSA", "LeetCode", "Algorithms"],
    github: "https://github.com/RajneeshTiwari001",
    live: "https://leetcode.com/u/Rajneesh_Tiwari001/",
  },
];

function TiltProjectCard({ project, index }) {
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
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="group relative h-full rounded-3xl border border-zinc-800 bg-zinc-950/90 p-7 flex flex-col justify-between overflow-hidden transition-colors hover:border-zinc-600"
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
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-full border border-zinc-800 bg-zinc-900/70 text-zinc-400 hover:text-white hover:border-zinc-600 transition"
                aria-label={`${project.title} GitHub`}
              >
                <Code2 size={15} />
              </a>
              {project.live !== "#" && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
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

        <div className="relative z-10 flex flex-wrap gap-2 mt-6 pt-5 border-t border-zinc-900">
          {project.tech.map((item, i) => (
            <span
              key={i}
              className="text-xs px-3 py-1 rounded-full bg-zinc-900/90 border border-zinc-800 text-zinc-300"
            >
              {item}
            </span>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section className="relative w-full bg-[#0a0a0a] text-white px-6 py-24">
      <div className="max-w-6xl mx-auto">
        <p className="text-xs uppercase tracking-[0.25em] text-zinc-500 mb-3">
          Selected Work
        </p>
        <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-14">
          Featured Projects.
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, idx) => (
            <TiltProjectCard key={project.title} project={project} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}