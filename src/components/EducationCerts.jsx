import { motion } from "framer-motion";
import { GraduationCap, Award, Briefcase, BadgeCheck } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { EDUCATION, EXPERIENCE, CERTIFICATIONS } from "../data/portfolioData";

const EducationCerts = () => {
  return (
    <section id="education" className="py-20 md:py-28 px-4 sm:px-6 relative z-10">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          eyebrow="// Academics & Credentials"
          title="Education &"
          accentWord="Certifications"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          {/* Education + Club Experience */}
          <div className="lg:col-span-7 space-y-5">
            {EDUCATION.map((item, idx) => (
              <motion.article
                key={item.degree}
                initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="glass-card glass-card-interactive rounded-2xl p-5 sm:p-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-start gap-3.5">
                    <div className="p-2.5 rounded-xl bg-purple-500/15 border border-purple-500/25 text-purple-300 shrink-0 mt-0.5">
                      <GraduationCap className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                        {item.degree}
                      </h3>
                      <p className="mt-1 text-sm text-slate-300 font-medium">
                        {item.institution} · {item.location}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-xs px-3 py-1 rounded-full bg-purple-500/15 border border-purple-400/40 text-purple-200 shadow-[0_0_12px_rgba(168,85,247,0.25)]">
                    {item.period}
                  </span>
                </div>

                <div className="mt-4 pt-3.5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm">
                  <span className="font-mono font-semibold text-purple-300">
                    {item.score}
                  </span>
                  {item.highlight && (
                    <span className="inline-flex items-center gap-1.5 text-xs text-slate-300">
                      <Award className="w-4 h-4 text-amber-400 shrink-0" aria-hidden="true" />
                      {item.highlight}
                    </span>
                  )}
                </div>
              </motion.article>
            ))}

            {/* Campus Role */}
            <motion.article
              initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: 0.16 }}
              className="glass-card glass-card-interactive rounded-2xl p-5 sm:p-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-purple-500/15 border border-purple-500/25 text-purple-300 shrink-0 mt-0.5">
                    <Briefcase className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-white">
                      {EXPERIENCE.role} — {EXPERIENCE.org}
                    </h3>
                    <p className="mt-1 text-xs font-mono text-slate-400">
                      {EXPERIENCE.location}
                    </p>
                  </div>
                </div>
                <span className="font-mono text-xs px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-slate-300">
                  {EXPERIENCE.period}
                </span>
              </div>
              <p className="mt-3.5 text-sm text-slate-300 leading-relaxed">
                {EXPERIENCE.summary}
              </p>
            </motion.article>
          </div>

          {/* Certifications */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5 }}
              className="glass-card rounded-2xl p-5 sm:p-6 h-full flex flex-col"
            >
              <div className="flex items-center gap-2.5 mb-5">
                <BadgeCheck className="w-5 h-5 text-purple-400" aria-hidden="true" />
                <h3 className="font-display text-xl font-bold text-white">
                  Certifications
                </h3>
              </div>

              <ul className="space-y-3.5 flex-1">
                {CERTIFICATIONS.map((cert) => (
                  <li
                    key={cert.title}
                    className="rounded-xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 hover:border-purple-400/40 px-4 py-3.5 transition-colors"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-sm font-semibold text-slate-100 leading-snug">
                          {cert.title}
                        </p>
                        <p className="mt-1 font-mono text-xs text-purple-300">
                          {cert.issuer}
                        </p>
                      </div>
                      <span className="shrink-0 font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-md bg-purple-500/10 border border-purple-500/20 text-purple-200">
                        {cert.tag}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EducationCerts;
