import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaChevronRight, FaTerminal } from 'react-icons/fa';
import { BiErrorCircle, BiCheckCircle, BiChart, BiWrench } from 'react-icons/bi';
import SectionHeader from '../components/SectionHeader';
import { projects } from '../data/portfolioData';

export default function Projects() {
  return (
    <section id="projects" className="py-20 relative overflow-hidden bg-grid-pattern border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <SectionHeader
          number="04. PORTFOLIO"
          title="Featured Projects"
          description="A showcase of full-stack engineering builds. Each project is deconstructed by the actual business problems solved and system performance gains achieved."
        />

        {/* Project List */}
        <div className="flex flex-col gap-24 mt-16">
          {projects.map((project, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <motion.div
                key={project.name}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
              >
                
                {/* Tech Stack & Showcase Visual Block (Col span 5) */}
                <div className={`lg:col-span-5 flex flex-col justify-between p-6 md:p-8 glass-panel rounded-2xl border border-white/5 bg-gradient-to-b from-white/[0.01] to-[#040118]/80 text-left relative overflow-hidden glow-hover min-h-[350px] ${
                  isEven ? 'lg:order-1' : 'lg:order-2'
                }`}>
                  {/* Decorative background glow */}
                  <div className="absolute -top-12 -left-12 w-48 h-48 rounded-full bg-accentPurple/10 filter blur-3xl pointer-events-none" />
                  
                  {/* Visual Header */}
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <span className="text-[10px] font-mono text-accentCyan uppercase tracking-widest">System Build</span>
                      <h4 className="text-2xl font-bold font-display text-white mt-1">{project.name}</h4>
                    </div>
                    <div className="flex items-center gap-3">
                      <a 
                        href={project.github} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-slate-400 hover:text-white transition-colors text-lg"
                        aria-label={`${project.name} GitHub Repository`}
                      >
                        <FaGithub />
                      </a>
                      <a 
                        href={project.demo} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-slate-400 hover:text-white transition-colors text-base"
                        aria-label={`${project.name} Live Demo`}
                      >
                        <FaExternalLinkAlt />
                      </a>
                    </div>
                  </div>

                  {/* Highlight Features Block */}
                  <div className="mb-6 flex-grow">
                    <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block mb-3">Core Engine Specifications</span>
                    <ul className="space-y-2">
                      {project.features.map((feat, fidx) => (
                        <li key={fidx} className="flex items-start gap-2 text-xs text-slate-300">
                          <FaChevronRight className="text-[8px] text-accentCyan mt-1.5 flex-shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Technology Badges */}
                  <div>
                    <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block mb-2">Build stack</span>
                    <div className="flex flex-wrap gap-1.5">
                      {project.techs.map((tech) => (
                        <span 
                          key={tech} 
                          className="px-2 py-1 bg-white/5 border border-white/10 text-[10px] font-mono rounded text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                </div>

                {/* Problem-Solution-Impact Analytical Block (Col span 7) */}
                <div className={`lg:col-span-7 flex flex-col justify-between p-6 md:p-8 glass-panel rounded-2xl border border-white/5 text-left bg-black/[0.15] ${
                  isEven ? 'lg:order-2' : 'lg:order-1'
                }`}>
                  
                  {/* Top Tag */}
                  <div className="flex items-center gap-2 mb-6 border-b border-white/5 pb-4">
                    <span className="px-2 py-0.5 bg-accentPurple/10 border border-accentPurple/20 text-[10px] font-mono rounded text-accentPurple uppercase">
                      Operational Analysis
                    </span>
                    <span className="text-slate-500 text-xs font-mono">{project.subtitle}</span>
                  </div>

                  {/* The PSI Structure */}
                  <div className="space-y-6">
                    
                    {/* Problem */}
                    <div className="flex gap-4">
                      <div className="w-6 h-6 rounded bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-400 mt-1 flex-shrink-0">
                        <BiErrorCircle className="text-lg" />
                      </div>
                      <div>
                        <h5 className="text-sm font-semibold font-display text-white uppercase tracking-wider">The Problem</h5>
                        <p className="text-sm text-slate-400 mt-1 leading-relaxed">{project.problem}</p>
                      </div>
                    </div>

                    {/* Solution */}
                    <div className="flex gap-4">
                      <div className="w-6 h-6 rounded bg-green-500/10 border border-green-500/20 flex items-center justify-center text-green-400 mt-1 flex-shrink-0">
                        <BiCheckCircle className="text-lg" />
                      </div>
                      <div>
                        <h5 className="text-sm font-semibold font-display text-white uppercase tracking-wider">The Solution</h5>
                        <p className="text-sm text-slate-400 mt-1 leading-relaxed">{project.solution}</p>
                      </div>
                    </div>

                    {/* Impact */}
                    <div className="flex gap-4">
                      <div className="w-6 h-6 rounded bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 mt-1 flex-shrink-0">
                        <BiChart className="text-lg" />
                      </div>
                      <div>
                        <h5 className="text-sm font-semibold font-display text-white uppercase tracking-wider">The Engineering Impact</h5>
                        <p className="text-sm text-accentCyan mt-1 font-sans leading-relaxed font-medium">{project.impact}</p>
                      </div>
                    </div>

                  </div>

                  {/* Challenge Overcome Box */}
                  <div className="mt-8 p-4 bg-[#0a0618] border border-violet-500/15 rounded-lg flex items-start gap-3">
                    <BiWrench className="text-xl text-accentPurple mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block">Technical Challenge Overcome</span>
                      <p className="text-xs text-slate-300 leading-relaxed mt-1 font-mono">{project.challenges}</p>
                    </div>
                  </div>

                </div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
