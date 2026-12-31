import { ArrowUp, Mail } from "lucide-react";
import { NAV_ITEMS, PROFILE, SOCIAL_PROFILES } from "../data/portfolioData";

const Footer = () => {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#05050a]/90 backdrop-blur-md pt-12 pb-24 md:pb-12 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto flex flex-col items-center text-center">
        <a
          href="#home"
          className="font-display text-xl sm:text-2xl font-bold tracking-tight text-white"
        >
          C Bhuvaneshvar{" "}
          <span className="bg-gradient-to-r from-purple-300 to-purple-500 bg-clip-text text-transparent">
            Reddy
          </span>
        </a>

        <p className="mt-2 font-mono text-xs sm:text-sm text-slate-400">
          {PROFILE.role} · {PROFILE.location}
        </p>

        {/* Quick Nav */}
        <nav aria-label="Footer Navigation" className="mt-6">
          <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs sm:text-sm text-slate-400">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="hover:text-purple-300 transition-colors"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Direct Links */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          {SOCIAL_PROFILES.map((item) => (
            <a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-1.5 rounded-full bg-white/[0.04] hover:bg-purple-500/15 border border-white/10 hover:border-purple-400/40 font-mono text-xs text-slate-300 hover:text-white transition-colors"
            >
              {item.name}
            </a>
          ))}
          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Send email"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/[0.04] hover:bg-purple-500/15 border border-white/10 hover:border-purple-400/40 font-mono text-xs text-slate-300 hover:text-white transition-colors"
          >
            <Mail className="w-3.5 h-3.5" aria-hidden="true" />
            Email
          </a>
        </div>

        <div className="w-full mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {year} {PROFILE.name}. Built with React, Vite & Tailwind CSS.</p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/[0.04] hover:bg-purple-500/20 border border-white/10 hover:border-purple-400/40 text-slate-300 hover:text-white transition-colors"
          >
            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
            Back to Top
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
