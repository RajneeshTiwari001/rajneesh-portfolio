import { useEffect, useRef, useState } from "react";
import Matter from "matter-js";
import { RotateCcw, Sparkles, Zap } from "lucide-react";
import { playClickSound } from "../utils/soundEngine";

const SKILLS = [
  // Core Stack (Large Orbs)
  { label: "Java", tag: "DSA", size: "lg", accent: "#f59e0b" },
  { label: "React", tag: "UI", size: "lg", accent: "#38bdf8" },
  { label: "Node.js", tag: "Backend", size: "lg", accent: "#4ade80" },
  { label: "PostgreSQL", tag: "DB", size: "lg", accent: "#60a5fa" },
  { label: "JavaScript", tag: "ES6+", size: "lg", accent: "#facc15" },

  // Frameworks & Engineering (Medium Orbs)
  { label: "Express.js", tag: "API", size: "md", accent: "#d4d4d8" },
  { label: "Tailwind", tag: "CSS", size: "md", accent: "#22d3ee" },
  { label: "GSAP", tag: "Motion", size: "md", accent: "#a3e635" },
  { label: "Framer", tag: "Motion", size: "md", accent: "#c084fc" },
  { label: "Oracle Cloud", tag: "OCI", size: "md", accent: "#f87171" },
  { label: "DSA", tag: "200+", size: "md", accent: "#fbbf24" },

  // Tools & Foundations (Small Orbs)
  { label: "Python", tag: "Lang", size: "sm", accent: "#818cf8" },
  { label: "Git & GitHub", tag: "VCS", size: "sm", accent: "#e4e4e7" },
  { label: "REST APIs", tag: "HTTP", size: "sm", accent: "#94a3b8" },
  { label: "System Design", tag: "Arch", size: "sm", accent: "#a78bfa" },
];

const getRadius = (size, isMobile) => {
  if (isMobile) {
    return size === "lg" ? 42 : size === "md" ? 36 : 31;
  }
  return size === "lg" ? 56 : size === "md" ? 48 : 41;
};

