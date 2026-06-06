import React from 'react';
import { motion } from 'framer-motion';
import { FaArrowRight, FaDownload, FaEnvelope } from 'react-icons/fa';
import GlowingOrb from '../components/GlowingOrb';
import { developerInfo } from '../data/portfolioData';

export default function Hero() {
  const handleScrollTo = (id) => {
    const element = document.querySelector(id);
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

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
  };

  return (
    <section 
      id="hero" 
      className="relative min-h-[90vh] flex items-center justify-center pt-24 pb-16 overflow-hidden bg-grid-pattern"
    >
      {/* Background Orbs */}
      <GlowingOrb className="-top-10 -left-10" color="bg-violet-600/15" />
      <GlowingOrb className="top-1/3 -right-20" color="bg-cyan-600/15" />

      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Intro Text (Left Column) */}
        <motion.div 
          className="lg:col-span-7 text-left flex flex-col justify-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Tag / Greeting */}
          <motion.div 
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full w-fit mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-accentCyan animate-ping" />
            <span className="text-xs font-mono tracking-wider text-slate-300">Open to New Opportunities</span>
          </motion.div>

          {/* Heading */}
          <motion.h1 
            variants={itemVariants}
            className="text-4xl md:text-5xl lg:text-6xl font-bold font-display tracking-tight text-white mb-4 leading-tight"
          >
            Hi, I'm <span className="text-gradient-purple-cyan font-extrabold">{developerInfo.name}</span>
          </motion.h1>

          <motion.h2 
            variants={itemVariants}
            className="text-2xl md:text-3xl font-semibold text-slate-200 mb-6 font-display"
          >
            {developerInfo.title}
          </motion.h2>

          {/* Tagline */}
          <motion.p 
            variants={itemVariants}
            className="text-lg text-slate-400 max-w-xl mb-8 leading-relaxed font-sans"
          >
            {developerInfo.tagline}
            <span className="block mt-2 text-sm text-accentCyan font-mono">
              Solving complex business challenges through robust full-stack engineering.
            </span>
          </motion.p>

          {/* Action CTAs */}
          <motion.div 
            variants={itemVariants}
            className="flex flex-wrap gap-4 items-center"
          >
            <button
              onClick={() => handleScrollTo('#projects')}
              className="px-6 py-3 bg-gradient-to-r from-accentPurple to-accentCyan text-white font-medium rounded-lg shadow-lg shadow-violet-500/20 hover:shadow-violet-500/35 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-2"
            >
              View Projects
              <FaArrowRight className="text-xs" />
            </button>
            
            <button
              onClick={() => handleScrollTo('#contact')}
              className="px-6 py-3 bg-white/5 border border-white/10 hover:bg-white/10 text-white font-medium rounded-lg transition-all flex items-center gap-2 hover:border-white/20 active:scale-[0.98]"
            >
              Contact Me
              <FaEnvelope className="text-xs" />
            </button>

            <a
              href={developerInfo.resumeUrl}
              download
              className="px-6 py-3 text-slate-400 hover:text-white transition-colors flex items-center gap-2 text-sm font-mono border border-transparent hover:border-white/5 rounded-lg"
            >
              <FaDownload className="text-xs" />
              Download Resume
            </a>
          </motion.div>
        </motion.div>

        {/* Premium Coding IDE / Terminal Widget (Right Column) */}
        <motion.div 
          className="lg:col-span-5 w-full"
          initial={{ opacity: 0, x: 50, scale: 0.95 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
        >
          <div className="w-full glass-panel rounded-xl overflow-hidden border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] glow-hover">
            {/* Header / Tabs */}
            <div className="bg-[#0b0c16] px-4 py-3 border-b border-white/5 flex items-center justify-between">
              <div className="flex gap-2">
                <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
                <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block" />
                <span className="w-3 h-3 rounded-full bg-green-500/80 inline-block" />
              </div>
              <span className="text-xs font-mono text-slate-500">khatim-musabbir.js</span>
              <div className="w-4" /> {/* Spacer */}
            </div>

            {/* Code Body */}
            <div className="p-6 font-mono text-xs md:text-sm text-left overflow-x-auto bg-[#03020c]/90 leading-relaxed">
              <div className="text-slate-500">// Initialize Developer Object</div>
              <div className="mt-1">
                <span className="text-accentPurple">const</span> developer <span className="text-accentCyan">=</span> {'{'}
              </div>
              <div className="pl-4 mt-1">
                name: <span className="text-green-400">"{developerInfo.name}"</span>,
              </div>
              <div className="pl-4">
                role: <span className="text-green-400">"Full Stack Web Developer"</span>,
              </div>
              <div className="pl-4">
                academics: <span className="text-green-400">"Computer Science Student"</span>,
              </div>
              <div className="pl-4">
                philosophy: <span className="text-yellow-400">"Solve business problems with tech"</span>,
              </div>
              <div className="pl-4">
                stack: <span className="text-slate-300">[</span>
                <span className="text-green-400">"MongoDB"</span>, <span className="text-green-400">"Express"</span>, 
                <span className="text-green-400">"React"</span>, <span className="text-green-400">"Node"</span>
                <span className="text-slate-300">]</span>,
              </div>
              <div className="pl-4">
                engineeringMindset: <span className="text-accentCyan">true</span>,
              </div>
              <div className="pl-4">
                solveProblem: <span className="text-slate-300">(</span>issue<span className="text-slate-300">)</span> <span className="text-accentCyan">=&gt;</span> {'{'}
              </div>
              <div className="pl-8 text-slate-500">// Problem → Solution → Impact</div>
              <div className="pl-8">
                <span className="text-accentPurple">const</span> plan <span className="text-accentCyan">=</span> research<span className="text-slate-300">(</span>issue<span className="text-slate-300">)</span>;
              </div>
              <div className="pl-8">
                <span className="text-accentPurple">const</span> system <span className="text-accentCyan">=</span> architectRules<span className="text-slate-300">(</span>plan<span className="text-slate-300">)</span>;
              </div>
              <div className="pl-8">
                <span className="text-accentPurple">return</span> deployToProduction<span className="text-slate-300">(</span>system<span className="text-slate-300">)</span>;
              </div>
              <div className="pl-4">{'}'}</div>
              <div>{'};'}</div>
              
              <div className="mt-4 text-slate-500">// Output to console</div>
              <div>
                developer<span className="text-accentCyan">.</span>solveProblem<span className="text-slate-300">(</span><span className="text-green-400">"redundant operations"</span><span className="text-slate-300">)</span>;
              </div>
              <div className="text-accentCyan mt-1">&gt; System optimization completed. 40% performance gain.</div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
