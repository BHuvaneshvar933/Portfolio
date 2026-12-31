import { motion } from "framer-motion";

const SectionHeader = ({ eyebrow, title, accentWord, subtitle }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      className="text-center max-w-2xl mx-auto mb-12 md:mb-16"
    >
      {eyebrow && (
        <span className="inline-block font-mono text-xs uppercase tracking-[0.22em] text-purple-400 mb-3">
          {eyebrow}
        </span>
      )}
      <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
        {title}{" "}
        {accentWord && (
          <span className="bg-gradient-to-r from-purple-300 via-purple-400 to-fuchsia-400 bg-clip-text text-transparent">
            {accentWord}
          </span>
        )}
      </h2>
      {subtitle && (
        <p className="mt-3.5 text-sm sm:text-base text-slate-400 leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
};

export default SectionHeader;
