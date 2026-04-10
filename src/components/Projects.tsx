"use client";

import { motion } from "framer-motion";
import { ExternalLink, Star, GitFork } from "lucide-react";
import { Github } from "./Icons";

const projects = [
  {
    title: "Aeropostale",
    desc: "A blazing-fast e-commerce platform built with Next.js 14, Stripe payments, and a headless CMS. Handles 10k+ concurrent users.",
    tags: ["Next.js", "Stripe", "PostgreSQL", "Tailwind"],
    stars: 342,
    forks: 87,
    accent: "from-purple-500 to-indigo-500",
    glow: "shadow-purple-500/20 hover:shadow-purple-500/40",
    featured: true,
    github: "https://github.com/Mamta-Patil",
  },
  {
    title: "Caratlane",
    desc: "Real-time collaborative code editor with Monaco editor, WebSockets, and multi-cursor support for 50+ simultaneous users.",
    tags: ["React", "WebSockets", "Node.js", "Redis"],
    stars: 218,
    forks: 54,
    accent: "from-cyan-500 to-blue-500",
    glow: "shadow-cyan-500/20 hover:shadow-cyan-500/40",
    featured: true,
    github: "https://github.com/Mamta-Patil",
  },
  {
    title: "PulseDash",
    desc: "Analytics dashboard with live metrics, customizable widgets, and AI-powered insights. Integrates with 20+ data sources.",
    tags: ["React", "D3.js", "Python", "FastAPI"],
    stars: 176,
    forks: 41,
    accent: "from-emerald-500 to-teal-500",
    glow: "shadow-emerald-500/20 hover:shadow-emerald-500/40",
    featured: false,
    github: "https://github.com/Mamta-Patil",
  },
  {
    title: "AuthKit",
    desc: "Drop-in authentication library supporting OAuth2, magic links, passkeys, and TOTP 2FA. Zero config, fully typed.",
    tags: ["TypeScript", "OAuth2", "Prisma", "JWT"],
    stars: 531,
    forks: 129,
    accent: "from-orange-500 to-rose-500",
    glow: "shadow-orange-500/20 hover:shadow-orange-500/40",
    featured: false,
    github: "https://github.com/Mamta-Patil",
  },
  {
    title: "AIWriteFlow",
    desc: "AI writing assistant powered by GPT-4 with brand voice training, document editor, and team collaboration.",
    tags: ["OpenAI", "Next.js", "tRPC", "Prisma"],
    stars: 284,
    forks: 63,
    accent: "from-pink-500 to-rose-500",
    glow: "shadow-pink-500/20 hover:shadow-pink-500/40",
    featured: false,
    github: "https://github.com/Mamta-Patil",
  },
  {
    title: "CloudDeploy CLI",
    desc: "Zero-config deployment CLI for full stack apps. Detects frameworks, auto-configures CI/CD, one command to production.",
    tags: ["Node.js", "Docker", "CLI", "Bash"],
    stars: 412,
    forks: 98,
    accent: "from-violet-500 to-purple-500",
    glow: "shadow-violet-500/20 hover:shadow-violet-500/40",
    featured: false,
    github: "https://github.com/Mamta-Patil",
  },
];

