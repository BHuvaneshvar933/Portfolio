import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  SiJavascript,
  SiTypescript,
  SiPython,
  SiNodedotjs,
  SiExpress,
  SiSpringboot,
  SiFastapi,
  SiSocketdotio,
  SiJsonwebtokens,
  SiMongodb,
  SiRedis,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiPwa,
  SiPostgresql,
  SiMysql,
  SiGooglegemini,
  SiGit,
  SiGithub,
  SiDocker,
  SiPostman,
  SiLinux,
  SiVercel,
  SiRender,
} from "react-icons/si";
import { FaJava } from "react-icons/fa";
import {
  Database,
  Globe,
  Layers,
  RefreshCw,
  Boxes,
  Zap,
  Network,
  Terminal,
  Cpu,
} from "lucide-react";
import SectionHeader from "./SectionHeader";
import { SKILL_CATEGORIES, SKILLS } from "../data/portfolioData";

const OpenAiMark = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M22.282 9.821a5.985 5.985 0 0 0-.516-4.91 6.046 6.046 0 0 0-6.51-2.9A6.065 6.065 0 0 0 4.981 4.18a5.985 5.985 0 0 0-3.998 2.9 6.046 6.046 0 0 0 .743 7.097 5.98 5.98 0 0 0 .51 4.911 6.051 6.051 0 0 0 6.515 2.9A5.985 5.985 0 0 0 13.26 24a6.056 6.056 0 0 0 5.772-4.206 5.99 5.99 0 0 0 3.997-2.9 6.056 6.056 0 0 0-.747-7.073zM13.26 22.43a4.476 4.476 0 0 1-2.876-1.04l.141-.081 4.779-2.758a.795.795 0 0 0 .392-.681v-6.737l2.02 1.168a.071.071 0 0 1 .038.052v5.583a4.504 4.504 0 0 1-4.494 4.494zM3.6 18.304a4.47 4.47 0 0 1-.535-3.014l.142.085 4.783 2.759a.771.771 0 0 0 .78 0l5.843-3.369v2.332a.08.08 0 0 1-.033.062L9.74 19.95a4.5 4.5 0 0 1-6.14-1.646zM2.34 7.896a4.485 4.485 0 0 1 2.366-1.973V11.6a.766.766 0 0 0 .388.676l5.815 3.355-2.02 1.168a.076.076 0 0 1-.071 0l-4.83-2.786A4.504 4.504 0 0 1 2.34 7.872zm16.597 3.855l-5.833-3.387L15.119 7.2a.076.076 0 0 1 .071 0l4.83 2.791a4.494 4.494 0 0 1-.676 8.105v-5.678a.79.79 0 0 0-.407-.667zm2.01-3.023l-.141-.085-4.774-2.782a.776.776 0 0 0-.785 0L9.409 9.23V6.897a.066.066 0 0 1 .028-.061l4.83-2.787a4.5 4.5 0 0 1 6.68 4.66zm-12.64 4.135l-2.02-1.164a.08.08 0 0 1-.038-.057V6.075a4.5 4.5 0 0 1 7.375-3.453l-.142.08L8.704 5.46a.795.795 0 0 0-.393.681zm1.097-2.365l2.602-1.5 2.607 1.5v2.999l-2.597 1.5-2.607-1.5z" />
  </svg>
);

const OracleMark = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M16.412 4.412H7.588a7.588 7.588 0 1 0 0 15.176h8.824a7.588 7.588 0 1 0 0-15.176zm-.193 12.502H7.781a4.915 4.915 0 0 1 0-9.829h8.438a4.915 4.915 0 0 1 0 9.829z" />
  </svg>
);

