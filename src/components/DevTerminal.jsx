import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Terminal } from "lucide-react";

const COMMANDS = {
  help: [
    "Available commands:",
    "  whoami    — Quick intro",
    "  skills    — Core tech stack",
    "  projects  — Featured builds",
    "  socials   — GitHub, LeetCode, LinkedIn, X",
    "  clear     — Clear terminal",
  ],
  whoami: [
    "Rajneesh Tiwari — Full-Stack & AI Engineer",
    "B.Tech CS undergraduate building scalable PERN stack apps,",
    "solving Java DSA daily on LeetCode, and livestreaming study sessions.",
  ],
  skills: [
    "Languages : Java, JavaScript, Python, SQL",
    "Frontend  : React, Tailwind CSS, Framer Motion, HTML5/CSS3",
    "Backend   : Node.js, Express.js, PostgreSQL, REST APIs",
    "Core      : DSA, OS, System Design, Git/GitHub",
  ],
  projects: [
    "1. TaskFlow Dashboard — Dynamic JS task manager with real-time stats",
    "2. Onroad Vehicle Breakdown Assistance — Full-stack roadside help platform",
    "3. Java DSA & Algorithm Vault — Pattern-based LeetCode solutions",
  ],
  socials: [
    "GitHub   : https://github.com/RajneeshTiwari001",
    "LeetCode : https://leetcode.com/u/Rajneesh_Tiwari001/",
    "LinkedIn : https://www.linkedin.com/in/rajneeshtiwari-2731b6326/",
    "X        : https://x.com/rajneesht001",
  ],
};

export default function DevTerminal() {
  const [history, setHistory] = useState([
    {
      cmd: "welcome",
      output: [
        "RajneeshOS v1.0.0 — Interactive Portfolio Shell",
        "Type 'help' to see available commands.",
      ],
    },
  ]);
  const [input, setInput] = useState("");
  const terminalBodyRef = useRef(null);

  useEffect(() => {
    const terminal = terminalBodyRef.current;
    if (terminal) {
      terminal.scrollTop = terminal.scrollHeight;
    }
  }, [history]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = input.trim().toLowerCase();
    if (!trimmed) return;

    if (trimmed === "clear") {
      setHistory([]);
      setInput("");
      return;
    }

    const output = COMMANDS[trimmed] || [
      `Command not found: '${trimmed}'. Type 'help' for a list of commands.`,
    ];

    setHistory((prev) => [...prev, { cmd: trimmed, output }]);
    setInput("");
  };

  return (
    <section className="relative w-full bg-[#0a0a0a] text-white px-6 py-24">
      <div className="max-w-4xl mx-auto">
        <p className="text-xs uppercase tracking-[0.25em] text-zinc-500 mb-3">
          Interactive Shell
        </p>
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-10">
          Talk to the Terminal.
        </h2>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="rounded-2xl border border-zinc-800 bg-zinc-950/90 backdrop-blur-xl shadow-[0_24px_80px_rgba(0,0,0,0.8)] overflow-hidden"
        >
          {/* macOS Window Bar */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-800/80 bg-zinc-900/60">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-zinc-700" />
              <span className="w-3 h-3 rounded-full bg-zinc-700" />
              <span className="w-3 h-3 rounded-full bg-zinc-700" />
            </div>
            <div className="flex items-center gap-2 text-xs text-zinc-400 font-mono">
              <Terminal size={13} />
              rajneesh@portfolio:~
            </div>
            <div className="w-12" />
          </div>

          {/* Terminal Body */}
          <div ref={terminalBodyRef} className="p-5 sm:p-6 font-mono text-xs sm:text-sm h-80 overflow-y-auto space-y-4">
            {history.map((entry, idx) => (
              <div key={idx} className="space-y-1">
                {entry.cmd !== "welcome" && (
                  <div className="flex items-center gap-2 text-zinc-300">
                    <span className="text-emerald-400">➜</span>
                    <span className="text-zinc-500">~</span>
                    <span>{entry.cmd}</span>
                  </div>
                )}
                {entry.output.map((line, i) => (
                  <p key={i} className="text-zinc-400 whitespace-pre-wrap pl-5">
                    {line}
                  </p>
                ))}
              </div>
            ))}

            {/* Input Line */}
            <form onSubmit={handleSubmit} className="flex items-center gap-2 pt-1">
              <span className="text-emerald-400">➜</span>
              <span className="text-zinc-500">~</span>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="type 'help' and hit enter..."
                className="w-full bg-transparent text-white placeholder:text-zinc-600 focus:outline-none"
                spellCheck="false"
                autoComplete="off"
              />
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}