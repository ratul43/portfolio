import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaStar, FaCodeBranch, FaRegDotCircle } from 'react-icons/fa';
import { BiGitCommit, BiCodeCurly, BiGitPullRequest, BiGrid } from 'react-icons/bi';
import SectionHeader from '../components/SectionHeader';

// Static Data for Github statistics mockup
const stats = [
  { label: 'Total Commits', value: '1,424', icon: BiGitCommit },
  { label: 'PRs Merged', value: '98', icon: BiGitPullRequest },
  { label: 'Stars Earned', value: '42', icon: FaStar },
  { label: 'Featured Repos', value: '3', icon: FaCodeBranch },
];

const languages = [
  { name: 'JavaScript', percent: 45, color: 'bg-yellow-400' },
  { name: 'React', percent: 30, color: 'bg-cyan-400' },
  { name: 'Node.js / Express', percent: 15, color: 'bg-green-500' },
  { name: 'MongoDB / Mongoose', percent: 10, color: 'bg-emerald-600' },
];

const mockRepos = [
  {
    name: 'devflow-forum',
    desc: 'Q&A engine for engineering teams featuring sub-second query indexing, Markdown execution, and JWT routing layers.',
    lang: 'JavaScript',
    langColor: 'bg-yellow-400',
    stars: 28,
    forks: 7
  },
  {
    name: 'apextask-board',
    desc: 'Collaborative Kanban layout dashboard leveraging Socket.io sync, optimistic state lock, and burndown meters.',
    lang: 'JavaScript',
    langColor: 'bg-yellow-400',
    stars: 12,
    forks: 3
  }
];

// Helper to generate contributions grid
// We render 18 weeks (18 columns * 7 rows) which fits perfectly on all screens
const generateContributionData = () => {
  const data = [];
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
  
  for (let col = 0; col < 24; col++) {
    const column = [];
    for (let row = 0; row < 7; row++) {
      // Generate realistic contribution levels (0 to 4)
      let level = 0;
      const rand = Math.random();
      if (rand > 0.85) level = 4;
      else if (rand > 0.70) level = 3;
      else if (rand > 0.50) level = 2;
      else if (rand > 0.25) level = 1;
      
      const count = level === 0 ? 0 : Math.floor(Math.random() * (level * 3)) + 1;
      column.push({ level, count });
    }
    data.push(column);
  }
  return data;
};

const contributionMatrix = generateContributionData();

