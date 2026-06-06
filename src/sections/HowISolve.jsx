import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaArrowRight } from 'react-icons/fa';
import SectionHeader from '../components/SectionHeader';
import { problemSolvingFramework } from '../data/portfolioData';

export default function HowISolve() {
  const [hoveredStep, setHoveredStep] = useState(null);

  return (
    <section id="framework" className="py-20 relative overflow-hidden bg-[#030014]/60 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <SectionHeader
          number="03. METHODOLOGY"
          title="How I Solve Problems"
          description="Software engineering is about architecture and impact, not just syntax. Here is my operational blueprint."
        />

        {/* Visual Connected Pipeline */}
        <div className="relative mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          {/* Decorative Connecting Lines (Desktop only) */}
          <div className="hidden lg:block absolute top-1/2 left-4 right-4 h-[1px] bg-gradient-to-r from-accentPurple/20 via-accentCyan/20 to-accentPurple/20 -z-10 -translate-y-1/2 pointer-events-none" />

          {problemSolvingFramework.map((item, index) => {
            const IconComponent = item.icon;
            const isHovered = hoveredStep === index;
            
            return (
              <motion.div
                key={item.step}
                className="glass-panel p-6 rounded-2xl border border-white/5 flex flex-col text-left group hover:border-accentCyan/30 transition-all duration-300 relative"
                onMouseEnter={() => setHoveredStep(index)}
                onMouseLeave={() => setHoveredStep(null)}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                {/* Large Background Numeric Indicator */}
                <div className="absolute top-4 right-6 text-7xl font-bold font-display text-white/[0.02] group-hover:text-accentCyan/[0.04] transition-all pointer-events-none font-mono">
                  0{item.step}
                </div>

                {/* Step Icon */}
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 border transition-all duration-300 ${
                  isHovered 
                    ? 'bg-gradient-to-r from-accentPurple to-accentCyan text-white border-transparent shadow-[0_4px_15px_rgba(139,92,246,0.3)] scale-110' 
                    : 'bg-white/5 border-white/10 text-slate-300'
                }`}>
                  <IconComponent className="text-2xl" />
                </div>

                {/* Content */}
                <span className="text-xs font-mono text-accentCyan mb-1 block uppercase tracking-wider font-semibold">
                  Phase 0{item.step}
                </span>
                
                <h3 className="text-xl font-bold font-display text-white mb-3 group-hover:text-accentCyan transition-colors">
                  {item.title}
                </h3>
                
                <p className="text-sm text-slate-400 mb-6 leading-relaxed flex-grow">
                  {item.description}
                </p>

                {/* Emphasis highlight block (Engineering focus) */}
                <div className="pt-4 border-t border-white/5 mt-auto">
                  <span className="text-xs font-mono text-slate-300 leading-normal block">
                    {item.emphasis}
                  </span>
                </div>

                {/* Connector Arrow (Desktop only - hides on final step) */}
                {index < 5 && (
                  <div className="hidden lg:flex absolute top-1/2 -right-6 translate-y-[-50%] w-6 h-6 items-center justify-center text-slate-600 group-hover:text-accentCyan transition-colors pointer-events-none z-20">
                    <FaArrowRight className="text-xs" />
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Visual Summary Box */}
        <motion.div 
          className="mt-16 glass-panel p-8 rounded-2xl border border-white/5 max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-6 text-left relative overflow-hidden"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-accentPurple to-accentCyan" />
          
          <div className="flex-1">
            <h4 className="text-lg font-bold font-display text-white mb-2">The Solution Impact Standard</h4>
            <p className="text-sm text-slate-400 leading-relaxed">
              "When building full stack systems, writing lines of code represents only 20% of the lifecycle. The remaining 80% requires critical planning, caching integration, security parameters design, and performance audits. My primary goal is code reliability under load."
            </p>
          </div>
          <div className="text-xs font-mono text-slate-500 uppercase tracking-widest border border-white/10 rounded px-4 py-2 bg-white/5">
            Engineering Codebase
          </div>
        </motion.div>

      </div>
    </section>
  );
}
