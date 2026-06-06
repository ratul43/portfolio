import React from 'react';
import { motion } from 'framer-motion';
import SectionHeader from '../components/SectionHeader';
import { services } from '../data/portfolioData';

export default function Services() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.08
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } }
  };

  return (
    <section id="services" className="py-20 relative overflow-hidden bg-[#030014]/40 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <SectionHeader
          number="05. CAPABILITIES"
          title="What I Can Build"
          description="Transforming business concepts and specifications into fast, reliable, and secure software applications."
        />

        {/* Services Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {services.map((serv, idx) => {
            const IconComponent = serv.icon;
            return (
              <motion.div
                key={serv.name}
                className="glass-panel p-6 rounded-xl border border-white/5 flex flex-col text-left group hover:border-accentPurple/30 transition-all duration-300 relative overflow-hidden"
                variants={cardVariants}
              >
                {/* Micro hover glow circle background */}
                <div className="absolute -bottom-8 -right-8 w-24 h-24 rounded-full bg-accentPurple/5 group-hover:bg-accentPurple/10 filter blur-xl transition-all" />

                <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 group-hover:border-accentPurple/30 flex items-center justify-center mb-5 text-accentCyan group-hover:text-accentPurple group-hover:scale-105 transition-all">
                  <IconComponent className="text-xl" />
                </div>

                <h4 className="text-lg font-bold font-display text-white mb-3 group-hover:text-accentCyan transition-colors">
                  {serv.name}
                </h4>

                <p className="text-xs text-slate-400 leading-relaxed mb-4 flex-grow">
                  {serv.description}
                </p>

                <div className="flex items-center gap-1 text-[10px] font-mono text-slate-500 group-hover:text-accentCyan transition-colors">
                  <span>MERN Ecosystem Standard</span>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
