"use client";

import { motion } from "framer-motion";
import { 
  Database, Hexagon, Layers, Server, Table, 
  Workflow, GitBranch, Code2, Zap, Triangle 
} from "lucide-react";

const techStack = [
  { name: "HTML5", image: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg", bg: "bg-orange-500/10" },
  { name: "CSS3", image: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg", bg: "bg-blue-500/10" },
  { name: "Tailwind CSS", image: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg", bg: "bg-sky-500/10" },
  { name: "Bootstrap", image: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bootstrap/bootstrap-original.svg", bg: "bg-purple-500/10" },
  { name: "JavaScript", image: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg", bg: "bg-yellow-500/10" },
  { name: "React.js", image: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg", bg: "bg-cyan-500/10" },
  { name: "Next.js", image: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original-wordmark.svg", bg: "bg-white/10" },
  { name: "Express.js", image: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg", bg: "bg-white/10" },
  { name: "Node.js", image: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg", bg: "bg-green-500/10" },
  { name: "MongoDB", image: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg", bg: "bg-green-600/10" },
  { name: "SQL", image: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/azuresqldatabase/azuresqldatabase-original.svg", bg: "bg-blue-600/10" },
  { name: ".NET", image: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/dot-net/dot-net-original.svg", bg: "bg-purple-600/10" },
  { name: "Git", image: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg", bg: "bg-orange-600/10" },
];

const features = [
  {
    title: "PERFORMANCE FIRST",
    icon: Zap,
    description: "Optimizing Core Web Vitals isn't a task, it's a standard. My applications are built for speed, accessibility, and SEO from the first line of code.",
    glow: "shadow-[-6px_0_15px_-4px_rgba(168,85,247,0.5)] border-l-[3px] border-l-purple-500",
    iconColor: "text-purple-400"
  },
  {
    title: "SCALABLE ARCHITECTURE",
    icon: Triangle,
    description: "Modular components and clean code patterns. I design systems that grow with your business, ensuring technical debt stays at a minimum.",
    glow: "shadow-[-6px_0_15px_-4px_rgba(34,211,238,0.5)] border-l-[3px] border-l-cyan-400",
    iconColor: "text-cyan-400"
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

export default function Skills({ id }: { id?: string }) {
  return (
    <section id={id} className="relative w-full max-w-5xl mx-auto px-6 lg:px-10 py-16 lg:py-24 overflow-hidden mb-20">
      <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-cyan-600/5 rounded-full blur-[140px] pointer-events-none" />

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="flex flex-col gap-12"
      >
        {/* --- TECHNICAL ARSENAL --- */}
        <div className="flex flex-col items-start lg:items-center w-full">
          <motion.div variants={fadeUp} className="text-left lg:text-center mb-10 w-full">
            <p className="text-[9px] font-bold tracking-[0.25em] text-zinc-500 uppercase mb-5">
              TECHNICAL ARSENAL
            </p>
            <h2 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight mb-5">
              Tech <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-400">Stack</span>
            </h2>
            <p className="text-zinc-400 max-w-xl lg:mx-auto text-[13px] sm:text-sm font-light leading-relaxed">
              A curated selection of technologies I've mastered to build high-performance, secure, and user-centric web applications.
            </p>
          </motion.div>

          <motion.div variants={fadeUp} className="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full max-w-3xl mx-auto">
            {techStack.map((tech, index) => (
              <motion.div 
                key={index}
                whileHover={{ y: -4, scale: 1.02 }}
                className="bg-[#0f0f15] aspect-square rounded-[24px] flex flex-col items-center justify-center gap-3 transition-transform cursor-pointer"
              >
                <div className={`p-4 rounded-full ${tech.bg}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={tech.image} alt={tech.name} className="w-8 h-8 sm:w-10 sm:h-10 object-contain drop-shadow-md" />
                </div>
                <span className="text-white font-semibold text-[13px]">{tech.name}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* --- PERFORMANCE & SCALABLE CARDS --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl mx-auto mt-4">
          {features.map((feature, i) => (
            <motion.div 
              key={i}
              variants={fadeUp}
              className={`bg-[#0f0f15] w-full p-8 rounded-[20px] ${feature.glow}`}
            >
              <feature.icon className={`w-6 h-6 ${feature.iconColor} mb-6`} strokeWidth={2} />
              <h3 className="text-sm font-bold text-white mb-3 tracking-widest uppercase">
                {feature.title}
              </h3>
              <p className="text-zinc-400 text-[13px] sm:text-sm font-light leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
