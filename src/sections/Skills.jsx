import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionHeader from '../components/SectionHeader';
import { skills } from '../data/portfolioData';

export default function Skills() {
  const [activeTab, setActiveTab] = useState('All');
  
  const categories = ['All', ...skills.map(s => s.category)];

  const filteredSkills = activeTab === 'All' 
    ? skills.flatMap(s => s.items)
    : skills.find(s => s.category === activeTab)?.items || [];

  return (
    <section id="skills" className="py-20 relative overflow-hidden bg-grid-pattern border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <SectionHeader
          number="02. SKILLS"
          title="Technical Arsenal & Stack"
          description="A categorized listing of technologies I use to build secure, robust, and responsive web applications."
        />

        {/* Tab Controls */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-4 py-2 text-xs md:text-sm font-mono rounded-lg border transition-all duration-300 ${
                activeTab === cat
                  ? 'bg-gradient-to-r from-accentPurple to-accentCyan text-white border-transparent shadow-[0_4px_15px_rgba(139,92,246,0.3)]'
                  : 'bg-white/5 border-white/10 text-slate-400 hover:text-white hover:bg-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid Display */}
        <motion.div 
          layout
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 min-h-[300px]"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill) => {
              const IconComponent = skill.icon;
              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  key={skill.name}
                  className="glass-panel p-5 rounded-xl border border-white/5 flex flex-col items-center justify-center text-center group hover:border-accentCyan/30 transition-all duration-300 shadow-lg cursor-default"
                >
                  {/* Glowing hover dot inside badge */}
                  <div className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-accentCyan/0 group-hover:bg-accentCyan/80 transition-all" />
                  
                  <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mb-3 border border-white/10 group-hover:bg-white/10 group-hover:scale-110 transition-all duration-300">
                    <IconComponent className={`text-2xl ${skill.color} transition-transform duration-300`} />
                  </div>
                  
                  <span className="text-sm font-medium text-slate-200 group-hover:text-white transition-colors">
                    {skill.name}
                  </span>
                  
                  <span className="text-[10px] font-mono text-slate-500 mt-1 uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    Active Stack
                  </span>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Category Details View (Optional extra premium feel) */}
        {activeTab === 'All' && (
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            {skills.slice(0, 3).map((sec, i) => (
              <div key={sec.category} className="glass-panel p-6 rounded-xl border border-white/5">
                <span className="text-xs font-mono text-accentCyan uppercase block mb-2">02.{i+1} Integration Matrix</span>
                <h4 className="text-lg font-bold font-display text-white mb-3">{sec.category} Layer</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {sec.category === 'Frontend' && "Designing client-side layers prioritizing fluid interactions, screen responsiveness, loading speed metrics, and accessible DOM structures."}
                  {sec.category === 'Backend' && "Engineering robust application servers using Node and Express with optimized endpoints, modular middleware integration, and secure error routing."}
                  {sec.category === 'Database' && "Structuring secure non-relational database schemes using MongoDB, utilizing indexing parameters, transactional calls, and clean validation patterns."}
                </p>
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
}
