import { motion } from "framer-motion";
import { ExternalLink, Github, Lock } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { PROJECTS } from "../data/portfolioData";

const Projects = () => {
  return (
    <section id="projects" className="py-20 md:py-28 px-4 sm:px-6 relative z-10">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          eyebrow="// Selected Engineering Work"
          title="Featured"
          accentWord="Projects"
          subtitle="Production-oriented backend architectures, distributed workflows, and offline-first AI systems."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {PROJECTS.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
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
                </div>

                <div className="relative aspect-video overflow-hidden bg-[#0b0b14]">
                  <img
                    src={project.image}
                    alt={`${project.title} application preview`}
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

                <div className="mt-5 space-y-3.5 text-sm leading-relaxed">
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
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl bg-purple-600/20 hover:bg-purple-600/35 border border-purple-400/35 text-xs font-semibold text-purple-100 transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    Live Site
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
