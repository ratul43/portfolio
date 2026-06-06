import React, { useState, useEffect } from 'react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { HiMenuAlt3, HiX } from 'react-icons/hi';
import { developerInfo } from '../data/portfolioData';

const navLinks = [
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'How I Solve', href: '#framework' },
  { name: 'Projects', href: '#projects' },
  { name: 'Services', href: '#services' },
  { name: 'Journey', href: '#journey' },
  { name: 'GitHub', href: '#github' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  // Handle scroll backdrop addition
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      
      // Determine active section
      const scrollPosition = window.scrollY + 200;
      for (const link of navLinks) {
        const target = document.querySelector(link.href);
        if (target) {
          const top = target.offsetTop;
          const height = target.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(link.href);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setIsOpen(false);
    const element = document.querySelector(href);
    if (element) {
      const offset = 80; // height of navbar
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
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
      isScrolled 
        ? 'py-4 bg-darkBg/80 backdrop-blur-lg border-b border-white/5 shadow-[0_4px_30px_rgba(0,0,0,0.5)]' 
        : 'py-6 bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <a 
          href="#hero" 
          onClick={(e) => handleNavClick(e, '#hero')}
          className="text-2xl font-bold font-display tracking-wider flex items-center gap-1 group text-white"
        >
          <span>Khatim</span>
          <span className="text-accentCyan group-hover:text-accentPurple transition-colors">.dev</span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8">
          <ul className="flex items-center gap-6">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`text-sm font-mono transition-all hover:text-white relative py-2 ${
                    activeSection === link.href ? 'text-white' : 'text-slate-400'
                  }`}
                >
                  {link.name}
                  {activeSection === link.href && (
                    <span className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-accentPurple to-accentCyan rounded-full" />
                  )}
                </a>
              </li>
            ))}
          </ul>

          {/* Social Icons & Action */}
          <div className="flex items-center gap-4 border-l border-white/10 pl-6">
            <a 
              href={developerInfo.github} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-slate-400 hover:text-white transition-colors"
              aria-label="GitHub Profile"
            >
              <FaGithub className="text-xl" />
            </a>
            <a 
              href={developerInfo.linkedin} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-slate-400 hover:text-white transition-colors"
              aria-label="LinkedIn Profile"
            >
              <FaLinkedinIn className="text-xl" />
            </a>
            <a 
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="px-4 py-2 text-xs font-mono font-semibold text-accentCyan border border-accentCyan/30 rounded-md hover:bg-accentCyan/10 transition-all duration-300"
            >
              Hire Me
            </a>
          </div>
        </div>

        {/* Mobile Navigation Trigger */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden text-slate-300 hover:text-white text-2xl focus:outline-none"
          aria-label="Toggle navigation menu"
        >
          {isOpen ? <HiX /> : <HiMenuAlt3 />}
        </button>
      </div>

      {/* Mobile Drawer Overlay */}
      <div className={`fixed inset-0 top-[73px] bg-darkBg/95 backdrop-blur-md z-40 transition-transform duration-300 lg:hidden ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        <div className="flex flex-col items-center justify-start h-full pt-16 px-6 gap-8">
          <ul className="flex flex-col items-center gap-6 w-full">
            {navLinks.map((link) => (
              <li key={link.name} className="w-full text-center">
                <a
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`text-xl font-display tracking-wide block py-2 border-b border-white/5 transition-all ${
                    activeSection === link.href ? 'text-accentCyan font-medium' : 'text-slate-300'
                  }`}
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex flex-col items-center gap-6 mt-6 w-full">
            <div className="flex gap-6">
              <a 
                href={developerInfo.github} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-slate-300 hover:text-white hover:border-accentCyan/40 transition-all"
                aria-label="GitHub"
              >
                <FaGithub className="text-lg" />
              </a>
              <a 
                href={developerInfo.linkedin} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-slate-300 hover:text-white hover:border-accentCyan/40 transition-all"
                aria-label="LinkedIn"
              >
                <FaLinkedinIn className="text-lg" />
              </a>
            </div>
            <a 
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="px-8 py-3 w-2/3 text-center text-sm font-mono text-accentCyan border border-accentCyan/30 rounded-md hover:bg-accentCyan/10 transition-all duration-300"
            >
              Hire Me
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
