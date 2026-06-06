import React from 'react';
import { FaGithub, FaLinkedinIn, FaRegEnvelope } from 'react-icons/fa';
import { developerInfo } from '../data/portfolioData';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleNavClick = (e, href) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer className="relative z-10 border-t border-white/5 bg-[#030014]/80 backdrop-blur-md py-12">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        {/* Brand */}
        <div className="text-center md:text-left">
          <a 
            href="#hero" 
            onClick={(e) => handleNavClick(e, '#hero')}
            className="text-xl font-bold font-display tracking-wider text-white"
          >
            Khatim<span className="text-accentCyan">.dev</span>
          </a>
          <p className="text-slate-500 text-xs mt-2 font-mono">
            &copy; {currentYear} Khatim Musabbir. All rights reserved.
          </p>
        </div>

        {/* Tagline */}
        <p className="text-sm text-slate-400 font-sans text-center max-w-sm italic hidden md:block">
          "Solving real-world problems, one deployment at a time."
        </p>

        {/* Social Connections */}
        <div className="flex gap-4">
          <a
            href={developerInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-slate-400 hover:text-white hover:border-accentPurple/40 transition-all duration-300"
            aria-label="GitHub"
          >
            <FaGithub className="text-lg" />
          </a>
          <a
            href={developerInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-slate-400 hover:text-white hover:border-accentCyan/40 transition-all duration-300"
            aria-label="LinkedIn"
          >
            <FaLinkedinIn className="text-lg" />
          </a>
          <a
            href={`mailto:${developerInfo.email}`}
            className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-slate-400 hover:text-white hover:border-accentCyan/40 transition-all duration-300"
            aria-label="Email"
          >
            <FaRegEnvelope className="text-lg" />
          </a>
        </div>
      </div>
    </footer>
  );
}
