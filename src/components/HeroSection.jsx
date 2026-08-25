import React, { useState, useEffect } from 'react';
import { personalInfo } from '../data/portfolioData';
import HeroFrameScrubber from './HeroFrameScrubber';
import { Sparkles, Terminal, Award, ArrowDown, ChevronRight, Rocket, ShieldCheck, Code2 } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import confetti from 'canvas-confetti';

export default function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  // Typewriter effect
  useEffect(() => {
    const currentRole = personalInfo.roles[roleIndex];
    const typingSpeed = isDeleting ? 40 : 80;

    const timer = setTimeout(() => {
      if (!isDeleting && displayText === currentRole) {
        // Pause at end of word
        setTimeout(() => setIsDeleting(true), 1800);
      } else if (isDeleting && displayText === '') {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % personalInfo.roles.length);
      } else {
        const nextText = isDeleting
          ? currentRole.substring(0, displayText.length - 1)
          : currentRole.substring(0, displayText.length + 1);
        setDisplayText(nextText);
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex]);

  const triggerCosmicConfetti = () => {
    confetti({
      particleCount: 70,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#38bdf8', '#818cf8', '#c084fc', '#f472b6', '#34d399']
    });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen pt-28 pb-16 md:pt-36 md:pb-24 flex items-center justify-center overflow-hidden"
    >
      {/* Decorative Radial Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-cyan-500/15 via-indigo-500/10 to-purple-600/15 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Hero Copy & Actions */}
          <div className="lg:col-span-7 flex flex-col items-start text-left z-10">
            
            {/* System Status Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/80 border border-cyan-500/30 backdrop-blur-md mb-6 shadow-sm shadow-cyan-500/20">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="text-[11px] font-mono text-cyan-300 font-semibold tracking-wider uppercase">
                COSMIC AI SYSTEM • READY
              </span>
              <span className="text-slate-600">|</span>
              <span className="text-[11px] font-mono text-slate-400">
                TMU B.TECH CSE (AI) '26
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-black tracking-tight text-white leading-tight sm:leading-none mb-4">
              Hi, I'm <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-indigo-300 to-purple-400 text-glow">
                Somil Jain
              </span>
            </h1>

            {/* Typewriter Subtitle */}
            <div className="h-12 sm:h-14 flex items-center mb-6">
              <span className="text-lg sm:text-2xl font-mono text-cyan-300 font-semibold flex items-center">
                <span className="text-purple-400 mr-2">&gt;</span>
                <span>{displayText}</span>
                <span className="inline-block w-2.5 h-6 ml-1 bg-cyan-400 animate-pulse" />
              </span>
            </div>

            {/* Tagline / Bio Description */}
            <p className="text-slate-300 text-base sm:text-lg max-w-xl font-normal leading-relaxed mb-8">
              Engineering autonomous AI systems, deep transformer models (Wav2Vec), computer vision diagnostics, and scalable 3D full-stack applications. Certified by <span className="text-cyan-300 font-semibold">ISRO</span>, <span className="text-indigo-300 font-semibold">IIT Bombay</span>, and <span className="text-purple-300 font-semibold">Google Cloud</span>.
            </p>

            {/* CTA Button Group */}
            <div className="flex flex-wrap items-center gap-4 mb-10">
              <a
                href="#projects"
                onClick={triggerCosmicConfetti}
                className="relative group px-6 py-3.5 rounded-2xl bg-gradient-to-r from-cyan-500 via-indigo-600 to-purple-600 text-white font-semibold text-sm shadow-xl shadow-cyan-500/25 hover:shadow-cyan-400/40 hover:scale-[1.02] transition-all flex items-center gap-2"
              >
                <Rocket className="w-4 h-4 text-cyan-200 group-hover:rotate-12 transition-transform" />
                <span>Explore Projects</span>
              </a>

              <a
                href="#certificates"
                className="px-6 py-3.5 rounded-2xl bg-slate-900/90 hover:bg-slate-800/90 border border-cyan-500/30 hover:border-cyan-400/60 text-slate-200 hover:text-cyan-300 font-medium text-sm transition-all flex items-center gap-2 backdrop-blur-md shadow-lg shadow-black/40"
              >
                <Award className="w-4 h-4 text-cyan-400" />
                <span>Inspect 38+ Certificates</span>
              </a>

              <a
                href={personalInfo.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3.5 rounded-2xl bg-slate-900/80 hover:bg-slate-800 border border-slate-700/80 hover:border-cyan-400 text-slate-300 hover:text-cyan-300 transition-all"
                title="LinkedIn Profile"
              >
                <LinkedinIcon className="w-5 h-5" />
              </a>
            </div>

            {/* Quick Stat Counter Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full max-w-xl">
              {personalInfo.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="glass-panel p-3.5 rounded-2xl border border-slate-800/80 flex flex-col hover:border-cyan-500/40 transition-all duration-300 group"
                >
                  <span className="text-2xl sm:text-3xl font-display font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400 group-hover:scale-105 transition-transform origin-left">
                    {stat.value}
                  </span>
                  <span className="text-[11px] font-mono text-slate-400 mt-1 leading-tight">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>

          </div>

          {/* Right Column: 3D Frame Scrubber Canvas & Hologram HUD */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            
            {/* Floating Orbiting Badges */}
            <div className="absolute -top-4 -left-4 z-20 hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-slate-950/80 border border-cyan-500/40 backdrop-blur-xl shadow-lg animate-float">
              <ShieldCheck className="w-4 h-4 text-cyan-400" />
              <span className="text-xs font-mono text-cyan-300 font-semibold">ISRO Certified</span>
            </div>

            <div className="absolute -bottom-4 -right-4 z-20 hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-slate-950/80 border border-purple-500/40 backdrop-blur-xl shadow-lg animate-float-reverse">
              <Code2 className="w-4 h-4 text-purple-400" />
              <span className="text-xs font-mono text-purple-300 font-semibold">IIT Bombay Trained</span>
            </div>

            {/* 300-Frame Interactive Canvas Component */}
            <HeroFrameScrubber />

          </div>

        </div>

        {/* Scroll Indicator */}
        <div className="mt-16 flex flex-col items-center justify-center gap-2">
          <a
            href="#about"
            className="flex flex-col items-center gap-2 text-slate-500 hover:text-cyan-400 transition group"
          >
            <span className="text-[11px] font-mono tracking-widest uppercase text-slate-400 group-hover:text-cyan-300">
              EXPLORE COSMOS
            </span>
            <div className="w-6 h-10 rounded-full border-2 border-slate-700 group-hover:border-cyan-400 p-1 flex justify-center transition">
              <div className="w-1.5 h-2.5 bg-cyan-400 rounded-full animate-bounce" />
            </div>
          </a>
        </div>

      </div>
    </section>
  );
}
