import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";
import { ABOUT_FACTS } from "../data/portfolioData";

const About = () => {
  return (
    <section id="about" className="py-20 md:py-28 px-4 sm:px-6 relative z-10">
      <div className="max-w-5xl mx-auto">
        <SectionHeader
          eyebrow="// Background"
          title="About"
          accentWord="Me"
        />

        <motion.div
          initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="glass-card glass-card-interactive rounded-2xl p-6 sm:p-10 relative overflow-hidden"
        >
          <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
            Final-year B.E. Computer Science student at{" "}
            <span className="text-white font-semibold">
              Cambridge Institute of Technology, Bengaluru
            </span>{" "}
            (graduating May 2027, CGPA 9.04). I build backend systems and full-stack
            applications across{" "}
            <span className="text-purple-300 font-medium">
              Node.js, TypeScript, Spring Boot, and Python
            </span>
            —spanning multi-tenant REST APIs, distributed BullMQ/Redis job queues,
            real-time WebSocket rooms, and RAG pipelines backed by vector databases.
          </p>

          <p className="mt-4 text-sm sm:text-base text-slate-400 leading-relaxed">
            Seeking <span className="text-slate-200 font-medium">SDE Intern</span>{" "}
            and <span className="text-slate-200 font-medium">SDE-1</span> roles
            where I can work on backend services, data pipelines, and production AI
            integrations.
          </p>

          <dl className="mt-8 pt-7 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {ABOUT_FACTS.map((fact) => (
              <div
                key={fact.label}
                className="rounded-xl bg-white/[0.03] border border-white/5 px-4 py-3"
              >
                <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  {fact.label}
                </dt>
                <dd className="mt-1 text-sm font-semibold text-slate-100">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>

          <div
            aria-hidden="true"
            className="absolute bottom-0 left-0 right-0 h-[1.5px] accent-hairline"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default About;
