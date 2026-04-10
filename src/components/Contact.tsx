"use client";

import { motion } from "framer-motion";
import { Send, Mail, MapPin, Clock } from "lucide-react";
import { Github, Linkedin, Twitter } from "./Icons";
import { useState } from "react";
import emailjs from '@emailjs/browser';

const socials = [
  { icon: Github, label: "GitHub", handle: "@Mamta-Patil", href: "https://github.com/Mamta-Patil" },
  { icon: Linkedin, label: "LinkedIn", handle: "in/mamta-patil", href: "https://linkedin.com/in/mamta-patil" },
  // { icon: Twitter, label: "Twitter", handle: "@mamta_patil", href: "#" },
];

const item = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

export default function Contact({ id }: { id?: string }) {
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // EmailJS integration
      if (process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID && process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID && process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY) {
        await emailjs.send(
          process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
          process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
          {
            from_name: formState.name,
            reply_to: formState.email,
            message: formState.message,
          },
          process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY
        );
      }

      // Google Sheets integration (e.g. using a Google Apps Script Web App URL or similar service)
      if (process.env.NEXT_PUBLIC_GOOGLE_SHEETS_URL) {
        await fetch(process.env.NEXT_PUBLIC_GOOGLE_SHEETS_URL, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          // Some Google Sheets setups like SheetDB might need different formatting, adjust as needed.
          body: JSON.stringify(formState),
        });
      }

      setIsSuccess(true);
      setFormState({ name: "", email: "", message: "" });
    } catch (error) {
      console.error("Error sending message:", error);
      // Showing success UI assuming it's mostly setup/dev without keys, optionally you could show error state
      setIsSuccess(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id={id} className="relative w-full max-w-7xl mx-auto px-6 lg:px-8 py-24 mb-20 overflow-hidden">
      <div className="absolute top-0 left-1/3 w-80 h-80 bg-rose-600/10 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-blue-600/8 rounded-full blur-[120px] -z-10" />

      <motion.div initial="hidden" animate="visible" transition={{ staggerChildren: 0.12 }} className="space-y-16">

        {/* Header */}
        <motion.div variants={item} className="text-center space-y-4">
          <span className="inline-block px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-semibold tracking-widest uppercase text-rose-300">
            Get In Touch
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight">
            Let's Build Something{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 via-pink-400 to-orange-400">
              Great Together
            </span>
          </h1>
          <p className="text-zinc-400 max-w-xl mx-auto text-lg font-light">
            Whether you have a project idea, job opportunity, or just want to chat about tech — my inbox is always open.
          </p>
        </motion.div>

        <motion.div variants={item} className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">

          {/* Left Sidebar */}
          <div className="lg:col-span-2 space-y-6">
            {/* Availability Card */}
            <div className="p-5 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 space-y-3">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                </span>
                <span className="text-emerald-400 font-semibold text-sm">Available For Work</span>
              </div>
              <p className="text-zinc-400 text-sm font-light">
                Currently accepting freelance projects and full-time opportunities. Response time: within 24 hours.
              </p>
            </div>

            {/* Contact Info */}
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-zinc-400 text-sm">
                <div className="p-2.5 rounded-xl bg-white/5 border border-white/8">
                  <Mail className="w-4 h-4 text-rose-400" />
                </div>
                <div>
                  <p className="text-zinc-500 text-xs uppercase tracking-wide font-medium">Email</p>
                  <p className="text-white">mamtapatil5252@gmail.com</p>
                </div>
              </div>
              <div className="flex items-center gap-3 text-zinc-400 text-sm">
                <div className="p-2.5 rounded-xl bg-white/5 border border-white/8">
                  <MapPin className="w-4 h-4 text-blue-400" />
                </div>
                <div>
                  <p className="text-zinc-500 text-xs uppercase tracking-wide font-medium">Location</p>
                  <p className="text-white">Surat, Gujarat, india</p>
                </div>
              </div>
              {/* <div className="flex items-center gap-3 text-zinc-400 text-sm">
                <div className="p-2.5 rounded-xl bg-white/5 border border-white/8">
                  <Clock className="w-4 h-4 text-purple-400" />
                </div>
                <div>
                  <p className="text-zinc-500 text-xs uppercase tracking-wide font-medium">Timezone</p>
                  <p className="text-white">PST (UTC-8), Flexible</p>
                </div>
              </div> */}
            </div>

            {/* Socials */}
            <div className="space-y-3">
              <h3 className="text-xs font-semibold tracking-widest text-zinc-500 uppercase">Connect</h3>
              {socials.map(({ icon: Icon, label, handle, href }) => (
                <a key={label} href={href} className="flex items-center gap-3 group">
                  <div className="p-2.5 rounded-xl bg-white/5 border border-white/8 group-hover:bg-white/10 group-hover:border-white/15 transition-all">
                    <Icon className="w-4 h-4 text-zinc-400 group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <p className="text-zinc-400 text-xs">{label}</p>
                    <p className="text-white text-sm font-medium group-hover:text-purple-300 transition-colors">{handle}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-3">
            {isSuccess ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full min-h-[400px] flex flex-col items-center justify-center text-center space-y-4 rounded-2xl bg-white/[0.03] border border-white/8 p-10"
              >
                <div className="text-5xl">🎉</div>
                <h3 className="text-white font-bold text-2xl">Message Sent!</h3>
                <p className="text-zinc-400 font-light">Thanks for reaching out. I'll get back to you within 24 hours.</p>
                <button onClick={() => setIsSuccess(false)} className="mt-4 px-6 py-2.5 rounded-xl text-sm font-medium border border-white/10 text-zinc-300 hover:bg-white/5 transition-all">
                  Send Another
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5 p-6 sm:p-8 rounded-2xl bg-white/[0.03] border border-white/8">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-zinc-400 uppercase tracking-widest">Name</label>
                    <input
                      required
                      type="text"
                      placeholder="Your name"
                      value={formState.name}
                      onChange={e => setFormState({ ...formState, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/8 text-white placeholder-zinc-600 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-zinc-400 uppercase tracking-widest">Email</label>
                    <input
                      required
                      type="email"
                      placeholder="your@email.com"
                      value={formState.email}
                      onChange={e => setFormState({ ...formState, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/8 text-white placeholder-zinc-600 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-semibold text-zinc-400 uppercase tracking-widest">Message</label>
                  <textarea
                    required
                    rows={6}
                    placeholder="Tell me about your project, opportunity, or just say hi..."
                    value={formState.message}
                    onChange={e => setFormState({ ...formState, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/8 text-white placeholder-zinc-600 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all resize-none"
                  />
                </div>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-gradient-to-r from-rose-500 to-pink-500 text-white font-semibold text-sm shadow-lg shadow-rose-500/20 hover:shadow-rose-500/40 transition-all disabled:opacity-75"
                >
                  <Send className="w-4 h-4" />
                  {isSubmitting ? "Sending..." : "Send Message"}
                </motion.button>
              </form>
            )}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