export default function GitHubShowcase() {
  const [hoveredTile, setHoveredTile] = useState(null);

  return (
    <section id="github" className="py-20 relative overflow-hidden bg-[#030014]/60 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <SectionHeader
          number="07. CLOUD ACTIVITY"
          title="GitHub Engineering Showcase"
          description="Visual metrics summarizing actual code output volumes, language distributions, and commit frequency logs."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mt-12">
          
          {/* Contribution Tracker & Language Metrics (Col span 8) */}
          <div className="lg:col-span-8 flex flex-col justify-between p-6 md:p-8 glass-panel rounded-2xl border border-white/5 text-left bg-black/[0.1]">
            <div>
              <div className="flex justify-between items-center mb-6">
                <div>
                  <span className="text-[10px] font-mono text-accentCyan uppercase tracking-widest">Git Observer v2.1</span>
                  <h4 className="text-lg font-bold font-display text-white mt-1">Commit Activity Logs</h4>
                </div>
                <div className="text-xs font-mono text-slate-500 flex items-center gap-1">
                  <BiGrid />
                  <span>Interactive Grid</span>
                </div>
              </div>

              {/* Grid Block */}
              <div className="overflow-x-auto pb-4 scrollbar-thin">
                <div className="flex gap-[3px] min-w-[380px] p-2 bg-[#040110] border border-white/5 rounded-lg justify-center">
                  {contributionMatrix.map((week, wIdx) => (
                    <div key={wIdx} className="flex flex-col gap-[3px]">
                      {week.map((day, dIdx) => {
                        // Level colors
                        let colorClass = 'bg-[#0f0b24]'; // 0
                        if (day.level === 1) colorClass = 'bg-emerald-950/40';
                        if (day.level === 2) colorClass = 'bg-emerald-900/60';
                        if (day.level === 3) colorClass = 'bg-emerald-600/80';
                        if (day.level === 4) colorClass = 'bg-emerald-400';

                        return (
                          <div
                            key={dIdx}
                            onMouseEnter={() => setHoveredTile({ wIdx, dIdx, count: day.count })}
                            onMouseLeave={() => setHoveredTile(null)}
                            className={`w-[12px] h-[12px] rounded-[2px] transition-all cursor-pointer hover:scale-125 hover:shadow-[0_0_5px_rgba(52,211,153,0.5)] ${colorClass}`}
                          />
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>

              {/* Tooltip text area */}
              <div className="h-6 mt-2 text-center text-xs font-mono">
                {hoveredTile ? (
                  <span className="text-accentCyan animate-pulse">
                    {hoveredTile.count} contributions logged on matrix coordinate [{hoveredTile.wIdx}, {hoveredTile.dIdx}]
                  </span>
                ) : (
                  <span className="text-slate-500">Hover over matrix coordinates to scan database entries</span>
                )}
              </div>
            </div>

            {/* Language breakout */}
            <div className="mt-8 border-t border-white/5 pt-6">
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block mb-4">Tech Stack Composition Meter</span>
              <div className="w-full h-2 rounded-full overflow-hidden bg-white/5 flex mb-4">
                {languages.map((lang) => (
                  <div
                    key={lang.name}
                    className={`h-full ${lang.color}`}
                    style={{ width: `${lang.percent}%` }}
                    title={`${lang.name}: ${lang.percent}%`}
                  />
                ))}
              </div>
              <div className="flex flex-wrap gap-x-6 gap-y-2">
                {languages.map((lang) => (
                  <div key={lang.name} className="flex items-center gap-2 text-xs font-mono">
                    <span className={`w-2.5 h-2.5 rounded-full ${lang.color}`} />
                    <span className="text-slate-300">{lang.name}</span>
                    <span className="text-slate-500">({lang.percent}%)</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Quick Stats Grid & Repos (Col span 4) */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            
            {/* Quick Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat) => {
                const IconComp = stat.icon;
                return (
                  <div key={stat.label} className="glass-panel p-4 rounded-xl border border-white/5 text-left">
                    <IconComp className="text-xl text-accentCyan mb-2" />
                    <span className="text-2xl font-bold font-display text-white block">
                      {stat.value}
                    </span>
                    <span className="text-[10px] font-mono text-slate-500 uppercase block mt-1">
                      {stat.label}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Simulated Repo Cards */}
            <div className="glass-panel p-6 rounded-xl border border-white/5 text-left flex-grow flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block mb-4">Repository Highlights</span>
                <div className="space-y-4">
                  {mockRepos.map((repo) => (
                    <a
                      key={repo.name}
                      href="https://github.com/khatim-musabbir"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block p-3 rounded-lg bg-white/[0.02] border border-white/5 hover:border-accentCyan/30 transition-all group"
                    >
                      <div className="flex justify-between items-center mb-1">
                        <h5 className="text-xs font-mono font-bold text-white group-hover:text-accentCyan transition-colors">
                          {repo.name}
                        </h5>
                        <div className="flex items-center gap-1.5 text-[10px] text-slate-400">
                          <FaStar className="text-[8px] text-yellow-500" />
                          <span>{repo.stars}</span>
                        </div>
                      </div>
                      <p className="text-[10px] text-slate-400 leading-normal line-clamp-2">
                        {repo.desc}
                      </p>
                      <div className="flex gap-3 mt-2 text-[8px] font-mono text-slate-500">
                        <span className="flex items-center gap-1">
                          <span className={`w-1.5 h-1.5 rounded-full ${repo.langColor}`} />
                          {repo.lang}
                        </span>
                        <span>Forks: {repo.forks}</span>
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-white/5 flex justify-end">
                <a
                  href="https://github.com/khatim-musabbir"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-mono text-accentCyan hover:text-white transition-colors"
                >
                  <FaGithub className="text-sm" />
                  <span>View GitHub Account</span>
                </a>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
