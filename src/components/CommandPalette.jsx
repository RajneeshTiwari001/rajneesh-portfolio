import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Home,
  User,
  FolderKanban,
  Cpu,
  Route,
  Mail,
  Copy,
  Check,
  ArrowUpRight,
  Command,
  FileText,
  Download,
  Send,
} from "lucide-react";

const EMAIL = "rajneeshtwr055@gmail.com";

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => {
          const next = !prev;
          if (next) {
            setQuery("");
            setSelectedIndex(0);
          }
          return next;
        });
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Lock background scroll while palette is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const scrollTo = (id) => {
    setOpen(false);
    setQuery("");
    setSelectedIndex(0);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const openLink = (url) => {
    setOpen(false);
    setQuery("");
    setSelectedIndex(0);
    window.open(url, "_blank", "noreferrer");
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => {
        setCopied(false);
        setOpen(false);
        setQuery("");
        setSelectedIndex(0);
      }, 900);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const actions = [
    // Recruiter Quick Actions
    {
      group: "Quick Actions",
      label: "Open Resume (PDF)",
      keywords: "resume pdf hire recruiter internship",
      icon: Download,
      run: () => openLink("/resume.pdf"),
    },
    {
      group: "Quick Actions",
      label: "Open Full CV (PDF)",
      keywords: "cv curriculum vitae pdf",
      icon: FileText,
      run: () => openLink("/cv.pdf"),
    },
    {
      group: "Quick Actions",
      label: copied ? "Email Copied!" : "Copy Email Address",
      keywords: "email mail contact copy",
      icon: copied ? Check : Copy,
      run: copyEmail,
    },
    {
      group: "Quick Actions",
      label: "Send Direct Email",
      keywords: "email mail message hire",
      icon: Send,
      run: () => {
        setOpen(false);
        window.location.href = `mailto:${EMAIL}`;
      },
    },

    // Section Navigation
    { group: "Navigate", label: "Home", keywords: "top hero", icon: Home, run: () => scrollTo("home") },
    { group: "Navigate", label: "About & Stats", keywords: "bio cgpa oci dsa", icon: User, run: () => scrollTo("about") },
    { group: "Navigate", label: "Projects", keywords: "work taskflow breakdown case study", icon: FolderKanban, run: () => scrollTo("projects") },
    { group: "Navigate", label: "Skills", keywords: "tech stack react java node postgres", icon: Cpu, run: () => scrollTo("skills") },
    { group: "Navigate", label: "Journey & Terminal", keywords: "experience timeline terminal", icon: Route, run: () => scrollTo("journey") },
    { group: "Navigate", label: "Contact", keywords: "message form social", icon: Mail, run: () => scrollTo("contact") },

    // Profiles & Links
    {
      group: "Links",
      label: "GitHub Profile",
      keywords: "code repos open source",
      icon: ArrowUpRight,
      run: () => openLink("https://github.com/RajneeshTiwari001"),
    },
    {
      group: "Links",
      label: "LinkedIn Profile",
      keywords: "network recruiter job",
      icon: ArrowUpRight,
      run: () => openLink("https://www.linkedin.com/in/rajneesh-tiwari-2731b6326/"),
    },
    {
      group: "Links",
      label: "LeetCode Profile",
      keywords: "dsa java algorithms coding",
      icon: ArrowUpRight,
      run: () => openLink("https://leetcode.com/u/Rajneesh_Tiwari001/"),
    },
    {
      group: "Links",
      label: "GeeksforGeeks Profile",
      keywords: "gfg dsa java coding",
      icon: ArrowUpRight,
      run: () => openLink("https://www.geeksforgeeks.org/user/rajneeshzj5m/"),
    },
    {
      group: "Links",
      label: "YouTube Study Livestreams",
      keywords: "youtube live stream coding study",
      icon: ArrowUpRight,
      run: () => openLink("https://www.youtube.com/@ObliteratedEngineers"),
    },
    {
      group: "Links",
      label: "X / Twitter",
      keywords: "twitter social updates",
      icon: ArrowUpRight,
      run: () => openLink("https://x.com/rajneesht001"),
    },
  ];

  const q = query.trim().toLowerCase();
  const filtered = actions.filter(
    (item) =>
      item.label.toLowerCase().includes(q) ||
      item.group.toLowerCase().includes(q) ||
      (item.keywords && item.keywords.includes(q))
  );

  const handleInputKeyDown = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (filtered.length > 0) {
        setSelectedIndex((prev) => (prev + 1) % filtered.length);
      }
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (filtered.length > 0) {
        setSelectedIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
      }
    } else if (e.key === "Enter" && filtered[selectedIndex]) {
      e.preventDefault();
      filtered[selectedIndex].run();
    }
  };

  return (
    <>
      {/* Floating Trigger Button (Top-Right) */}
      <button
        onClick={() => {
          setQuery("");
          setSelectedIndex(0);
          setOpen(true);
        }}
        className="fixed top-6 right-6 z-[90] flex items-center gap-2 px-3.5 py-2 rounded-full border border-white/15 bg-zinc-900/70 backdrop-blur-xl text-xs text-zinc-300 hover:text-white hover:border-white/30 transition cursor-pointer shadow-lg"
        aria-label="Open Command Palette"
      >
        <Command size={13} />
        <span className="hidden sm:inline">Search</span>
        <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-[10px] font-mono text-zinc-200">
          ⌘K
        </kbd>
      </button>

      {/* Command Palette Modal */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-[150] bg-black/70 backdrop-blur-sm flex items-start justify-center pt-[15vh] px-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: -12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -12 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-2xl border border-white/15 bg-zinc-950/95 backdrop-blur-2xl shadow-[0_24px_80px_rgba(0,0,0,0.85)] overflow-hidden"
            >
              {/* Search Input */}
              <div className="flex items-center gap-3 px-4 py-3.5 border-b border-zinc-800">
                <Search size={16} className="text-zinc-500" />
                <input
                  type="text"
                  autoFocus
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setSelectedIndex(0);
                  }}
                  onKeyDown={handleInputKeyDown}
                  placeholder="Type a command, e.g. resume, projects, dsa..."
                  className="w-full bg-transparent text-sm text-white placeholder:text-zinc-500 focus:outline-none"
                />
                <kbd className="px-1.5 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-[10px] text-zinc-400 font-mono">
                  ESC
                </kbd>
              </div>

              {/* Action List */}
              <div className="max-h-80 overflow-y-auto p-2">
                {filtered.length === 0 ? (
                  <p className="py-8 text-center text-sm text-zinc-500">
                    No matching commands found.
                  </p>
                ) : (
                  filtered.map((item, idx) => {
                    const Icon = item.icon;
                    const isSelected = idx === selectedIndex;
                    return (
                      <button
                        key={item.label}
                        onClick={item.run}
                        onMouseEnter={() => setSelectedIndex(idx)}
                        className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left text-sm transition cursor-pointer ${
                          isSelected
                            ? "bg-white/10 text-white"
                            : "text-zinc-400 hover:text-white"
                        }`}
                      >
                        <span className="flex items-center gap-3">
                          <Icon
                            size={15}
                            className={isSelected ? "text-white" : "text-zinc-500"}
                          />
                          {item.label}
                        </span>
                        <span className="flex items-center gap-2 text-[11px] text-zinc-500">
                          {item.group}
                          {isSelected && (
                            <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-[10px] text-zinc-200 font-mono">
                              ↵
                            </kbd>
                          )}
                        </span>
                      </button>
                    );
                  })
                )}
              </div>

              {/* Footer Keyboard Hints */}
              <div className="flex items-center justify-between px-4 py-2.5 border-t border-zinc-800/80 bg-zinc-950 text-[11px] text-zinc-500">
                <div className="flex items-center gap-3">
                  <span>↑↓ Navigate</span>
                  <span>↵ Select</span>
                </div>
                <span>⌘K to toggle</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}