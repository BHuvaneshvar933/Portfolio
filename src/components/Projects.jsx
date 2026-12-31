import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Github, Lock, Plus, Minus } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { PROJECT_CATEGORIES, PROJECTS } from "../data/portfolioData";

const PAGE_SIZE = 3;

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const filteredProjects =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  const visibleProjects = filteredProjects.slice(0, visibleCount);
  const hasMore = visibleCount < filteredProjects.length;
  const isExpanded = visibleCount > PAGE_SIZE;

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    setVisibleCount(PAGE_SIZE);
  };

  const handleShowMore = () => {
    setVisibleCount((prev) => Math.min(prev + PAGE_SIZE, filteredProjects.length));
  };

  const handleShowLess = () => {
    setVisibleCount(PAGE_SIZE);
  };

  return (
    <section id="projects" className="py-20 md:py-28 px-4 sm:px-6 relative z-10">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          eyebrow="// Selected Engineering Work"
          title="Featured"
          accentWord="Projects"
          subtitle="Production-oriented backend architectures, full-stack web applications, and native Android builds."
        />

        {/* Category Filter Tabs (All / Web / App) */}
        <div
          role="tablist"
          aria-label="Project categories"
          className="flex flex-wrap items-center justify-center gap-2 mb-10"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const isSelected = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => handleCategoryChange(category)}
                className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors ${
                  isSelected
                    ? "text-white"
                    : "text-slate-400 hover:text-slate-100 bg-white/[0.03] border border-white/10"
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="projects-tab-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-purple-600/30 border border-purple-400/50 shadow-[0_0_16px_rgba(168,85,247,0.3)] -z-10"
                  />
                )}
                {category}
              </button>
            );
          })}
        </div>

        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7"
        >
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, index) => (
              <motion.article
                layout
                key={project.id}
                initial={{ opacity: 0, y: 20, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, delay: (index % PAGE_SIZE) * 0.06 }}
                className="group glass-card glass-card-interactive rounded-2xl flex flex-col overflow-hidden"
              >
                {/* Browser Window Mockup Header + Preview */}
                <div className="bg-[#090912] border-b border-white/10">
                  <div className="flex items-center gap-2 px-3.5 py-2.5 border-b border-white/5">
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="w-2.5 h-2.5 rounded-full bg-rose-500/70" />
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-400/70" />
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/70" />
                    </div>
                    <div className="flex-1 min-w-0 ml-2 flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-white/[0.04] border border-white/5">
                      <Lock className="w-2.5 h-2.5 text-slate-500 shrink-0" aria-hidden="true" />
                      <span className="font-mono text-[10px] text-slate-400 truncate">
                        {project.liveDomain}
                      </span>
                    </div>
                    <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-purple-500/15 text-purple-300 shrink-0">
                      {project.category}
                    </span>
                  </div>

                  <div className="relative aspect-video overflow-hidden bg-[#0b0b14]">
                    <img
                      src={project.image}
                      alt={`${project.title} preview`}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover object-left-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#0d0d16]/70 via-transparent to-transparent pointer-events-none"
                    />
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-5 sm:p-6 flex flex-col flex-1">
                  <div>
                    <h3 className="font-display text-xl font-bold text-white group-hover:text-purple-300 transition-colors">
                      {project.title}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-purple-300/90 min-h-[2.25rem]">
                      {project.subtitle}
                    </p>
                  </div>

                  {project.problem && project.decision ? (
                    <div className="mt-4 space-y-3.5 text-sm leading-relaxed">
                      <div>
                        <span className="block font-mono text-[11px] uppercase tracking-wider text-slate-400 mb-1">
                          Problem
                        </span>
                        <p className="text-slate-300">{project.problem}</p>
                      </div>

                      <div>
                        <span className="block font-mono text-[11px] uppercase tracking-wider text-purple-300 mb-1">
                          Key Technical Decision
                        </span>
                        <p className="text-slate-300">{project.decision}</p>
                      </div>
                    </div>
                  ) : (
                    <p className="mt-4 text-sm text-slate-300 leading-relaxed">
                      {project.summary}
                    </p>
                  )}

                  {/* Tech Tags */}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-md bg-purple-500/10 border border-purple-500/20 font-mono text-[11px] text-purple-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Action Links */}
                  <div className="mt-6 pt-4 border-t border-white/10 flex items-center gap-3">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/10 text-xs font-semibold text-slate-100 transition-colors"
                    >
                      <Github className="w-3.5 h-3.5" aria-hidden="true" />
                      GitHub
                    </a>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl bg-purple-600/20 hover:bg-purple-600/35 border border-purple-400/35 text-xs font-semibold text-purple-100 transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                        Live Site
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Show More (3 at a time) / Show Less Controls */}
        {(hasMore || isExpanded) && (
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            {hasMore && (
              <button
                type="button"
                onClick={handleShowMore}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full glass-card hover:border-purple-400/50 hover:bg-purple-500/10 text-xs sm:text-sm font-semibold text-slate-100 transition-all"
              >
                <Plus className="w-4 h-4 text-purple-300" aria-hidden="true" />
                Explore More ({Math.min(PAGE_SIZE, filteredProjects.length - visibleCount)} more)
              </button>
            )}
            {isExpanded && (
              <button
                type="button"
                onClick={handleShowLess}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-xs sm:text-sm font-semibold text-slate-300 hover:text-white transition-all"
              >
                <Minus className="w-4 h-4" aria-hidden="true" />
                Show Less
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
