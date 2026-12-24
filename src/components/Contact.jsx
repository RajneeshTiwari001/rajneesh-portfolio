import { useState, useEffect, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useMotionTemplate,
} from "framer-motion";
import {
  Mail,
  Copy,
  Check,
  Download,
  FileText,
  ArrowUpRight,
  Clock,
  Send,
  Code2,
  X,
  Sparkles,
  MapPin,
} from "lucide-react";

const EMAIL = "rajneeshtwr055@gmail.com";
// Apna existing Web3Forms Access Key yahan paste kar dena:
const WEB3FORMS_KEY = "YOUR_WEB3FORMS_ACCESS_KEY";

const GithubIcon = ({ size = 18, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12 0.5C5.37 0.5 0 5.87 0 12.5c0 5.3 3.44 9.8 8.2 11.39.6.11.82-.26.82-.58 0-.29-.01-1.05-.02-2.06-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.25 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.48 5.92.43.37.81 1.1.81 2.22 0 1.6-.01 2.9-.01 3.29 0 .32.22.7.83.58C20.56 22.3 24 17.8 24 12.5 24 5.87 18.63.5 12 .5z" />
  </svg>
);

const YoutubeIcon = ({ size = 18, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M23.5 6.2a3.01 3.01 0 0 0-2.12-2.13C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.38.57A3.01 3.01 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3.01 3.01 0 0 0 2.12 2.13c1.88.57 9.38.57 9.38.57s7.5 0 9.38-.57a3.01 3.01 0 0 0 2.12-2.13A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8zM9.6 15.6V8.4L15.8 12l-6.2 3.6z" />
  </svg>
);

const LinkedinIcon = ({ size = 18, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
  </svg>
);

const InstagramIcon = ({ size = 18, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <path d="M17.5 6.5h.01" />
  </svg>
);

const XIcon = ({ size = 18, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const GH_BLOCKS = [
  1, 3, 2, 4, 2, 1, 3, 4, 3, 2, 4, 3, 1, 2,
  2, 4, 3, 2, 4, 3, 2, 1, 4, 3, 2, 4, 3, 2,
];

function HolographicPass({ timeIST }) {
  const passRef = useRef(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rxRaw = useMotionValue(0);
  const ryRaw = useMotionValue(0);

  const rotateX = useSpring(rxRaw, { stiffness: 180, damping: 18 });
  const rotateY = useSpring(ryRaw, { stiffness: 180, damping: 18 });
  const glare = useMotionTemplate`radial-gradient(240px circle at ${mx}px ${my}px, rgba(255,255,255,0.28), transparent 70%)`;

  const handleMove = (e) => {
    const rect = passRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    mx.set(x);
    my.set(y);
    rxRaw.set(((y - rect.height / 2) / (rect.height / 2)) * -10);
    ryRaw.set(((x - rect.width / 2) / (rect.width / 2)) * 10);
  };

  const handleLeave = () => {
    rxRaw.set(0);
    ryRaw.set(0);
  };

  return (
    <div style={{ perspective: 1000 }} className="w-full max-w-[340px] mx-auto lg:ml-auto">
      <motion.div
        ref={passRef}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="group relative rounded-3xl border border-white/15 bg-gradient-to-br from-zinc-900/95 via-zinc-950 to-black p-6 shadow-[0_30px_80px_rgba(0,0,0,0.9)] overflow-hidden"
      >
        {/* Holographic Mouse Glare */}
        <motion.div
          style={{ background: glare }}
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        />

        {/* Metallic Top Strip */}
        <div className="relative z-10 flex items-center justify-between pb-4 border-b border-white/10">
          <div className="flex items-center gap-2">
            <Sparkles size={14} className="text-zinc-300" />
            <span className="text-[10px] font-mono uppercase tracking-[0.24em] text-zinc-400">
              DEV PASS // 2026
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 text-[10px] font-mono text-emerald-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            ACTIVE
          </span>
        </div>

        {/* Identity Block */}
        <div className="relative z-10 py-5 flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl border border-white/15 bg-zinc-900 overflow-hidden shrink-0">
            <img
              src="/profile.png"
              alt="Rajneesh"
              className="w-full h-full object-cover object-top"
            />
          </div>
          <div>
            <h3 className="text-lg font-bold tracking-tight text-white leading-tight">
              Rajneesh Tiwari
            </h3>
            <p className="text-xs text-zinc-400 mt-0.5">
              Full-Stack (PERN) &amp; Java DSA
            </p>
            <div className="mt-1.5 inline-flex items-center gap-1 text-[10px] font-mono text-zinc-500">
              <MapPin size={10} />
              <span>Delhi, IN</span>
            </div>
          </div>
        </div>

        {/* Telemetry Row */}
        <div className="relative z-10 grid grid-cols-2 gap-2.5 py-3 border-y border-white/10 text-[11px] font-mono">
          <div>
            <p className="text-[9px] text-zinc-500 uppercase">Local Time</p>
            <p className="text-zinc-200 mt-0.5">{timeIST || "IST"}</p>
          </div>
          <div>
            <p className="text-[9px] text-zinc-500 uppercase">Response</p>
            <p className="text-emerald-400 mt-0.5">&lt; 12 Hours</p>
          </div>
        </div>

        {/* Barcode Aesthetic Footer */}
        <div className="relative z-10 pt-4 flex items-center justify-between">
          <div className="flex items-center gap-[3px] h-5 opacity-60">
            {[2, 1, 3, 1, 2, 4, 1, 2, 1, 3, 2, 1, 3, 1, 2, 2, 1].map((w, i) => (
              <span
                key={i}
                style={{ width: `${w * 2}px` }}
                className="h-full bg-zinc-300 rounded-[1px]"
              />
            ))}
          </div>
          <span className="text-[10px] font-mono text-zinc-500">OCI • 200+ DSA</span>
        </div>
      </motion.div>
    </div>
  );
}

export default function Contact() {
  const [timeIST, setTimeIST] = useState("");
  const [copied, setCopied] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle");

  useEffect(() => {
    const updateTime = () => {
      setTimeIST(
        new Date().toLocaleTimeString("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        })
      );
    };
    updateTime();
    const timer = setInterval(updateTime, 15000);
    return () => clearInterval(timer);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `New Portfolio Message from ${formState.name}`,
          ...formState,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setStatus("sent");
        setFormState({ name: "", email: "", message: "" });
        setTimeout(() => {
          setShowForm(false);
          setStatus("idle");
        }, 2000);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section className="relative w-full bg-[#0a0a0a] text-white px-6 pt-24 pb-32 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        {/* ============================================================
            1. SPLIT HERO CTA CARD + 3D HOLOGRAPHIC DEV PASS
           ============================================================ */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl border border-zinc-800/90 bg-zinc-950 p-7 sm:p-11 md:p-14 overflow-hidden shadow-[0_30px_100px_rgba(0,0,0,0.85)]"
        >
          {/* Ambient Chrome Aurora Glow */}
          <div className="pointer-events-none absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full bg-sky-500/[0.08] blur-[120px]" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 w-[380px] h-[380px] rounded-full bg-purple-500/[0.08] blur-[120px]" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Side: Headline + Actions */}
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 text-xs font-medium text-emerald-400">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  Available for SWE Internships
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-500">
                  <Clock size={12} />
                  India • {timeIST || "IST"}
                </span>
              </div>

              <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight bg-gradient-to-b from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent leading-[1.06]">
                Let&apos;s build something meaningful.
              </h2>

              <p className="mt-5 text-sm sm:text-base text-zinc-400 max-w-xl leading-relaxed">
                Open to software engineering internships, PERN stack roles, and
                interesting collaborations. Drop a message or grab my resume below.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  onClick={() => setShowForm((prev) => !prev)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black text-sm font-semibold hover:bg-zinc-200 transition cursor-pointer shadow-[0_0_30px_rgba(255,255,255,0.2)]"
                >
                  {showForm ? <X size={16} /> : <Mail size={16} />}
                  {showForm ? "Close Form" : "Say Hello"}
                </button>

                <button
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-zinc-700/80 bg-zinc-900/80 text-zinc-200 text-sm font-medium hover:border-zinc-500 hover:text-white transition cursor-pointer"
                >
                  {copied ? (
                    <Check size={15} className="text-emerald-400" />
                  ) : (
                    <Copy size={15} />
                  )}
                  {copied ? "Copied!" : "Copy Email"}
                </button>

                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-zinc-700/80 bg-zinc-900/80 text-zinc-200 text-sm font-medium hover:border-zinc-500 hover:text-white transition"
                >
                  <Download size={15} />
                  Resume
                </a>

                <a
                  href="/cv.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-zinc-700/80 bg-zinc-900/80 text-zinc-200 text-sm font-medium hover:border-zinc-500 hover:text-white transition"
                >
                  <FileText size={15} />
                  CV
                </a>
              </div>
            </div>

            {/* Right Side: Interactive 3D Holographic Dev Pass */}
            <div className="lg:col-span-5">
              <HolographicPass timeIST={timeIST} />
            </div>
          </div>

          {/* Expandable Inline Form */}
          <AnimatePresence>
            {showForm && (
              <motion.form
                initial={{ opacity: 0, height: 0, marginTop: 0 }}
                animate={{ opacity: 1, height: "auto", marginTop: 32 }}
                exit={{ opacity: 0, height: 0, marginTop: 0 }}
                transition={{ duration: 0.3 }}
                onSubmit={handleSubmit}
                className="relative z-10 overflow-hidden border-t border-zinc-800/80 pt-7 max-w-2xl"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    required
                    placeholder="Your Name"
                    value={formState.name}
                    onChange={(e) =>
                      setFormState({ ...formState, name: e.target.value })
                    }
                    className="w-full rounded-xl border border-zinc-800 bg-zinc-900/80 px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-zinc-500 focus:outline-none"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Your Email"
                    value={formState.email}
                    onChange={(e) =>
                      setFormState({ ...formState, email: e.target.value })
                    }
                    className="w-full rounded-xl border border-zinc-800 bg-zinc-900/80 px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-zinc-500 focus:outline-none"
                  />
                </div>
                <textarea
                  rows={4}
                  required
                  placeholder="Write your message..."
                  value={formState.message}
                  onChange={(e) =>
                    setFormState({ ...formState, message: e.target.value })
                  }
                  className="mt-4 w-full rounded-xl border border-zinc-800 bg-zinc-900/80 px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-zinc-500 focus:outline-none resize-none"
                />

                <div className="mt-4 flex items-center gap-4">
                  <button
                    type="submit"
                    disabled={status === "sending" || status === "sent"}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white text-black text-sm font-semibold hover:bg-zinc-200 transition cursor-pointer disabled:opacity-60"
                  >
                    <Send size={14} />
                    {status === "sending"
                      ? "Sending..."
                      : status === "sent"
                      ? "Message Sent!"
                      : "Send Message"}
                  </button>
                  {status === "error" && (
                    <span className="text-xs text-red-400">
                      Failed to send. Check your Web3Forms key.
                    </span>
                  )}
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>

        {/* ============================================================
            2. ASYMMETRIC VISUAL SOCIAL BENTO GRID
           ============================================================ */}
        <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-4 mt-6">
          {/* Featured Wide Card 1: GitHub + Mini Contribution Matrix */}
          <a
            href="https://github.com/RajneeshTiwari001"
            target="_blank"
            rel="noreferrer"
            className="group relative md:col-span-3 lg:col-span-6 rounded-3xl border border-zinc-800/90 bg-zinc-950 p-6 flex flex-col justify-between overflow-hidden hover:border-zinc-500 transition-all duration-300"
          >
            <div className="pointer-events-none absolute -right-6 -bottom-6 text-white/[0.03] group-hover:text-white/[0.06] transition-colors">
              <GithubIcon size={140} />
            </div>

            <div className="relative z-10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-white">
                  <GithubIcon size={18} />
                </div>
                <div>
                  <h4 className="text-base font-semibold text-white">GitHub</h4>
                  <p className="text-xs text-zinc-400">@RajneeshTiwari001</p>
                </div>
              </div>
              <ArrowUpRight
                size={18}
                className="text-zinc-500 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
              />
            </div>

            {/* Mini Contribution Graph */}
            <div className="relative z-10 mt-6 grid grid-cols-14 gap-1.5 max-w-[280px]">
              {GH_BLOCKS.map((lvl, i) => (
                <span
                  key={i}
                  className={`h-3 w-3 rounded-[3px] ${
                    lvl === 4
                      ? "bg-emerald-400"
                      : lvl === 3
                      ? "bg-emerald-500/70"
                      : lvl === 2
                      ? "bg-emerald-800/80"
                      : "bg-zinc-900"
                  }`}
                />
              ))}
            </div>

            <p className="relative z-10 mt-5 text-xs text-zinc-400">
              Open Source, PERN Stack builds &amp; Portfolio source code
            </p>
          </a>

          {/* Featured Wide Card 2: YouTube Live Coding */}
          <a
            href="https://www.youtube.com/@ObliteratedEngineers"
            target="_blank"
            rel="noreferrer"
            className="group relative md:col-span-3 lg:col-span-6 rounded-3xl border border-zinc-800/90 bg-zinc-950 p-6 flex flex-col justify-between overflow-hidden hover:border-red-500/50 transition-all duration-300"
          >
            <div className="pointer-events-none absolute -top-12 -right-12 w-48 h-48 rounded-full bg-red-500/10 blur-[70px] group-hover:bg-red-500/20 transition-colors" />
            <div className="pointer-events-none absolute -right-6 -bottom-6 text-red-500/[0.04] group-hover:text-red-500/[0.08] transition-colors">
              <YoutubeIcon size={140} />
            </div>

            <div className="relative z-10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-red-500/10 border border-red-500/25 text-red-400">
                  <YoutubeIcon size={18} />
                </div>
                <div>
                  <h4 className="text-base font-semibold text-white">YouTube</h4>
                  <p className="text-xs text-zinc-400">@ObliteratedEngineers</p>
                </div>
              </div>

              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/25">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                <span className="text-[10px] font-mono font-semibold text-red-400">
                  LIVE DAILY
                </span>
              </div>
            </div>

            {/* Animated Audio Wave Equalizer */}
            <div className="relative z-10 mt-6 flex items-end gap-1.5 h-8">
              {[0.4, 0.85, 0.55, 1, 0.7, 0.9, 0.45, 0.8, 0.6, 0.95, 0.5, 0.75].map(
                (h, i) => (
                  <motion.span
                    key={i}
                    animate={{ scaleY: [0.3, h, 0.3] }}
                    transition={{
                      duration: 0.9 + (i % 4) * 0.18,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    style={{ originY: 1 }}
                    className="w-1.5 h-full rounded-full bg-gradient-to-t from-red-600 to-red-400"
                  />
                )
              )}
            </div>

            <p className="relative z-10 mt-5 text-xs text-zinc-400">
              1–2 hr daily live coding &amp; Java DSA study streams
            </p>
          </a>

          {/* Social brand cards (LeetCode, LinkedIn, X, Instagram) */}
          {[
            {
              name: "LeetCode",
              handle: "@Rajneesh_Tiwari001",
              desc: "200+ Java DSA Solved",
              href: "https://leetcode.com/u/Rajneesh_Tiwari001/",
              icon: Code2,
              accent: "text-amber-400",
              hover: "hover:border-amber-500/50",
            },
            {
              name: "LinkedIn",
              handle: "Rajneesh Tiwari",
              desc: "Connect & Network",
              href: "https://www.linkedin.com/",
              icon: LinkedinIcon,
              accent: "text-sky-400",
              hover: "hover:border-sky-500/50",
            },
            {
              name: "X / Twitter",
              handle: "@rajneesht001",
              desc: "Daily Build Updates",
              href: "https://x.com/rajneesht001",
              icon: XIcon,
              accent: "text-zinc-200",
              hover: "hover:border-zinc-500",
            },
            {
              name: "Instagram",
              handle: "@rajneeshtiwari002",
              desc: "Internship & Coding Journey",
              href: "https://www.instagram.com/rajneeshtiwari002/",
              icon: InstagramIcon,
              accent: "text-pink-400",
              hover: "hover:border-pink-500/50",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.name}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className={`group relative md:col-span-3 lg:col-span-3 rounded-3xl border border-zinc-800/90 bg-zinc-950 p-5 flex flex-col justify-between overflow-hidden transition-all duration-300 ${item.hover}`}
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800">
                    <Icon size={17} className={item.accent} />
                  </div>
                  <ArrowUpRight
                    size={16}
                    className="text-zinc-500 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                  />
                </div>
                <div>
                  <h4 className="text-base font-semibold text-white">
                    {item.name}
                  </h4>
                  <p className="text-xs text-zinc-400 mt-0.5">{item.handle}</p>
                  <p className="text-[11px] text-zinc-500 mt-3 pt-3 border-t border-zinc-900">
                    {item.desc}
                  </p>
                </div>
              </a>
            );
          })}
        </div>

        {/* Footer */}
        <div className="mt-16 text-center text-xs text-zinc-500">
          © 2026 Rajneesh Tiwari. Crafted with React, Tailwind &amp; Framer Motion.
        </div>
      </div>

      {/* Giant Subtle Liquid Chrome Watermark */}
      <div className="pointer-events-none select-none mt-8 text-center overflow-hidden">
        <span className="text-[15vw] font-black uppercase tracking-[-0.05em] leading-none bg-gradient-to-b from-white/[0.06] to-transparent bg-clip-text text-transparent">
          RAJNEESH
        </span>
      </div>
    </section>
  );
}
