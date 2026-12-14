import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  Copy,
  Check,
  Download,
  FileText,
  ArrowUpRight,
  Clock,
  Code2,
  Send,
  X,
} from "lucide-react";
import MagneticButton from "./MagneticButton";

const EMAIL = "rajneeshtwr055@gmail.com";
// Get a free access key at https://web3forms.com (enter your email) and paste it below
const WEB3FORMS_KEY = "4529b24b-09c6-4508-bfc5-e35076c1c3d3";

// Safe Inline Brand Icons
const GithubIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={`w-[18px] h-[18px] ${className}`}>
    <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2c-3.2.7-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.16 1.18a10.9 10.9 0 0 1 5.76 0c2.19-1.49 3.16-1.18 3.16-1.18.62 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
  </svg>
);

const LinkedinIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={`w-[18px] h-[18px] ${className}`}>
    <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm7 0h3.8v1.64h.05c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.58c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.95V21h-4V9Z" />
  </svg>
);

const XIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={`w-[16px] h-[16px] ${className}`}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
  </svg>
);

const YoutubeIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={`w-[18px] h-[18px] ${className}`}>
    <path d="M23.5 6.2a3.02 3.02 0 0 0-2.12-2.14C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.38.56A3.02 3.02 0 0 0 .5 6.2 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.8 3.02 3.02 0 0 0 2.12 2.14c1.88.56 9.38.56 9.38.56s7.5 0 9.38-.56a3.02 3.02 0 0 0 2.12-2.14A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.8ZM9.75 15.5v-7l6 3.5-6 3.5Z" />
  </svg>
);

