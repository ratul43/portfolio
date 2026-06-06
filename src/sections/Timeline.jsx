import React from 'react';
import { motion } from 'framer-motion';
import { BiTimeFive, BiRightArrowAlt } from 'react-icons/bi';
import SectionHeader from '../components/SectionHeader';
import { learningJourney } from '../data/portfolioData';

export default function Timeline() {
  return (
    <section id="journey" className="py-20 relative overflow-hidden bg-grid-pattern border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <SectionHeader
          number="06. EVOLUTION"
          title="Learning Journey"
          description="A timeline highlighting technical milestones, shifting from fundamental scripting logic to full-stack systems engineering."
        />

        {/* Timeline body */}
        <div className="relative max-w-4xl mx-auto mt-16 pb-12">
          
          {/* Vertical Center Track (Left-aligned on mobile, center-aligned on md+) */}
          <div className="absolute top-0 bottom-0 left-6 md:left-1/2 w-[2px] bg-white/5 -translate-x-[1px] pointer-events-none" />

          {learningJourney.map((milestone, idx) => {
            const isLeft = idx % 2 === 0;
            const isCurrent = milestone.status === 'learning';
            
            return (
              <div 
                key={milestone.title}
                className={`relative flex flex-col md:flex-row items-stretch mb-12 md:mb-16 last:mb-0 ${
                  isLeft ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Node Dot Indicator on the center track line */}
                <div className={`absolute top-6 left-6 md:left-1/2 w-4 h-4 rounded-full -translate-x-1/2 flex items-center justify-center z-10 ${
                  isCurrent 
                    ? 'bg-accentCyan shadow-[0_0_15px_rgba(6,182,212,0.8)] animate-pulse' 
                    : 'bg-accentPurple shadow-[0_0_10px_rgba(139,92,246,0.4)]'
                }`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${isCurrent ? 'bg-white' : 'bg-darkBg'}`} />
                </div>

                {/* Left/Right Card column spacing (takes up 50% width on desktop) */}
                <div className="w-full md:w-1/2 pl-12 md:pl-0 md:px-8 text-left">
                  <motion.div
                    className={`glass-panel p-6 rounded-xl border border-white/5 hover:border-white/10 transition-all ${
                      isCurrent ? 'border-accentCyan/30 bg-accentCyan/[0.01]' : ''
                    }`}
                    initial={{ opacity: 0, x: isLeft ? 30 : -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.5, delay: idx * 0.08 }}
                  >
                    <div className="flex justify-between items-center gap-4 mb-3">
                      <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest flex items-center gap-1">
                        <BiTimeFive className="text-xs text-accentCyan" />
                        {milestone.period}
                      </span>
                      {isCurrent && (
                        <span className="px-2 py-0.5 bg-accentCyan/10 border border-accentCyan/30 text-[9px] font-mono rounded text-accentCyan uppercase animate-pulse">
                          Current Focus
                        </span>
                      )}
                    </div>

                    <h4 className="text-lg font-bold font-display text-white mb-2">
                      {milestone.title}
                    </h4>

                    <p className="text-xs md:text-sm text-slate-400 leading-relaxed font-sans">
                      {milestone.description}
                    </p>

                    {isCurrent && (
                      <div className="mt-4 pt-3 border-t border-white/5 flex items-center gap-1.5 text-[10px] font-mono text-accentCyan">
                        <span>Researching Architecture patterns</span>
                        <BiRightArrowAlt />
                      </div>
                    )}
                  </motion.div>
                </div>

                {/* Empty column to pad opposite side on md+ layout */}
                <div className="hidden md:block w-1/2" />

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