const SKILL_META = {
  JavaScript: { Icon: SiJavascript, color: "#F7DF1E" },
  TypeScript: { Icon: SiTypescript, color: "#3178C6" },
  Java: { Icon: FaJava, color: "#F89820" },
  Python: { Icon: SiPython, color: "#3776AB" },
  SQL: { Icon: Database, color: "#38BDF8" },

  "Node.js": { Icon: SiNodedotjs, color: "#5FA04E" },
  "Express.js": { Icon: SiExpress, color: "#E2E8F0" },
  "Spring Boot": { Icon: SiSpringboot, color: "#6DB33F" },
  FastAPI: { Icon: SiFastapi, color: "#009688" },
  "RESTful APIs": { Icon: Globe, color: "#A855F7" },
  "Socket.io": { Icon: SiSocketdotio, color: "#F8FAFC" },
  "JWT Auth": { Icon: SiJsonwebtokens, color: "#FB015B" },
  "MongoDB Transactions": { Icon: SiMongodb, color: "#47A248" },
  Redis: { Icon: SiRedis, color: "#FF4438" },
  BullMQ: { Icon: Layers, color: "#F59E0B" },

  "React.js": { Icon: SiReact, color: "#61DAFB" },
  "Next.js": { Icon: SiNextdotjs, color: "#F8FAFC" },
  "Tailwind CSS": { Icon: SiTailwindcss, color: "#06B6D4" },
  PWA: { Icon: SiPwa, color: "#8B5CF6" },
  "Service Workers": { Icon: RefreshCw, color: "#38BDF8" },

  MongoDB: { Icon: SiMongodb, color: "#47A248" },
  PostgreSQL: { Icon: SiPostgresql, color: "#4169E1" },
  MySQL: { Icon: SiMysql, color: "#4479A1" },
  "Vector DBs": { Icon: Boxes, color: "#F97316" },

  "OpenAI API": { Icon: OpenAiMark, color: "#10A37F" },
  "Google Gemini": { Icon: SiGooglegemini, color: "#8E75FF" },
  Groq: { Icon: Zap, color: "#F55036" },
  ChromaDB: { Icon: Cpu, color: "#FF6446" },
  "RAG Pipelines": { Icon: Network, color: "#C084FC" },
  "Prompt Engineering": { Icon: Terminal, color: "#34D399" },

  Git: { Icon: SiGit, color: "#F05032" },
  GitHub: { Icon: SiGithub, color: "#F8FAFC" },
  Docker: { Icon: SiDocker, color: "#2496ED" },
  Postman: { Icon: SiPostman, color: "#FF6C37" },
  "Oracle Cloud": { Icon: OracleMark, color: "#F80000" },
  Linux: { Icon: SiLinux, color: "#FCC624" },
  Vercel: { Icon: SiVercel, color: "#F8FAFC" },
  Render: { Icon: SiRender, color: "#46E3B7" },
};

const Skills = () => {
  const [activeTab, setActiveTab] = useState("All");

  const filteredSkills =
    activeTab === "All"
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === activeTab);

  return (
    <section id="skills" className="py-20 md:py-28 px-4 sm:px-6 relative z-10">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          eyebrow="// Technical Stack"
          title="Skills &"
          accentWord="Technologies"
          subtitle="Core languages, backend frameworks, databases, and AI tooling used across production projects."
        />

        {/* Filterable Category Tabs */}
        <div
          role="tablist"
          aria-label="Skill categories"
          className="flex flex-wrap items-center justify-center gap-2 mb-10"
        >
          {SKILL_CATEGORIES.map((category) => {
            const isSelected = activeTab === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setActiveTab(category)}
                className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors ${
                  isSelected
                    ? "text-white"
                    : "text-slate-400 hover:text-slate-100 bg-white/[0.03] border border-white/10"
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="skills-tab-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-purple-600/30 border border-purple-400/50 shadow-[0_0_16px_rgba(168,85,247,0.3)] -z-10"
                  />
                )}
                {category}
              </button>
            );
          })}
        </div>

        {/* Filtered Skills Grid */}
        <motion.div
          layout
          role="tabpanel"
          aria-label={`${activeTab} skills`}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill) => {
              const meta = SKILL_META[skill.name] || {
                Icon: Terminal,
                color: "#c084fc",
              };
              const Icon = meta.Icon;
              return (
                <motion.div
                  layout
                  key={`${skill.category}-${skill.name}`}
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.22 }}
                  className="group glass-card glass-card-interactive rounded-xl px-4 py-4 flex flex-col items-center text-center gap-2.5"
                >
                  <div
                    className="w-10 h-10 rounded-xl border flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                    style={{
                      color: meta.color,
                      backgroundColor: `${meta.color}18`,
                      borderColor: `${meta.color}38`,
                    }}
                  >
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-100">
                      {skill.name}
                    </p>
                    {activeTab === "All" && (
                      <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-slate-400">
                        {skill.category}
                      </p>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