export default function Skills() {
  const sectionRef = useRef(null);
  const containerRef = useRef(null);
  const orbRefs = useRef([]);
  const engineRef = useRef(null);
  const bodiesRef = useRef([]);

  const [boxWidth, setBoxWidth] = useState(0);
  const [inView, setInView] = useState(false);
  const [zeroG, setZeroG] = useState(false);
  const [dropKey, setDropKey] = useState(0);

  const isMobile = boxWidth > 0 && boxWidth < 640;

  // Trigger physics drop only when user scrolls to this section
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  // Track responsive container width
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new ResizeObserver((entries) => {
      const nextWidth = Math.round(entries[0].contentRect.width);
      setBoxWidth((prev) => (Math.abs(prev - nextWidth) > 24 ? nextWidth : prev));
    });

    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  // Toggle gravity smoothly without resetting orb positions
  useEffect(() => {
    if (!engineRef.current) return;
    engineRef.current.gravity.y = zeroG ? 0 : 1.05;

    if (zeroG) {
      bodiesRef.current.forEach((body) => {
        Matter.Body.setVelocity(body, {
          x: (Math.random() - 0.5) * 3.5,
          y: (Math.random() - 0.5) * 3.5,
        });
      });
    }
  }, [zeroG]);

  // Initialize Matter.js circular physics world
  useEffect(() => {
    const container = containerRef.current;
    if (!container || boxWidth === 0 || !inView) return;

    const width = container.clientWidth;
    const height = container.clientHeight;
    if (width === 0 || height === 0) return;

    const { Engine, World, Bodies, Runner, Mouse, MouseConstraint, Events } = Matter;
    const engine = Engine.create({
      gravity: { x: 0, y: zeroG ? 0 : 1.05 },
    });
    engineRef.current = engine;
    const world = engine.world;

    // Thick invisible boundaries
    const wall = 100;
    const walls = [
      Bodies.rectangle(width / 2, height + wall / 2, width + 200, wall, {
        isStatic: true,
        restitution: 0.6,
      }),
      Bodies.rectangle(width / 2, -wall / 2 - 220, width + 200, wall, {
        isStatic: true,
      }),
      Bodies.rectangle(-wall / 2, height / 2, wall, height + 500, {
        isStatic: true,
        restitution: 0.6,
      }),
      Bodies.rectangle(width + wall / 2, height / 2, wall, height + 500, {
        isStatic: true,
        restitution: 0.6,
      }),
    ];
    World.add(world, walls);

    // Create circular physics bodies dropping from staggered heights
    const bodies = SKILLS.map((skill, idx) => {
      const r = getRadius(skill.size, isMobile);
      const minX = r + 16;
      const maxX = Math.max(minX + 4, width - r - 16);
      const startX = minX + Math.random() * (maxX - minX);
      const startY = -40 - idx * 28;

      return Bodies.circle(startX, startY, r, {
        restitution: 0.68,
        friction: 0.12,
        frictionAir: 0.012,
        density: 0.002,
      });
    });

    bodiesRef.current = bodies;
    World.add(world, bodies);

    // Close ceiling shortly after orbs fall inside so they can't be tossed out
    const ceilingTimer = setTimeout(() => {
      const topWall = Bodies.rectangle(width / 2, -wall / 2, width + 200, wall, {
        isStatic: true,
        restitution: 0.6,
      });
      World.add(world, topWall);
    }, 1600);

    // Mouse & Touch drag support without blocking Lenis page scroll
    const mouse = Mouse.create(container);
    const mouseConstraint = MouseConstraint.create(engine, {
      mouse,
      constraint: { stiffness: 0.22, render: { visible: false } },
    });
    mouse.element.removeEventListener("wheel", mouse.mousewheel);
    mouse.element.removeEventListener("mousewheel", mouse.mousewheel);
    mouse.element.removeEventListener("DOMMouseScroll", mouse.mousewheel);
    World.add(world, mouseConstraint);

    const runner = Runner.create();
    Runner.run(runner, engine);

    // Soft mechanical tap when orbs collide (only plays if sound is enabled)
    let lastOrbSound = 0;
    const handleCollision = (event) => {
      const now = performance.now();
      if (now - lastOrbSound < 55) return;

      let maxSpeed = 0;
      event.pairs.forEach(({ bodyA, bodyB }) => {
        const relSpeed = Math.hypot(
          bodyA.velocity.x - bodyB.velocity.x,
          bodyA.velocity.y - bodyB.velocity.y
        );
        if (relSpeed > maxSpeed) maxSpeed = relSpeed;
      });

      if (maxSpeed > 1.4) {
        lastOrbSound = now;
        playClickSound("orb", Math.min(1.3, maxSpeed / 8));
      }
    };
    Events.on(engine, "collisionStart", handleCollision);

    let rafId;
    const syncDOM = () => {
      bodies.forEach((body, idx) => {
        const el = orbRefs.current[idx];
        if (!el) return;
        const r = body.circleRadius;
        const { x, y } = body.position;
        el.style.transform = `translate3d(${x - r}px, ${y - r}px, 0) rotate(${body.angle}rad)`;
      });
      rafId = requestAnimationFrame(syncDOM);
    };
    rafId = requestAnimationFrame(syncDOM);

    return () => {
      clearTimeout(ceilingTimer);
      cancelAnimationFrame(rafId);
      Events.off(engine, "collisionStart", handleCollision);
      Runner.stop(runner);
      World.clear(world, false);
      Engine.clear(engine);
      engineRef.current = null;
      bodiesRef.current = [];
    };
  }, [boxWidth, inView, dropKey, isMobile]);

  const handleShake = () => {
    playClickSound("tap");
    bodiesRef.current.forEach((body) => {
      Matter.Body.setVelocity(body, {
        x: (Math.random() - 0.5) * 16,
        y: -(8 + Math.random() * 12),
      });
    });
  };

  const handleReset = () => {
    playClickSound("tap");
    setZeroG(false);
    setDropKey((k) => k + 1);
  };

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-[#0a0a0a] text-white px-6 py-24"
    >
      <div className="max-w-6xl mx-auto">
        {/* Editorial Header + Interactive Physics Controls */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-zinc-500 mb-3">
              Tech Stack
            </p>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight bg-gradient-to-b from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent leading-[1.08]">
              The stack, in your hands.
            </h2>
            <p className="mt-3 text-sm text-zinc-400">
              Grab, toss, or bounce any orb—real Matter.js physics.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={() => {
                playClickSound("tap");
                setZeroG((prev) => !prev);
              }}
              onMouseEnter={() => playClickSound("hover")}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full border text-xs font-medium transition cursor-pointer ${
                zeroG
                  ? "border-white bg-white text-black"
                  : "border-zinc-800 bg-zinc-900/80 text-zinc-300 hover:border-zinc-600 hover:text-white"
              }`}
            >
              <Sparkles size={13} />
              {zeroG ? "Zero-G Active" : "Zero-G Mode"}
            </button>

            <button
              onClick={handleShake}
              onMouseEnter={() => playClickSound("hover")}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-zinc-800 bg-zinc-900/80 text-xs font-medium text-zinc-300 hover:border-zinc-600 hover:text-white transition cursor-pointer"
            >
              <Zap size={13} />
              Shake
            </button>

            <button
              onClick={handleReset}
              onMouseEnter={() => playClickSound("hover")}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-zinc-800 bg-zinc-900/80 text-xs font-medium text-zinc-300 hover:border-zinc-600 hover:text-white transition cursor-pointer"
            >
              <RotateCcw size={13} />
              Drop Again
            </button>
          </div>
        </div>

        {/* Liquid Chrome Physics Arena */}
        <div
          ref={containerRef}
          className="relative w-full h-[440px] md:h-[500px] rounded-3xl border border-zinc-800/90 bg-zinc-950/90 overflow-hidden select-none cursor-grab active:cursor-grabbing shadow-[0_30px_100px_rgba(0,0,0,0.85)]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 50% 0%, rgba(255,255,255,0.06), transparent 55%), radial-gradient(rgba(255,255,255,0.06) 1px, transparent 1px)",
            backgroundSize: "100% 100%, 28px 28px",
          }}
        >
          {/* Subtle Watermark inside Arena */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <span className="text-5xl sm:text-7xl md:text-8xl font-bold tracking-tighter text-white/[0.025] uppercase">
              {zeroG ? "Zero Gravity" : "Play With Stack"}
            </span>
          </div>

          {SKILLS.map((skill, idx) => {
            const r = getRadius(skill.size, isMobile);
            const diameter = r * 2;
            return (
              <div
                key={skill.label}
                ref={(el) => (orbRefs.current[idx] = el)}
                style={{
                  width: `${diameter}px`,
                  height: `${diameter}px`,
                  background: `radial-gradient(circle at 30% 25%, rgba(255,255,255,0.16) 0%, rgba(24,24,27,0.95) 55%, rgba(9,9,11,0.98) 100%)`,
                  boxShadow: `inset 0 1px 1px rgba(255,255,255,0.28), 0 12px 30px rgba(0,0,0,0.65), 0 0 24px ${skill.accent}18`,
                  borderColor: `${skill.accent}55`,
                  transform: "translate3d(-999px, -999px, 0)",
                }}
                className="absolute top-0 left-0 rounded-full border flex flex-col items-center justify-center text-center px-2 will-change-transform"
              >
                <span
                  style={{ backgroundColor: skill.accent }}
                  className="w-1.5 h-1.5 rounded-full mb-1 opacity-90"
                />
                <span className="text-[11px] sm:text-xs md:text-[13px] font-semibold text-zinc-100 leading-tight">
                  {skill.label}
                </span>
                <span className="text-[9px] uppercase tracking-[0.16em] text-zinc-400 mt-0.5">
                  {skill.tag}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
