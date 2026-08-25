import React from 'react';
import { experiences, education } from '../data/portfolioData';
import { Briefcase, GraduationCap, Calendar, MapPin, CheckCircle, Sparkles, Building } from 'lucide-react';

export default function ExperienceSection() {
  return (
    <section id="experience" className="relative py-24 md:py-32 overflow-hidden">
      {/* Background Accent */}
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 font-mono text-xs mb-3">
            <span className="text-cyan-400">04 //</span> TRAJECTORY & CAREER
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold text-white">
            Experience & <span className="text-gradient">Academic Journey</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-2xl mt-3 font-normal">
            Proven track record across AI/ML engineering internships, enterprise simulations, and university leadership.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Work & Internship Timeline (Col 7) */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            <h3 className="text-xl font-display font-bold text-white flex items-center gap-2.5">
              <Briefcase className="w-5 h-5 text-cyan-400" />
              <span>Industry Experience & Internships</span>
            </h3>

            <div className="relative pl-6 sm:pl-8 border-l-2 border-cyan-500/20 space-y-8">
              {experiences.map((exp, idx) => (
                <div key={exp.id} className="relative group">
                  
                  {/* Glowing Node on Timeline */}
                  <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-[#030712] border-2 border-cyan-400 group-hover:bg-cyan-400 transition-colors shadow-sm shadow-cyan-500/50" />

                  {/* Card Container */}
                  <div className="glass-panel p-6 rounded-3xl border border-slate-800/80 hover:border-cyan-500/40 transition-all duration-300 group-hover:translate-x-1">
                    
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className="text-xs font-mono px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 font-semibold">
                        {exp.company}
                      </span>
                      <span className="text-xs font-mono text-slate-400 flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-indigo-400" />
                        <span>{exp.period}</span>
                      </span>
                    </div>

                    <h4 className="text-lg font-display font-bold text-white mb-3 group-hover:text-cyan-300 transition-colors">
                      {exp.role}
                    </h4>

                    <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-4 font-normal">
                      {exp.description}
                    </p>

                    {/* Tech tags */}
                    <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-800/80">
                      {exp.skills.map((skill) => (
                        <span
                          key={skill}
                          className="text-[10px] font-mono px-2.5 py-0.5 rounded-lg bg-slate-900 text-slate-300 border border-slate-800"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>

                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education & Leadership (Col 5) */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <h3 className="text-xl font-display font-bold text-white flex items-center gap-2.5">
              <GraduationCap className="w-5 h-5 text-purple-400" />
              <span>Academic Foundation</span>
            </h3>

            {education.map((edu) => (
              <div
                key={edu.id}
                className="glass-panel p-6 sm:p-8 rounded-3xl border border-purple-500/20 hover:border-purple-500/40 transition-all relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-2xl pointer-events-none" />

                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-mono px-3 py-1 rounded-full bg-purple-500/10 text-purple-300 border border-purple-500/30 font-semibold">
                    {edu.status}
                  </span>
                  <span className="text-xs font-mono text-slate-400">
                    {edu.period}
                  </span>
                </div>

                <h4 className="text-lg sm:text-xl font-display font-bold text-white mb-1">
                  {edu.degree}
                </h4>
                <p className="text-xs sm:text-sm font-mono text-purple-300 font-medium mb-3">
                  {edu.specialization}
                </p>

                <div className="flex items-center gap-2 text-xs text-slate-400 mb-6">
                  <Building className="w-4 h-4 text-slate-500" />
                  <span>{edu.institution} • {edu.location}</span>
                </div>

                <div className="space-y-2.5 pt-4 border-t border-slate-800/80">
                  <h5 className="text-xs font-mono text-slate-300 uppercase tracking-wider">Key Highlights:</h5>
                  {edu.highlights.map((h, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs text-slate-300">
                      <Sparkles className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            {/* University Accolades Summary Box */}
            <div className="glass-panel p-6 rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-950 to-slate-900">
              <h4 className="text-sm font-display font-bold text-white mb-2 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                <span>Premier Technical Exposure</span>
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Trained in Remote Sensing with <strong>ISRO</strong>, certified across 4 Spoken Tutorial modules by <strong>IIT Bombay</strong>, and finalized at <strong>IIT Roorkee IDE Bootcamp</strong> & <strong>Smart India Hackathon</strong>.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