const item = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export default function Projects({ id }: { id?: string }) {
  return (
    <section id={id} className="relative w-full max-w-7xl mx-auto px-6 lg:px-8 py-24 mb-20 overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-600/10 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-600/8 rounded-full blur-[120px] -z-10" />

      <motion.div initial="hidden" animate="visible" transition={{ staggerChildren: 0.1 }} className="space-y-16">

        {/* Header */}
        <motion.div variants={item} className="text-center space-y-4">
          <span className="inline-block px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-semibold tracking-widest uppercase text-cyan-300">
            My Work
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight">
            Projects
            {/* Projects
            That{" "} */}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400">
              {/* Projects */}
              {/* Ship & Scale */}
            </span>
          </h1>
          <p className="text-zinc-400 max-w-2xl mx-auto text-lg font-light">
            A curated collection of products, tools, and open-source projects I've built and shipped.
          </p>
        </motion.div>

        {/* Featured Projects */}
        <motion.div variants={item} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.filter(p => p.featured).map((project) => (
            <motion.div
              key={project.title}
              whileHover={{ y: -6 }}
              className={`relative group rounded-2xl p-6 bg-white/[0.03] border border-white/8 hover:border-white/15 transition-all shadow-xl ${project.glow} cursor-pointer overflow-hidden`}
            >
              {/* Top gradient bar */}
              <div className={`absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r ${project.accent} opacity-0 group-hover:opacity-100 transition-opacity`} />
              {/* Corner glow */}
              <div className={`absolute -top-10 -right-10 w-40 h-40 rounded-full bg-gradient-to-br ${project.accent} opacity-0 group-hover:opacity-10 blur-2xl transition-opacity`} />

              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${project.accent} flex items-center justify-center shadow-lg`}>
                    <span className="text-white font-bold text-sm">{project.title[0]}</span>
                  </div>
                  <div className="flex items-center gap-3 relative z-10">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="View on GitHub"
                      onClick={(e) => e.stopPropagation()}
                      className="p-1 text-zinc-500 hover:text-white transition-colors"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                    <button className="p-1 text-zinc-500 hover:text-white transition-colors"><ExternalLink className="w-4 h-4" /></button>
                  </div>
                </div>

                <div>
                  <h3 className="text-white font-bold text-xl mb-2">{project.title}</h3>
                  <p className="text-zinc-400 text-sm leading-relaxed font-light">{project.desc}</p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map(tag => (
                    <span key={tag} className="px-2.5 py-1 rounded-full bg-white/5 border border-white/8 text-zinc-400 text-xs">{tag}</span>
                  ))}
                </div>

                {/* <div className="flex items-center gap-4 text-zinc-500 text-sm pt-1">
                  <div className="flex items-center gap-1.5">
                    <Star className="w-3.5 h-3.5 text-yellow-400" />
                    <span>{project.stars}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <GitFork className="w-3.5 h-3.5 text-zinc-400" />
                    <span>{project.forks}</span>
                  </div>
                </div> */}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* All Projects Grid */}
        <motion.div variants={item}>
          <h2 className="text-xl font-bold text-white mb-6">More Projects</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {projects.filter(p => !p.featured).map((project) => (
              <motion.div
                key={project.title}
                whileHover={{ y: -4 }}
                className="group rounded-2xl p-5 bg-white/[0.03] border border-white/8 hover:border-white/15 transition-all cursor-pointer relative overflow-hidden"
              >
                <div className={`absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r ${project.accent} opacity-0 group-hover:opacity-100 transition-opacity`} />
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${project.accent} flex items-center justify-center`}>
                      <span className="text-white font-bold text-xs">{project.title[0]}</span>
                    </div>
                    <div className="flex items-center gap-2 relative z-10">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="View on GitHub"
                        onClick={(e) => e.stopPropagation()}
                        className="p-1 text-zinc-600 hover:text-white transition-colors"
                      >
                        <Github className="w-4 h-4" />
                      </a>
                      <button className="p-1 text-zinc-600 hover:text-white transition-colors"><ExternalLink className="w-4 h-4" /></button>
                    </div>
                  </div>
                  <h3 className="text-white font-semibold">{project.title}</h3>
                  <p className="text-zinc-500 text-xs leading-relaxed">{project.desc}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map(tag => (
                      <span key={tag} className="px-2 py-0.5 rounded-full bg-white/5 border border-white/8 text-zinc-500 text-[10px]">{tag}</span>
                    ))}
                  </div>
                  {/* <div className="flex items-center gap-3 text-zinc-600 text-xs">
                    <div className="flex items-center gap-1"><Star className="w-3 h-3 text-yellow-500" />{project.stars}</div>
                    <div className="flex items-center gap-1"><GitFork className="w-3 h-3" />{project.forks}</div>
                  </div> */}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
