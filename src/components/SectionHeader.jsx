import React from 'react';
import { motion } from 'framer-motion';

export default function SectionHeader({ number, title, description, align = 'center' }) {
  const isLeft = align === 'left';
  return (
    <div className={`mb-12 flex flex-col ${isLeft ? 'items-start text-left' : 'items-center text-center'} max-w-3xl ${isLeft ? '' : 'mx-auto'}`}>
      {number && (
        <motion.span 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-xs font-mono tracking-widest text-accentCyan uppercase mb-2 block font-semibold"
        >
          {number}
        </motion.span>
      )}
      <motion.h2 
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="text-3xl md:text-4xl font-bold font-display tracking-tight text-white mb-4"
      >
        {title}
      </motion.h2>
      <div className={`h-[2px] w-20 rounded bg-gradient-to-r from-accentPurple to-accentCyan mb-4 ${isLeft ? '' : 'mx-auto'}`} />
      {description && (
        <motion.p 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-slate-400 text-base md:text-lg leading-relaxed"
        >
          {description}
        </motion.p>
      )}
    </div>
  );
}
