import React, { useState } from 'react';
import { projects } from '../data/portfolioData';
import { ExternalLink, Sparkles, Star, Tag, Layers, ArrowUpRight, CheckCircle2, X } from 'lucide-react';
import { GithubIcon } from './Icons';

export default function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const categories = ['All', 'AI & Machine Learning', 'Computer Vision & Speech', 'Web3 & Systems'];

  const filteredProjects = activeCategory === 'All'
    ? projects
    : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="relative py-24 md:py-32 overflow-hidden">
      {/* Background Neon Halo */}
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 font-mono text-xs mb-3">
            <span className="text-cyan-400">02 //</span> PORTFOLIO WORKS
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold text-white">
            Featured <span className="text-gradient">AI & Engineering Works</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-2xl mt-3 font-normal">
            A curated showcase of computer vision algorithms, transformer neural pipelines, smart systems, and full-stack solutions.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-mono font-medium transition-all duration-300 flex items-center gap-2 ${
                activeCategory === cat
                  ? 'bg-gradient-to-r from-cyan-500 to-purple-600 text-white shadow-lg shadow-cyan-500/25 border-transparent'
                  : 'bg-slate-900/80 text-slate-300 hover:text-white hover:bg-slate-800 border border-slate-800'
              }`}
            >
              <span>{cat}</span>
              {cat === 'All' && <span className="text-[10px] opacity-75 font-mono">({projects.length})</span>}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="glass-panel rounded-3xl p-6 border border-slate-800/80 hover:border-cyan-500/40 transition-all duration-500 flex flex-col justify-between group hover:-translate-y-2 hover:shadow-2xl hover:shadow-cyan-500/20 relative"
            >
              {/* Highlight Badge */}
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 flex items-center gap-1.5 font-semibold">
                  <Sparkles className="w-3 h-3 text-cyan-400" />
                  <span>{project.highlight}</span>
                </span>

                <div className="flex items-center gap-1 text-amber-400 text-xs font-mono">
                  <Star className="w-3.5 h-3.5 fill-amber-400" />
                  <span>{project.stars}</span>
                </div>
              </div>

              {/* Title & Description */}
              <div>
                <h3 className="text-xl font-display font-bold text-white group-hover:text-cyan-300 transition-colors mb-3 leading-snug">
                  {project.title}
                </h3>
                <p className="text-slate-300 text-xs sm:text-sm font-normal line-clamp-3 leading-relaxed mb-6">
                  {project.description}
                </p>
              </div>

              {/* Tags & Actions */}
              <div className="pt-4 border-t border-slate-800/80 space-y-4">
                
                {/* Tech Tags */}
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.slice(0, 4).map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] font-mono px-2 py-0.5 rounded-lg bg-slate-900/90 text-slate-300 border border-slate-800"
                    >
                      {tag}
                    </span>
                  ))}
                  {project.tags.length > 4 && (
                    <span className="text-[10px] font-mono px-1.5 py-0.5 rounded-lg bg-slate-800 text-slate-400">
                      +{project.tags.length - 4}
                    </span>
                  )}
                </div>

                {/* Card Action Buttons */}
                <div className="flex items-center justify-between gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="text-xs font-mono text-cyan-400 hover:text-cyan-200 flex items-center gap-1 transition"
                  >
                    <span>Inspect Arch</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-cyan-400 text-slate-300 hover:text-cyan-300 transition flex items-center gap-1.5 text-xs font-mono"
                    title="View Source on GitHub"
                  >
                    <GithubIcon className="w-3.5 h-3.5" />
                    <span>Repo</span>
                  </a>
                </div>

              </div>
            </div>
          ))}
        </div>

        {/* GitHub Repos CTA Banner */}
        <div className="mt-16 glass-panel rounded-3xl p-8 border border-cyan-500/20 bg-gradient-to-r from-slate-950 via-[#070d1e] to-slate-950 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-300">
              <GithubIcon className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-lg font-display font-bold text-white">Explore All 23+ Repositories</h4>
              <p className="text-xs sm:text-sm text-slate-400 font-normal">
                Check out active commits, NLP pipelines, data science scripts, and open-source contributions on GitHub.
              </p>
            </div>
          </div>

          <a
            href="https://github.com/Somil-ai"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 border border-cyan-500/40 hover:border-cyan-400 text-cyan-300 hover:text-white font-mono text-xs font-semibold flex items-center gap-2 shadow-lg shadow-black/60 transition whitespace-nowrap"
          >
            <span>Visit @Somil-ai on GitHub</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

      </div>

      {/* Project Deep Dive Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl animate-fadeIn">
          <div className="glass-panel w-full max-w-2xl rounded-3xl p-6 sm:p-8 border border-cyan-500/40 bg-[#070d1e] shadow-2xl relative">
            
            {/* Close button */}
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              className="absolute top-6 right-6 w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white flex items-center justify-center transition"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2 text-cyan-400 text-xs font-mono mb-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400" />
              <span>{selectedProject.category}</span>
            </div>

            <h3 className="text-2xl font-display font-bold text-white mb-4">
              {selectedProject.title}
            </h3>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6 font-normal">
              {selectedProject.description}
            </p>

            {/* Metrics highlight */}
            <div className="p-4 rounded-2xl bg-cyan-950/40 border border-cyan-500/30 mb-6 flex items-center gap-3">
              <Sparkles className="w-5 h-5 text-cyan-400 shrink-0" />
              <div>
                <p className="text-xs font-mono text-cyan-300 font-semibold uppercase">Performance Metric / Credential</p>
                <p className="text-sm text-slate-200">{selectedProject.metrics}</p>
              </div>
            </div>

            {/* Complete Tech Tags */}
            <div className="mb-8">
              <h5 className="text-xs font-mono text-slate-400 mb-2 uppercase">Integrated Technologies:</h5>
              <div className="flex flex-wrap gap-2">
                {selectedProject.tags.map((t) => (
                  <span
                    key={t}
                    className="text-xs font-mono px-3 py-1 rounded-xl bg-slate-900 border border-slate-700 text-cyan-300"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="px-4 py-2 rounded-xl text-xs font-mono text-slate-400 hover:text-white transition"
              >
                Close
              </button>

              <a
                href={selectedProject.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-mono text-xs font-semibold flex items-center gap-2"
              >
                <GithubIcon className="w-4 h-4" />
                <span>View Full Repository</span>
              </a>
            </div>

          </div>
        </div>
      )}
    </section>
  );
}
