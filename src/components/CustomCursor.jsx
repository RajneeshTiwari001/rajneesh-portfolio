import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [isPointer, setIsPointer] = useState(false);

  useEffect(() => {
    const move = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
      const target = e.target;
      setIsPointer(
        window.getComputedStyle(target).cursor === "pointer" ||
          target.tagName === "A" ||
          target.tagName === "BUTTON"
      );
    };

    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <div className="hidden md:block pointer-events-none fixed inset-0 z-[100]">
      {/* Soft Background Spotlight Glow */}
      <div
        className="fixed inset-0 transition-opacity duration-300"
        style={{
          background: `radial-gradient(500px circle at ${pos.x}px ${pos.y}px, rgba(255,255,255,0.06), transparent 80%)`,
        }}
      />

      {/* Smooth Following Ring */}
      <motion.div
        animate={{
          x: pos.x - (isPointer ? 22 : 14),
          y: pos.y - (isPointer ? 22 : 14),
          width: isPointer ? 44 : 28,
          height: isPointer ? 44 : 28,
        }}
        transition={{ type: "spring", stiffness: 350, damping: 28, mass: 0.5 }}
        className="fixed top-0 left-0 rounded-full border border-white/40 bg-white/5 backdrop-blur-[1px]"
      />
    </div>
  );
}