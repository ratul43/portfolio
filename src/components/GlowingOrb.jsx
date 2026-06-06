import React from 'react';

export default function GlowingOrb({ className = '', color = 'bg-violet-600/15', size = 'w-[450px] h-[450px]' }) {
  return (
    <div
      className={`absolute rounded-full filter blur-[120px] pointer-events-none animate-pulse-slow ${size} ${color} ${className}`}
      style={{ zIndex: 0 }}
    />
  );
}
