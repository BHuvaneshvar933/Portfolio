import { Link } from "react-router-dom";
import { Mail, MapPin, Linkedin, Twitter, Github, Instagram, ArrowUpRight } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="relative text-white z-50 w-full bg-[#050505] border-t border-neutral-900 overflow-hidden pt-20 pb-10">
      {/* Background glow effects */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-purple-900/10 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-8 mb-16">
          
          {/* Brand & Bio Section (Takes up 5 columns on desktop) */}
          <div className="md:col-span-12 lg:col-span-5 flex flex-col items-start">
            <Link to="/" className="text-2xl font-black mb-4 tracking-tighter flex items-center gap-2">
              <span className="text-white">C BHUVANESHVAR</span>
              <span className="bg-gradient-to-r from-purple-400 to-purple-600 text-transparent bg-clip-text">REDDY</span>
            </Link>
            <p className="text-neutral-400 text-base md:text-lg mb-8 max-w-md leading-relaxed">
              Backend Engineer passionate about building scalable architectures, real-time systems, and shipping resilient products.
            </p>
            
            {/* Minimal CTA */}
            <div className="w-full max-w-sm p-[1px] rounded-2xl bg-gradient-to-br from-purple-500/30 to-transparent">
              <div className="bg-neutral-950/80 backdrop-blur-md rounded-2xl p-6 flex flex-col gap-4">
                <h3 className="font-semibold text-white">Ready to collaborate?</h3>
                <Link to="/contact">
                  <button className="w-full flex items-center justify-between px-5 py-3 bg-white text-black rounded-xl font-bold hover:bg-neutral-200 transition-colors group">
                    <span>Get in touch</span>
                    <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </button>
                </Link>
              </div>
            </div>
          </div>

          {/* Quick Links (Takes up 3 columns) */}
          <div className="md:col-span-6 lg:col-span-3 lg:col-start-7 flex flex-col">
            <h4 className="text-white font-bold mb-6 text-lg tracking-wide">Navigation</h4>
            <ul className="space-y-4">
              <li>
                <a href="#home" className="text-neutral-400 hover:text-purple-400 transition-colors inline-block hover:translate-x-1 transform duration-200">Home</a>
              </li>
              <li>
                <a href="#about" className="text-neutral-400 hover:text-purple-400 transition-colors inline-block hover:translate-x-1 transform duration-200">About Me</a>
              </li>
              <li>
                <a href="#work" className="text-neutral-400 hover:text-purple-400 transition-colors inline-block hover:translate-x-1 transform duration-200">Projects</a>
              </li>
              <li>
                <a href="#features" className="text-neutral-400 hover:text-purple-400 transition-colors inline-block hover:translate-x-1 transform duration-200">Services</a>
              </li>
              <li>
                <Link to="/contact" className="text-neutral-400 hover:text-purple-400 transition-colors inline-block hover:translate-x-1 transform duration-200">Contact</Link>
              </li>
            </ul>
          </div>

          {/* Contact & Socials (Takes up 3 columns) */}
          <div className="md:col-span-6 lg:col-span-3 flex flex-col">
            <h4 className="text-white font-bold mb-6 text-lg tracking-wide">Connect</h4>
            
            <div className="space-y-4 mb-8">
              <a href="mailto:bhuvaneshvar933@gmail.com" className="flex items-center gap-3 text-neutral-400 hover:text-white transition-colors group">
                <div className="w-10 h-10 rounded-full bg-neutral-900 flex items-center justify-center group-hover:bg-purple-900/30 group-hover:text-purple-400 transition-colors">
                  <Mail className="w-4 h-4" />
                </div>
                <span className="text-sm">bhuvaneshvar933@gmail.com</span>
              </a>
              <div className="flex items-center gap-3 text-neutral-400">
                <div className="w-10 h-10 rounded-full bg-neutral-900 flex items-center justify-center">
                  <MapPin className="w-4 h-4" />
                </div>
                <span className="text-sm">India</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <a href="https://www.linkedin.com/in/c-bhuvaneshvar-reddy-01b985279/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-neutral-900 flex items-center justify-center text-neutral-400 hover:bg-purple-600 hover:text-white transition-all transform hover:-translate-y-1">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="https://x.com/C_Bhuvaneshvar" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-neutral-900 flex items-center justify-center text-neutral-400 hover:bg-purple-600 hover:text-white transition-all transform hover:-translate-y-1">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="https://github.com/BHuvaneshvar933" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-neutral-900 flex items-center justify-center text-neutral-400 hover:bg-purple-600 hover:text-white transition-all transform hover:-translate-y-1">
                <Github className="w-4 h-4" />
              </a>
              <a href="https://www.instagram.com/bhuvan_054/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-neutral-900 flex items-center justify-center text-neutral-400 hover:bg-purple-600 hover:text-white transition-all transform hover:-translate-y-1">
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-neutral-900 flex justify-center items-center">
          <p className="text-neutral-500 text-sm text-center">
            © {currentYear} C Bhuvaneshvar Reddy. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
