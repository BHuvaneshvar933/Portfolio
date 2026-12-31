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
          className="glass-card glass-card-interactive glow-border rounded-2xl p-6 sm:p-10 relative overflow-hidden"
        >
          <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
            I&apos;m a final-year Computer Science student at Cambridge Institute of
            Technology, Bengaluru, graduating in May 2027 with a CGPA of 9.01. I&apos;m
            drawn to backend engineering, the part of software that has to keep
            working when things go wrong, and I&apos;m especially interested in how AI
            fits into it: working with LLM APIs, retrieval, and the infrastructure
            around them.
          </p>

          <p className="mt-4 text-sm sm:text-base text-slate-400 leading-relaxed">
            I like understanding why a system behaves the way it does, and I
            don&apos;t call something done until I&apos;ve checked that it&apos;s right. I
            also contribute to open source, because reading and getting feedback on
            other people&apos;s code makes me a better engineer. I&apos;m looking for
            backend and full-stack internships, with the goal of growing into a
            backend engineer who builds reliable, AI-powered products.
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
