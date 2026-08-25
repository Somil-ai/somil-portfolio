import React, { useState } from 'react';
import { skillsData } from '../data/portfolioData';
import { Cpu, Code, Layout, Cloud, Sparkles, Terminal, CheckCircle2 } from 'lucide-react';

export default function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'Complete Matrix', icon: Sparkles },
    { id: 'ai_ml', name: 'AI & Deep Learning', icon: Cpu },
    { id: 'languages', name: 'Programming Languages', icon: Code },
    { id: 'web_fullstack', name: 'Web & 3D Canvas', icon: Layout },
    { id: 'cloud_tools', name: 'Cloud & Tooling', icon: Cloud }
  ];

  const skillGroups = [
    { key: 'ai_ml', title: 'AI, Vision & Transformers', icon: Cpu, skills: skillsData.ai_ml, color: 'from-cyan-500 to-blue-500' },
    { key: 'languages', title: 'Languages & Architecture', icon: Code, skills: skillsData.languages, color: 'from-blue-500 to-indigo-500' },
    { key: 'web_fullstack', title: 'Modern Web & 3D Canvas', icon: Layout, skills: skillsData.web_fullstack, color: 'from-indigo-500 to-purple-500' },
    { key: 'cloud_tools', title: 'Cloud, Space & Tooling', icon: Cloud, skills: skillsData.cloud_tools, color: 'from-purple-500 to-pink-500' },
  ];

  const filteredGroups = activeCategory === 'all'
    ? skillGroups
    : skillGroups.filter((g) => g.key === activeCategory);

  return (
    <section id="skills" className="relative py-24 md:py-32 overflow-hidden">
      {/* Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 font-mono text-xs mb-3">
            <span className="text-cyan-400">05 //</span> TECHNICAL MATRIX
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold text-white">
            Core Competencies & <span className="text-gradient">Skill Matrix</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-2xl mt-3 font-normal">
            Specialized toolkit spanning deep neural networks, transformer acoustics, full-stack reactive systems, and space data analytics.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-mono transition-all duration-300 ${
                  isActive
                    ? 'bg-gradient-to-r from-cyan-500 to-purple-600 text-white shadow-lg shadow-cyan-500/25 border-transparent font-semibold'
                    : 'bg-slate-900/80 text-slate-400 hover:text-slate-200 hover:bg-slate-800 border border-slate-800'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{cat.name}</span>
              </button>
            );
          })}
        </div>

        {/* Skill Groups Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredGroups.map((group) => {
            const GroupIcon = group.icon;
            return (
              <div
                key={group.key}
                className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-800/80 hover:border-cyan-500/40 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Group Title */}
                  <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-800/80">
                    <div className="w-10 h-10 rounded-2xl bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-300">
                      <GroupIcon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-display font-bold text-white">
                        {group.title}
                      </h3>
                      <span className="text-[11px] font-mono text-cyan-400">
                        {group.skills.length} SPECIALIZED MODULES
                      </span>
                    </div>
                  </div>

                  {/* Skills Progress List */}
                  <div className="space-y-5">
                    {group.skills.map((skill) => (
                      <div key={skill.name} className="space-y-1.5 group">
                        <div className="flex items-center justify-between text-xs font-mono">
                          <span className="text-slate-200 font-medium group-hover:text-cyan-300 transition-colors">
                            {skill.name}
                          </span>
                          <span className="text-cyan-400 font-semibold">{skill.level}%</span>
                        </div>

                        {/* Progress Bar */}
                        <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden p-0.5 border border-slate-800">
                          <div
                            className={`h-full rounded-full bg-gradient-to-r ${group.color} transition-all duration-1000 group-hover:brightness-125`}
                            style={{ width: `${skill.level}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Floating tags */}
                <div className="mt-8 pt-4 border-t border-slate-800/80 flex flex-wrap gap-1.5">
                  {group.skills.map((s) => (
                    <span
                      key={s.name}
                      className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-slate-900 text-slate-400 border border-slate-800/80"
                    >
                      {s.name.split(' ')[0]}
                    </span>
                  ))}
                </div>

              </div>
            );
          })}
        </div>

        {/* Space Tech & IIT Special Recognition Banner */}
        <div className="mt-12 glass-panel p-6 rounded-3xl border border-cyan-500/30 bg-[#070d1e]/80 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-cyan-500/20 flex items-center justify-center text-cyan-400">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-base font-display font-bold text-white">Interdisciplinary Competency</h4>
              <p className="text-xs text-slate-300 mt-0.5">
                Combines rigorous training in machine learning with space technology remote sensing (ISRO) and full-stack software development.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-mono px-3 py-1.5 rounded-xl bg-slate-900 border border-cyan-500/40 text-cyan-300">
              ISRO Certified
            </span>
            <span className="text-xs font-mono px-3 py-1.5 rounded-xl bg-slate-900 border border-purple-500/40 text-purple-300">
              4x IIT Bombay
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}
