import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import {
  Home,
  User,
  FolderGit2,
  Cpu,
  GraduationCap,
  Share2,
  Mail,
} from "lucide-react";
import { NAV_ITEMS } from "../data/portfolioData";

const MOBILE_ICONS = {
  home: Home,
  about: User,
  projects: FolderGit2,
  skills: Cpu,
  education: GraduationCap,
  profiles: Share2,
  contact: Mail,
};

const Navbar = () => {
  const [activeId, setActiveId] = useState("home");
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      Boolean
    );
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setActiveId(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      {/* Top Scroll Progress Bar */}
      <motion.div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-purple-500 via-fuchsia-400 to-purple-600 origin-left z-50"
        style={{ scaleX }}
      />

      {/* Sticky Desktop / Tablet Floating Pill Navbar */}
      <header className="hidden md:flex fixed top-4 left-0 right-0 z-40 justify-center px-4 pointer-events-none">
        <nav
          aria-label="Primary Navigation"
          className="pointer-events-auto flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-[#0b0b14]/80 backdrop-blur-xl border border-purple-500/20 shadow-[0_8px_30px_rgba(0,0,0,0.6)]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                aria-current={isActive ? "page" : undefined}
                className={`relative px-3.5 py-1.5 rounded-full text-sm font-medium transition-colors ${
                  isActive
                    ? "text-white"
                    : "text-slate-400 hover:text-slate-100"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-nav-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-purple-600/25 border border-purple-400/50 shadow-[0_0_16px_rgba(168,85,247,0.35)] -z-10"
                  />
                )}
                {item.label}
              </a>
            );
          })}
        </nav>
      </header>

      {/* Mobile Sticky Bottom App-Style Dock */}
      <nav
        aria-label="Mobile Navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#080810]/92 backdrop-blur-xl border-t border-purple-500/20 px-1.5 py-1.5"
      >
        <ul className="grid grid-cols-7 gap-0.5">
          {NAV_ITEMS.map((item) => {
            const Icon = MOBILE_ICONS[item.id];
            const isActive = activeId === item.id;
            return (
              <li key={item.id} className="min-w-0">
                <a
                  href={`#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  aria-current={isActive ? "page" : undefined}
                  className={`flex flex-col items-center justify-center gap-0.5 py-1.5 px-0.5 rounded-xl text-[9.5px] leading-none font-medium transition-colors ${
                    isActive
                      ? "text-purple-200 bg-purple-600/25 border border-purple-400/40"
                      : "text-slate-400 hover:text-slate-200 border border-transparent"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span className="truncate max-w-full">{item.mobileLabel || item.label}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
};

export default Navbar;