const socials = [
  {
    label: "GitHub",
    handle: "@RajneeshTiwari001",
    tag: "Open Source & Code",
    href: "https://github.com/RajneeshTiwari001",
    icon: GithubIcon,
    accent: "group-hover:text-white",
  },
  {
    label: "LeetCode",
    handle: "@Rajneesh_Tiwari001",
    tag: "Daily Java DSA",
    href: "https://leetcode.com/u/Rajneesh_Tiwari001/",
    icon: Code2,
    accent: "group-hover:text-amber-400",
  },
  {
    label: "YouTube",
    handle: "@ObliteratedEngineers",
    tag: "Daily 1–2 hr Live Coding",
    href: "https://www.youtube.com/@ObliteratedEngineers",
    icon: YoutubeIcon,
    accent: "group-hover:text-red-500",
    live: true,
  },
  {
    label: "LinkedIn",
    handle: "Rajneesh Tiwari",
    tag: "Connect & Network",
    href: "https://www.linkedin.com/in/rajneesh-tiwari-2731b6326/",
    icon: LinkedinIcon,
    accent: "group-hover:text-sky-400",
  },
  {
    label: "X / Twitter",
    handle: "@rajneesht001",
    tag: "Daily Updates & Links",
    href: "https://x.com/rajneesht001",
    icon: XIcon,
    accent: "group-hover:text-white",
  },
];

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [time, setTime] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [formState, setFormState] = useState("idle"); // idle | sending | sent | error
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [mousePos, setMousePos] = useState({ x: 50, y: 0 });

  useEffect(() => {
    const updateClock = () => {
      const now = new Date().toLocaleTimeString("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      });
      setTime(now);
    };
    updateClock();
    const timer = setInterval(updateClock, 1000 * 30);
    return () => clearInterval(timer);
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const handleCardMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePos({ x, y });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Fallback to mailto if Web3Forms key hasn't been configured yet
    if (!WEB3FORMS_KEY) {
      const subject = encodeURIComponent(`Portfolio Inquiry from ${formData.name}`);
      const body = encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
      );
      window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
      return;
    }

    setFormState("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `New Portfolio Message from ${formData.name}`,
          ...formData,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setFormState("sent");
        setFormData({ name: "", email: "", message: "" });
        setTimeout(() => {
          setFormState("idle");
          setShowForm(false);
        }, 2500);
      } else {
        setFormState("error");
      }
    } catch {
      setFormState("error");
    }
  };

  return (
    <footer className="relative w-full bg-[#0a0a0a] text-white px-6 pt-20 pb-36 overflow-hidden">
      <div className="max-w-5xl mx-auto">
        {/* Main Liquid Chrome Glass Card */}
        <motion.div
          onMouseMove={handleCardMouseMove}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl border border-zinc-800/80 bg-zinc-950/80 backdrop-blur-xl p-8 sm:p-12 md:p-16 overflow-hidden shadow-[0_30px_100px_rgba(0,0,0,0.8)]"
        >
          {/* Interactive Cursor Chrome Spotlight */}
          <div
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{
              background: `radial-gradient(600px circle at ${mousePos.x}% ${mousePos.y}%, rgba(255, 255, 255, 0.06), transparent 45%)`,
            }}
          />

          {/* Top Status Row */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 mb-8">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 text-xs text-emerald-400">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              Available for SWE Internships
            </div>

            {time && (
              <div className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-400">
                <Clock size={13} />
                India • {time} IST
              </div>
            )}
          </div>

          {/* Heading */}
          <div className="relative z-10">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.08] bg-gradient-to-b from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent">
              Let&apos;s build something meaningful.
            </h2>
            <p className="mt-4 text-sm sm:text-base text-zinc-400 max-w-xl leading-relaxed">
              Open to software engineering internships, PERN stack roles, and
              interesting collaborations. Drop a message or grab my resume below.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="relative z-10 mt-9 grid grid-cols-2 sm:flex sm:flex-wrap gap-3">
            <MagneticButton
              onClick={() => setShowForm((prev) => !prev)}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white text-black font-medium text-sm hover:bg-zinc-200 transition cursor-pointer"
            >
              {showForm ? <X size={16} /> : <Mail size={16} />}
              {showForm ? "Close Form" : "Say Hello"}
            </MagneticButton>

            <MagneticButton
              onClick={copyEmail}
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full border border-zinc-800 bg-zinc-900/80 text-zinc-200 font-medium text-sm hover:border-zinc-600 transition cursor-pointer"
            >
              {copied ? (
                <Check size={16} className="text-emerald-400" />
              ) : (
                <Copy size={16} />
              )}
              {copied ? "Copied!" : "Copy Email"}
            </MagneticButton>

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full border border-zinc-800 bg-zinc-900/80 text-zinc-200 font-medium text-sm hover:border-zinc-600 transition"
            >
              <Download size={16} />
              Resume
            </a>

            <a
              href="/cv.pdf"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full border border-zinc-800 bg-zinc-900/80 text-zinc-200 font-medium text-sm hover:border-zinc-600 transition"
            >
              <FileText size={16} />
              CV
            </a>
          </div>

          {/* Expandable Inline Contact Form */}
          <AnimatePresence>
            {showForm && (
              <motion.form
                onSubmit={handleSubmit}
                initial={{ opacity: 0, height: 0, marginTop: 0 }}
                animate={{ opacity: 1, height: "auto", marginTop: 28 }}
                exit={{ opacity: 0, height: 0, marginTop: 0 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10 overflow-hidden border-t border-zinc-800/80 pt-6"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full rounded-xl border border-zinc-800 bg-zinc-900/70 px-4 py-3 text-sm text-white placeholder-zinc-500 focus:border-zinc-500 focus:outline-none transition"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Your Email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full rounded-xl border border-zinc-800 bg-zinc-900/70 px-4 py-3 text-sm text-white placeholder-zinc-500 focus:border-zinc-500 focus:outline-none transition"
                  />
                </div>
                <textarea
                  rows={3}
                  required
                  placeholder="Tell me about the role, project, or idea..."
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="mt-3 w-full rounded-xl border border-zinc-800 bg-zinc-900/70 px-4 py-3 text-sm text-white placeholder-zinc-500 focus:border-zinc-500 focus:outline-none transition resize-none"
                />
                <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                  <p className="text-xs text-zinc-500">
                    Or email directly at{" "}
                    <a
                      href={`mailto:${EMAIL}`}
                      className="text-zinc-300 underline underline-offset-2 hover:text-white"
                    >
                      {EMAIL}
                    </a>
                  </p>
                  <button
                    type="submit"
                    disabled={formState === "sending" || formState === "sent"}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-black text-xs font-semibold hover:bg-zinc-200 disabled:opacity-60 transition cursor-pointer"
                  >
                    {formState === "sent" ? (
                      <>
                        <Check size={14} className="text-emerald-600" />
                        Message Sent!
                      </>
                    ) : formState === "sending" ? (
                      "Sending..."
                    ) : (
                      <>
                        <Send size={14} />
                        Send Message
                      </>
                    )}
                  </button>
                </div>
                {formState === "error" && (
                  <p className="mt-2 text-xs text-red-400">
                    Something went wrong. Please try again or email directly.
                  </p>
                )}
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>

        {/* 5-Card Bento Social Grid */}
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
          {socials.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="group relative rounded-2xl border border-zinc-800/80 bg-zinc-950/70 p-4 hover:border-zinc-600 hover:bg-zinc-900/70 transition-all duration-300 flex flex-col justify-between gap-4"
              >
                <div className="flex items-center justify-between">
                  <div className="p-2.5 rounded-xl border border-zinc-800 bg-zinc-900/90 text-zinc-400 transition-colors duration-300">
                    <Icon size={18} className={item.accent} />
                  </div>

                  {item.live ? (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-red-500/10 border border-red-500/20 text-[10px] font-medium text-red-400">
                      <span className="h-1.5 w-1.5 rounded-full bg-red-500 animate-pulse" />
                      LIVE
                    </span>
                  ) : (
                    <ArrowUpRight
                      size={16}
                      className="text-zinc-600 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300"
                    />
                  )}
                </div>

                <div>
                  <p className="text-sm font-semibold text-zinc-100">
                    {item.label}
                  </p>
                  <p className="text-xs text-zinc-500 mt-0.5 truncate">
                    {item.handle}
                  </p>
                  <p className="text-[11px] text-zinc-400 mt-2 pt-2 border-t border-zinc-900">
                    {item.tag}
                  </p>
                </div>
              </motion.a>
            );
          })}
        </div>

        {/* Copyright Row */}
        <div className="mt-10 text-center">
          <p className="text-xs text-zinc-500">
            © 2026 Rajneesh Tiwari. Crafted with React, Tailwind &amp; Framer Motion.
          </p>
        </div>

        {/* Giant Subtle Chrome Watermark */}
        <div className="mt-10 select-none pointer-events-none text-center overflow-hidden">
          <p className="text-[14vw] sm:text-[11vw] lg:text-[120px] font-bold tracking-tighter leading-none bg-gradient-to-b from-zinc-800/70 via-zinc-900/40 to-transparent bg-clip-text text-transparent">
            RAJNEESH
          </p>
        </div>
      </div>
    </footer>
  );
}