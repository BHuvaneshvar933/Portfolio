import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Code2, Server, Layout, Database, Sparkles, Wrench } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { SKILL_CATEGORIES, SKILLS } from "../data/portfolioData";

const CATEGORY_ICONS = {
  Languages: Code2,
  Backend: Server,
  Frontend: Layout,
  Databases: Database,
  AI: Sparkles,
  Tools: Wrench,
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
              const Icon = CATEGORY_ICONS[skill.category] || Code2;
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
                  <div className="w-9 h-9 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-300 group-hover:scale-110 group-hover:text-purple-200 transition-transform">
                    <Icon className="w-4 h-4" aria-hidden="true" />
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
