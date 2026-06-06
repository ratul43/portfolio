import React from 'react';
import { motion } from 'framer-motion';
import { BiGitBranch, BiCodeAlt, BiNetworkChart, BiCheckDouble } from 'react-icons/bi';
import SectionHeader from '../components/SectionHeader';
import { developerInfo } from '../data/portfolioData';

const stats = [
  {
    title: 'Code Architecture',
    val: 'Scalable',
    desc: 'Structured MongoDB models & modular REST controllers.',
    icon: BiNetworkChart,
    color: 'from-violet-500/20 to-purple-500/20'
  },
  {
    title: 'Problem Focus',
    val: 'Business Impact',
    desc: 'Building technology to solve real-world bottlenecks.',
    icon: BiCheckDouble,
    color: 'from-cyan-500/20 to-blue-500/20'
  },
  {
    title: 'Academic Base',
    val: 'CS Student',
    desc: 'Strong foundation in algorithms, systems, and structures.',
    icon: BiCodeAlt,
    color: 'from-purple-500/20 to-pink-500/20'
  },
  {
    title: 'Work Ethic',
    val: 'Git Driven',
    desc: 'Frequent contributions, test automation, and documentation.',
    icon: BiGitBranch,
    color: 'from-blue-500/20 to-teal-500/20'
  }
];

export default function About() {
  return (
    <section id="about" className="py-20 relative overflow-hidden border-t border-white/5 bg-[#030014]/40">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <SectionHeader 
          number="01. ABOUT ME" 
          title="Software Engineering Mindset" 
          description="A look into my academic foundation, web building experience, and product philosophy."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mt-12">
          
          {/* Bio Description (Left Column) */}
          <motion.div 
            className="lg:col-span-6 text-left"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-bold font-display text-white mb-6">
              More than just writing code—I build solutions.
            </h3>
            
            <p className="text-slate-300 text-base leading-relaxed mb-6 font-sans">
              As a Computer Science student and MERN Stack Developer, I don't see coding as just an academic exercise. I see it as a powerful instrument to resolve tangible real-world business challenges. I am interested in how backend architectures route requests, how database indexing scales query times, and how clean component design impacts user conversion.
            </p>

            <p className="text-slate-400 text-sm leading-relaxed mb-6 font-sans">
              My engineering approach is driven by the **Problem → Solution → Impact** pipeline. I specialize in the MERN ecosystem (MongoDB, Express, React, Node) along with state-of-the-art authentication integrations (Firebase, JWT, NextAuth) and clean styling frameworks (Tailwind, DaisyUI). I constantly seek to understand how systems scale, optimize for latency, and reduce data redundancies.
            </p>

            <div className="flex flex-col gap-3 font-mono text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-accentCyan" />
                <span>Focus Areas: Scalable Web Systems, Database Architectures, Auth Solutions</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-accentPurple" />
                <span>Academic Goals: System Optimization, Distributed Networks, Performance Indexing</span>
              </div>
            </div>
          </motion.div>

          {/* Stats Grid (Right Column) */}
          <motion.div 
            className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {stats.map((stat, idx) => {
              const IconComp = stat.icon;
              return (
                <div 
                  key={stat.title}
                  className="glass-panel p-6 rounded-xl border border-white/5 flex flex-col text-left group hover:border-accentCyan/30 transition-all duration-300 relative overflow-hidden"
                >
                  {/* Subtle hover gradient background */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10`} />

                  <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center mb-4 border border-white/10 group-hover:border-accentCyan/20 transition-all">
                    <IconComp className="text-xl text-accentCyan group-hover:text-accentPurple transition-colors" />
                  </div>
                  
                  <span className="text-xs font-mono text-slate-500 uppercase tracking-wider mb-1 block">
                    {stat.title}
                  </span>
                  
                  <span className="text-xl font-bold font-display text-white mb-2 block">
                    {stat.val}
                  </span>
                  
                  <p className="text-xs text-slate-400 leading-normal">
                    {stat.desc}
                  </p>
                </div>
              );
            })}
          </motion.div>

        </div>

      </div>
    </section>
  );
}
