import { useEffect, useRef, useState } from "react";
import Matter from "matter-js";

const SKILLS = [
  { label: "Java", bg: "#27272a", border: "#52525b", text: "#fafafa" },
  { label: "JavaScript", bg: "#422006", border: "#a16207", text: "#fef08a" },
  { label: "React", bg: "#083344", border: "#0e7490", text: "#a5f3fc" },
  { label: "Node.js", bg: "#052e16", border: "#15803d", text: "#bbf7d0" },
  { label: "Express.js", bg: "#18181b", border: "#3f3f46", text: "#e4e4e7" },
  { label: "PostgreSQL", bg: "#172554", border: "#1d4ed8", text: "#bfdbfe" },
  { label: "Tailwind CSS", bg: "#082f49", border: "#0284c7", text: "#bae6fd" },
  { label: "Framer Motion", bg: "#3b0764", border: "#7e22ce", text: "#e9d5ff" },
  { label: "DSA", bg: "#451a03", border: "#b45309", text: "#fde68a" },
  { label: "GSAP", bg: "#1a2e05", border: "#4d7c0f", text: "#d9f99d" },
  { label: "Python", bg: "#1e1b4b", border: "#4338ca", text: "#c7d2fe" },
  { label: "Git & GitHub", bg: "#27272a", border: "#52525b", text: "#f4f4f5" },
  { label: "REST APIs", bg: "#1f2937", border: "#4b5563", text: "#f3f4f6" },
  { label: "System Design", bg: "#2e1065", border: "#6d28d9", text: "#ddd6fe" },
];

export default function Skills() {
  const containerRef = useRef(null);
  const pillRefs = useRef([]);
  const [boxWidth, setBoxWidth] = useState(0);

  // Re-initialize physics cleanly whenever container width changes (Desktop <-> Mobile)
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new ResizeObserver((entries) => {
      const nextWidth = Math.round(entries[0].contentRect.width);
      setBoxWidth((prev) => (Math.abs(prev - nextWidth) > 20 ? nextWidth : prev));
    });

    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || boxWidth === 0) return;

    const width = container.clientWidth;
    const height = container.clientHeight;
    if (width === 0 || height === 0) return;

    const { Engine, World, Bodies, Runner, Mouse, MouseConstraint } = Matter;
    const engine = Engine.create({ gravity: { x: 0, y: 0.9 } });
    const world = engine.world;

    // Thick walls to keep all pills strictly inside the box
    const wallThickness = 80;
    const walls = [
      Bodies.rectangle(width / 2, height + wallThickness / 2, width + 160, wallThickness, { isStatic: true }),
      Bodies.rectangle(width / 2, -wallThickness / 2, width + 160, wallThickness, { isStatic: true }),
      Bodies.rectangle(-wallThickness / 2, height / 2, wallThickness, height + 160, { isStatic: true }),
      Bodies.rectangle(width + wallThickness / 2, height / 2, wallThickness, height + 160, { isStatic: true }),
    ];
    World.add(world, walls);

    // Spawn pills safely clamped inside current width
    const bodies = SKILLS.map((skill, idx) => {
      const el = pillRefs.current[idx];
      const pillW = el ? el.offsetWidth : 100;
      const pillH = el ? el.offsetHeight : 38;

      const minX = pillW / 2 + 16;
      const maxX = Math.max(minX + 4, width - pillW / 2 - 16);
      const startX = minX + Math.random() * (maxX - minX);
      const startY = 30 + (idx % 5) * 38;

      return Bodies.rectangle(startX, startY, pillW, pillH, {
        chamfer: { radius: pillH / 2 },
        restitution: 0.45,
        friction: 0.25,
        frictionAir: 0.015,
      });
    });
    World.add(world, bodies);

    // Mouse + Touch drag support
    const mouse = Mouse.create(container);
    const mouseConstraint = MouseConstraint.create(engine, {
      mouse,
      constraint: { stiffness: 0.2, render: { visible: false } },
    });
    mouse.element.removeEventListener("mousewheel", mouse.mousewheel);
    mouse.element.removeEventListener("DOMMouseScroll", mouse.mousewheel);
    World.add(world, mouseConstraint);

    const runner = Runner.create();
    Runner.run(runner, engine);

    let rafId;
    const syncDOM = () => {
      bodies.forEach((body, idx) => {
        const el = pillRefs.current[idx];
        if (!el) return;
        const { x, y } = body.position;
        el.style.transform = `translate3d(${x - el.offsetWidth / 2}px, ${
          y - el.offsetHeight / 2
        }px, 0) rotate(${body.angle}rad)`;
      });
      rafId = requestAnimationFrame(syncDOM);
    };
    rafId = requestAnimationFrame(syncDOM);

    return () => {
      cancelAnimationFrame(rafId);
      Runner.stop(runner);
      World.clear(world, false);
      Engine.clear(engine);
    };
  }, [boxWidth]);

  return (
    <section className="relative w-full bg-[#0a0a0a] text-white px-6 py-24">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-10">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-zinc-500 mb-3">
              Tech Stack
            </p>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight">
              Skills &amp; Tools.
            </h2>
          </div>
          <p className="text-xs text-zinc-500">
            Drag &amp; toss the pills around ↓
          </p>
        </div>

        {/* Gravity Box (Works on both Mobile & Desktop) */}
        <div
          ref={containerRef}
          className="relative w-full h-[380px] md:h-[420px] rounded-3xl border border-zinc-800 bg-zinc-950/90 overflow-hidden select-none cursor-grab active:cursor-grabbing"
        >
          {SKILLS.map((skill, idx) => (
            <div
              key={skill.label}
              ref={(el) => (pillRefs.current[idx] = el)}
              style={{
                backgroundColor: skill.bg,
                borderColor: skill.border,
                color: skill.text,
              }}
              className="absolute top-0 left-0 px-3.5 py-2 md:px-5 md:py-2.5 rounded-full border text-xs md:text-sm font-medium whitespace-nowrap shadow-lg will-change-transform"
            >
              {skill.label}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}