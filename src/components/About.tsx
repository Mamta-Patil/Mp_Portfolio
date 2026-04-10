"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

export default function About({ id }: { id?: string }) {
  return (
    <section id={id} className="relative w-full max-w-5xl mx-auto px-6 lg:px-10 py-16 lg:py-24 overflow-hidden mb-20">
      
      {/* Subtle Background Lights */}
      <div className="absolute top-10 left-1/4 w-96 h-96 bg-purple-600/5 rounded-full blur-[140px] pointer-events-none" />

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="flex flex-col lg:flex-row justify-between items-start gap-12 lg:gap-20"
      >
        <div className="w-full lg:w-1/2">
          <motion.p variants={fadeUp} className="text-[9px] font-bold tracking-[0.25em] text-zinc-500 uppercase mb-5">
            INTRODUCTION
          </motion.p>
          <motion.h1 variants={fadeUp} className="text-[42px] sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.05] mb-10">
            The Person <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">
              Behind the
            </span>
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-cyan-200">
              Code
            </span>
          </motion.h1>

          <motion.div variants={fadeUp} className="bg-[#101016] p-8 sm:p-10 rounded-[28px] overflow-hidden shadow-2xl">
            <p className="text-zinc-300 text-[15px] sm:text-base leading-[1.8] font-light mb-8">
              I'm a passionate Full Stack Developer with 5+ years of experience building digital products. 
              I specialize in turning complex problems into simple, beautiful, and scalable solutions.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <a 
                href={process.env.NEXT_PUBLIC_RESUME_LINK || "#"}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-7 py-3 bg-gradient-to-r from-[#906cfc] to-[#6d96ff] text-white text-center text-sm font-semibold rounded-lg hover:opacity-90 transition-opacity inline-flex justify-center items-center gap-2"
              >
                View Resume
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
              </a>
              <button 
                onClick={() => {
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="w-full sm:w-auto px-7 py-3 bg-[#1A1A22] text-white text-center text-sm font-semibold rounded-lg hover:bg-[#22222D] transition-colors cursor-pointer"
              >
                Contact Me
              </button>
            </div>
          </motion.div>

          {/* Internship Experience Block */}
          <motion.div variants={fadeUp} className="mt-8 bg-[#101016] p-6 sm:p-8 rounded-[24px] border-l-[3px] border-l-purple-500 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-2xl" />
            <h3 className="text-xl font-bold text-white mb-2 relative z-10">Internship as a Full Stack Developer</h3>
            <p className="text-purple-400 font-medium text-sm mb-4 relative z-10">TechNova Solutions • Jan 2023 - Jun 2023</p>
            <ul className="space-y-2 text-zinc-300 text-sm font-light relative z-10">
              <li className="flex items-start gap-2">
                <span className="text-purple-500 mt-1">▹</span>
                Engineered robust API endpoints using Node.js and Express, improving data retrieval speed by 30%.
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-500 mt-1">▹</span>
                Developed responsive, dynamic React.js interfaces integrated seamlessly with backend services.
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-500 mt-1">▹</span>
                Collaborated in an Agile team to refactor legacy SQL databases into optimized MongoDB collections.
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Avatar / Profile Card */}
        <motion.div variants={fadeUp} className="w-full lg:w-[40%] flex justify-center lg:justify-end mt-12 lg:mt-32">
          <div className="relative w-full max-w-[320px]">
            <div className="bg-[#101016] w-full aspect-square rounded-[32px] flex flex-col items-center justify-center p-8 shadow-2xl relative">
              {/* Custom Avatar SVG mimicking the design */}
              <div className="w-36 h-36 mb-6">
                <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="50" cy="50" r="50" fill="#1C1C24" />
                  <path d="M50 78C35 78 25 88 25 88V100H75V88C75 88 65 78 50 78Z" fill="#3D3D48" />
                  <path d="M35 50C35 38 40 30 50 30C60 30 65 38 65 50C65 60 58 72 50 72C42 72 35 60 35 50Z" fill="#A1A1AA" />
                  <path d="M45 88L50 96L55 88" fill="#52525B" />
                  <path d="M35 48C35 32 40 25 50 25C60 25 65 32 65 48" fill="#3F3F46" />
                </svg>
              </div>
              <h3 className="text-[22px] font-bold text-white tracking-wide">POFFE WORK</h3>
            </div>

            {/* Status Badge */}
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2.5 px-4 py-2 rounded-md bg-[#1C1C24] shadow-[0_4px_20px_rgba(0,0,0,0.5)] border border-[#2A2A35]">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500" />
              </span>
              <span className="text-[9px] font-bold tracking-widest text-white uppercase">
                AVAILABLE FOR PROJECTS
              </span>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
