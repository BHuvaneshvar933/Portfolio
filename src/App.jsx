import { useState } from "react";
import { MotionConfig } from "framer-motion";
import ParticleCanvas from "./components/ParticleCanvas";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import EducationCerts from "./components/EducationCerts";
import Profiles from "./components/Profiles";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ResumeModal from "./components/ResumeModal";

const App = () => {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#06060b] text-slate-50 relative">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <ParticleCanvas />
        <Navbar />

        <main id="main-content" className="relative z-10 pb-20 md:pb-0">
          <Hero onOpenResume={() => setResumeOpen(true)} />
          <About />
          <Projects />
          <Skills />
          <EducationCerts />
          <Profiles />
          <Contact />
        </main>

        <Footer />

        <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
      </div>
    </MotionConfig>
  );
};

export default App;
