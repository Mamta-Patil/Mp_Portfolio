"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import {
  ArrowRight,
  Sparkles,
  GitBranch,
  Zap,
  Shield,
  ExternalLink,
  Terminal,
} from "lucide-react";

/* ─── Typewriter Hook ─────────────────────────────────────────────────────── */
function useTypewriter(words: string[], speed = 90, pause = 1800) {
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex % words.length];
    const timeout = setTimeout(
      () => {
        if (!deleting) {
          setText(current.slice(0, text.length + 1));
          if (text.length + 1 === current.length) {
            setTimeout(() => setDeleting(true), pause);
          }
        } else {
          setText(current.slice(0, text.length - 1));
          if (text.length === 0) {
            setDeleting(false);
            setWordIndex((i) => i + 1);
          }
        }
      },
      deleting ? speed / 2 : speed
    );
    return () => clearTimeout(timeout);
  }, [text, deleting, wordIndex, words, speed, pause]);

  return text;
}

/* ─── Code Lines ──────────────────────────────────────────────────────────── */
const codeLines = [
  { tokens: [{ c: "text-violet-400", t: "const" }, { c: "text-white", t: " " }, { c: "text-blue-300", t: "Developer" }, { c: "text-white", t: " = () => {" }] },
  { tokens: [{ c: "text-white", t: "  " }, { c: "text-violet-400", t: "const" }, { c: "text-white", t: " skills = [" }] },
  { tokens: [{ c: "text-emerald-400", t: "    'Next.js'" }, { c: "text-white", t: ", " }, { c: "text-emerald-400", t: "'TypeScript'" }] },
  { tokens: [{ c: "text-emerald-400", t: "    'PostgreSQL'" }, { c: "text-white", t: ", " }, { c: "text-emerald-400", t: "'tRPC'" }] },
  { tokens: [{ c: "text-white", t: "  ];" }] },
  { tokens: [{ c: "text-violet-400", t: "  return" }, { c: "text-white", t: " (" }] },
  { tokens: [{ c: "text-white", t: "    <" }, { c: "text-cyan-400", t: "Portfolio" }] },
  { tokens: [{ c: "text-sky-300", t: "      name" }, { c: "text-white", t: '=' }, { c: "text-amber-300", t: '"Mamta Patil"' }] },
  { tokens: [{ c: "text-sky-300", t: "      role" }, { c: "text-white", t: '=' }, { c: "text-amber-300", t: '"Full Stack"' }] },
  { tokens: [{ c: "text-sky-300", t: "      open" }, { c: "text-white", t: '=' }, { c: "text-violet-400", t: "{true}" }] },
  { tokens: [{ c: "text-white", t: "    />" }] },
  { tokens: [{ c: "text-white", t: "  );" }] },
  { tokens: [{ c: "text-white", t: "};" }] },
];

/* ─── Floating Badge ──────────────────────────────────────────────────────── */
function FloatingBadge({
  icon: Icon,
  label,
  value,
  color,
  delay,
  className,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
  color: string;
  delay: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1, y: [0, -8, 0] }}
      transition={{
        opacity: { delay, duration: 0.5 },
        scale: { delay, duration: 0.5 },
        y: { delay: delay + 0.5, duration: 3 + delay * 0.5, repeat: Infinity, ease: "easeInOut" },
      }}
      className={`glass-card absolute flex items-center gap-3 px-4 py-3 rounded-2xl shadow-2xl z-20 ${className}`}
    >
      <div className={`p-2 rounded-xl ${color} bg-opacity-15`}>
        <Icon className={`w-4 h-4 ${color.replace("bg-", "text-")}`} />
      </div>
      <div>
        <p className="text-white font-bold text-sm leading-none">{value}</p>
        <p className="text-zinc-500 text-[10px] mt-0.5 font-medium tracking-wide">{label}</p>
      </div>
    </motion.div>
  );
}

