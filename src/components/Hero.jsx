import { motion } from "framer-motion";
import {
  FileText,
  Mail,
  ArrowDown,
  Server,
  Database,
  Cpu,
  Terminal,
} from "lucide-react";
import { PROFILE } from "../data/portfolioData";

const CORNER_BADGES = [
  { Icon: Server, label: "APIs & Queues", pos: "top-28 left-12 xl:left-24", delay: 0 },
  { Icon: Database, label: "MongoDB & Postgres", pos: "top-32 right-12 xl:right-24", delay: 0.15 },
  { Icon: Cpu, label: "RAG & LLMs", pos: "bottom-28 left-16 xl:left-28", delay: 0.25 },
  { Icon: Terminal, label: "Node & Spring", pos: "bottom-28 right-16 xl:right-28", delay: 0.35 },
];

const Hero = ({ onOpenResume }) => {
  const scrollToContact = (e) => {
    e.preventDefault();
    const target = document.getElementById("contact");
    if (target) target.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 pt-20 pb-24 overflow-hidden"
    >
      {/* Subtle Ambient Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] sm:w-[760px] h-[520px] sm:h-[760px] rounded-full bg-purple-600/15 blur-[130px]"
      />

      {/* Subtle Floating Technical Badges (Desktop Only) */}
      {CORNER_BADGES.map(({ Icon, label, pos, delay }) => (
        <motion.div
          key={label}
          aria-hidden="true"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.3 + delay }}
          className={`hidden lg:flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl glass-card text-xs font-mono text-slate-300 absolute ${pos}`}
        >
          <Icon className="w-4 h-4 text-purple-400" />
          <span>{label}</span>
        </motion.div>
      ))}

      <div className="relative z-10 max-w-4xl mx-auto text-center flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-purple-600/20 border border-purple-400/55 text-xs sm:text-sm font-mono font-medium text-purple-100 neon-pulse mb-7"
        >
          <span
            className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399] animate-pulse"
            aria-hidden="true"
          />
          <span className="neon-text-glow">{PROFILE.availability}</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 18, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="font-display text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white leading-[1.08]"
        >
          C Bhuvaneshvar{" "}
          <span className="bg-gradient-to-r from-purple-300 via-purple-400 to-fuchsia-400 bg-clip-text text-transparent">
            Reddy
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.16 }}
          className="mt-4 font-mono text-base sm:text-xl md:text-2xl font-medium text-purple-300 tracking-tight"
        >
          {PROFILE.role}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.24 }}
          className="mt-5 max-w-2xl text-sm sm:text-lg text-slate-300 leading-relaxed"
        >
          {PROFILE.pitch}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.32 }}
          className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 w-full sm:w-auto"
        >
          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-sm sm:text-base font-semibold text-white bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-500 hover:to-violet-500 border border-purple-400/40 neon-pulse transition-all"
          >
            <FileText className="w-4 h-4" aria-hidden="true" />
            View Resume
          </button>

          <a
            href="#contact"
            onClick={scrollToContact}
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-sm sm:text-base font-semibold text-slate-100 glass-card hover:border-purple-400/50 hover:bg-purple-500/10 transition-all"
          >
            <Mail className="w-4 h-4 text-purple-300" aria-hidden="true" />
            Contact
          </a>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="hidden sm:flex flex-col items-center gap-1.5 text-slate-400 hover:text-purple-300 transition-colors absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.25em]">Scroll</span>
        <ArrowDown className="w-4 h-4 animate-bounce" aria-hidden="true" />
      </motion.a>
    </section>
  );
};

export default Hero;