/* ─── Animated Code Window ────────────────────────────────────────────────── */
function CodeWindow() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [visibleLines, setVisibleLines] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let i = 0;
    const interval = setInterval(() => {
      i++;
      setVisibleLines(i);
      if (i >= codeLines.length) clearInterval(interval);
    }, 100);
    return () => clearInterval(interval);
  }, [inView]);

  return (
    <div
      ref={ref}
      className="w-full glass-card rounded-2xl overflow-hidden shadow-[0_0_80px_rgba(99,102,241,0.15)] border-indigo-500/10"
    >
      {/* Window chrome */}
      <div className="flex items-center justify-between px-4 py-3 bg-white/[0.025] border-b border-white/[0.06]">
        <div className="flex gap-2 items-center">
          <div className="w-3 h-3 rounded-full bg-red-500/70 hover:bg-red-500 transition-colors" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/70 hover:bg-yellow-500 transition-colors" />
          <div className="w-3 h-3 rounded-full bg-green-500/70 hover:bg-green-500 transition-colors" />
        </div>
        <div className="flex items-center gap-1.5 px-3 py-1 rounded-md bg-white/5 border border-white/8">
          <Terminal className="w-3 h-3 text-zinc-400" />
          <span className="text-[11px] font-mono text-zinc-400">portfolio.tsx</span>
        </div>
        <div className="flex items-center gap-1.5 text-[10px] font-semibold text-emerald-400 tracking-wide">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          LIVE
        </div>
      </div>

      {/* Code body */}
      <div className="p-5 font-mono text-[12.5px] leading-6 overflow-x-auto">
        <div className="flex gap-4">
          {/* Line numbers */}
          <div className="select-none text-right shrink-0 space-y-0">
            {codeLines.map((_, i) => (
              <div key={i} className={`transition-all duration-300 ${i < visibleLines ? "text-zinc-600 opacity-100" : "opacity-0"}`}>
                {String(i + 1).padStart(2, "0")}
              </div>
            ))}
          </div>
          {/* Code tokens */}
          <div>
            {codeLines.map((line, i) => (
              <div
                key={i}
                className={`transition-all duration-300 ${i < visibleLines ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-2"}`}
                style={{ transitionDelay: `${i * 30}ms` }}
              >
                {line.tokens.map((token, j) => (
                  <span key={j} className={token.c}>{token.t}</span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Status bar */}
      <div className="flex items-center justify-between px-5 py-2 bg-indigo-600/10 border-t border-indigo-500/10">
        <div className="flex items-center gap-2 text-[10px] text-indigo-400 font-mono">
          <GitBranch className="w-3 h-3" />
          <span>main</span>
          <span className="text-zinc-600">·</span>
          <span className="text-emerald-400">✓ all systems go</span>
        </div>
        <span className="text-[10px] text-zinc-600 font-mono">TypeScript · UTF-8</span>
      </div>
    </div>
  );
}

/* ─── Main Hero ───────────────────────────────────────────────────────────── */
const roles = ["Full Stack Developer", "Frontend Developer", "Backend Developer"];

const techTags = [
  { label: "TypeScript", dot: "bg-blue-400" },
  { label: "React & Next.js", dot: "bg-cyan-400" },
  { label: "Node.js", dot: "bg-green-400" },
  { label: "PostgreSQL", dot: "bg-sky-400" },
  { label: "Tailwind CSS", dot: "bg-violet-400" },
];

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.13, delayChildren: 0.1 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

export default function Hero() {
  const role = useTypewriter(roles, 80, 2000);

  return (
    <section className="relative w-full min-h-[calc(100vh-72px)] flex items-center overflow-hidden">
      {/* Extra hero glows */}
      <div className="absolute -top-40 left-1/4 w-[600px] h-[600px] bg-violet-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/2 -right-20 w-[400px] h-[400px] bg-cyan-600/8 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-indigo-800/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="w-full max-w-7xl mx-auto px-6 lg:px-10 py-16 lg:py-24">
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center"
        >
          {/* ── LEFT COLUMN ── */}
          <div className="flex flex-col items-start max-w-2xl">

            {/* Status badge */}
            <motion.div variants={fadeUp} className="flex items-center gap-2.5 px-4 py-2 rounded-full glass-card mb-8 group cursor-default">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-violet-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-violet-500" />
              </span>
              <Sparkles className="w-3.5 h-3.5 text-violet-400" />
              <span className="text-[11px] font-semibold tracking-[0.18em] text-violet-200/80 uppercase">
                Available For New Projects
              </span>
            </motion.div>

            {/* Headline */}
            <motion.div variants={fadeUp} className="mb-6">
              <h1 className="text-5xl sm:text-6xl lg:text-[72px] font-black tracking-[-0.03em] text-white leading-[1.05]">
                Hi, I'm{" "}
                <span className="relative inline-block">
                  <span className="gradient-text">Mamta Patil</span>
                  {/* Underline glow */}
                  <span className="absolute -bottom-1 left-0 right-0 h-px bg-gradient-to-r from-violet-500 via-indigo-500 to-transparent" />
                </span>
              </h1>
              <h1 className="text-5xl sm:text-6xl lg:text-[72px] font-black tracking-[-0.03em] leading-[1.05] mt-1">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 via-violet-300 to-cyan-300 min-h-[1.1em] inline-block">
                  {role}
                  <span className="cursor-blink text-violet-400 ml-0.5">|</span>
                </span>
              </h1>
            </motion.div>

            {/* Bio */}
            <motion.p
              variants={fadeUp}
              className="text-zinc-400 text-base sm:text-lg leading-[1.8] mb-10 max-w-lg font-light"
            >
              I build{" "}
              <span className="text-white font-medium">scalable, performant web applications</span>{" "}
              with a laser focus on design and developer experience. Transforming complex problems
              into elegant digital solutions — one commit at a time.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-12 w-full sm:w-auto">
              <a
                href={process.env.NEXT_PUBLIC_RESUME_LINK || "#"}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-sm text-white overflow-hidden transition-all
                  bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500
                  shadow-[0_0_30px_rgba(99,102,241,0.35)] hover:shadow-[0_0_50px_rgba(99,102,241,0.55)]"
              >
                {/* Shimmer */}
                <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                <span>View Resume</span>
                <ExternalLink className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <button
                onClick={() => {
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="glass-card inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-sm text-zinc-200
                  hover:bg-white/[0.07] hover:text-white hover:border-white/15 transition-all cursor-pointer"
              >
                <Terminal className="w-4 h-4" />
                Contact Me
              </button>
            </motion.div>

            {/* Tech Ecosystem */}
            <motion.div variants={fadeUp} className="w-full">
              <p className="text-[10px] font-bold tracking-[0.25em] text-zinc-600 uppercase mb-4">
                Tech Ecosystem
              </p>
              <div className="flex flex-wrap gap-2.5">
                {techTags.map(({ label, dot }) => (
                  <motion.span
                    key={label}
                    whileHover={{ scale: 1.06, y: -2 }}
                    className="glass-card flex items-center gap-2 px-3.5 py-1.5 rounded-full text-zinc-300 text-xs font-medium cursor-default hover:border-white/15 transition-all"
                  >
                    <div className={`w-1.5 h-1.5 rounded-full ${dot}`} />
                    {label}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </div>

          {/* ── RIGHT COLUMN ── */}
          <motion.div
            variants={fadeUp}
            className="relative flex items-center justify-center lg:justify-end"
          >
            {/* Floating badges */}
            <FloatingBadge
              icon={Zap}
              label="Projects Shipped"
              value="40+"
              color="bg-yellow-400"
              delay={0.8}
              className="-top-6 left-0 lg:-left-8"
            />
            <FloatingBadge
              icon={Shield}
              label="Client Satisfaction"
              value="100%"
              color="bg-emerald-400"
              delay={1.0}
              className="-bottom-6 right-0 lg:-right-8"
            />
            <FloatingBadge
              icon={GitBranch}
              label="Commits This Year"
              value="1.2k"
              color="bg-violet-400"
              delay={1.2}
              className="top-1/2 -right-4 lg:-right-10 -translate-y-1/2 hidden md:flex"
            />

            {/* Outer glow ring */}
            <div className="absolute inset-6 rounded-2xl bg-gradient-to-br from-indigo-500/10 to-violet-500/5 blur-2xl -z-10" />

            <div className="w-full max-w-md lg:max-w-lg">
              <CodeWindow />
            </div>
          </motion.div>
        </motion.div>

        {/* ── Bottom Stats Strip ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.6 }}
          className="mt-20 pt-8 border-t border-white/[0.05] grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {[
            { value: "3+", label: "Years Experience", color: "text-violet-400" },
            { value: "40+", label: "Projects Shipped", color: "text-cyan-400" },
            { value: "15+", label: "Happy Clients", color: "text-emerald-400" },
            { value: "1.2k", label: "GitHub Commits", color: "text-amber-400" },
          ].map(({ value, label, color }) => (
            <div key={label} className="text-center group">
              <div className={`text-3xl sm:text-4xl font-black ${color} mb-1 group-hover:scale-110 transition-transform inline-block`}>
                {value}
              </div>
              <div className="text-zinc-600 text-xs font-medium tracking-wide uppercase">{label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
