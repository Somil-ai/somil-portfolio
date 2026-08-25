import React, { useState } from 'react';
import { personalInfo } from '../data/portfolioData';
import { Terminal, Cpu, Database, Award, BookOpen, MapPin, GraduationCap, CheckCircle2, Copy, Check } from 'lucide-react';

export default function AboutSection() {
  const [activeTab, setActiveTab] = useState('bio');
  const [copied, setCopied] = useState(false);

  const terminalTabs = [
    { id: 'bio', name: 'somil_bio.sh', icon: Terminal },
    { id: 'credentials', name: 'credentials.json', icon: Award },
    { id: 'stack', name: 'stack_arch.yaml', icon: Cpu },
    { id: 'telemetry', name: 'telemetry.log', icon: Database },
  ];

  const copyTerminalContent = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="about" className="relative py-24 md:py-32 overflow-hidden">
      {/* Glow effect */}
      <div className="absolute top-1/2 -left-48 w-96 h-96 bg-cyan-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 font-mono text-xs mb-3">
            <span className="text-cyan-400">01 //</span> SYSTEM PROFILE
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold text-white">
            Cosmic AI Architect & <span className="text-gradient">Problem Solver</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-2xl mt-3 font-normal">
            Bridging theoretical artificial intelligence with production-ready software architectures and interactive user experiences.
          </p>
        </div>

        {/* Grid layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Mission & Education Cards */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {/* Bio Card */}
            <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-cyan-500/20 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-2xl group-hover:bg-cyan-500/20 transition-all duration-500" />
              
              <h3 className="text-xl font-display font-bold text-white mb-4 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-cyan-400" />
                The Core Mission
              </h3>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6 font-normal">
                {personalInfo.bio}
              </p>

              <div className="space-y-3 border-t border-slate-800/80 pt-6">
                <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-300">
                  <GraduationCap className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span><strong>Degree:</strong> {personalInfo.degree}</span>
                </div>
                <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-300">
                  <BookOpen className="w-4 h-4 text-indigo-400 shrink-0" />
                  <span><strong>University:</strong> {personalInfo.university}</span>
                </div>
                <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-300">
                  <MapPin className="w-4 h-4 text-purple-400 shrink-0" />
                  <span><strong>Location:</strong> {personalInfo.location}</span>
                </div>
              </div>
            </div>

            {/* Quick Pillars Grid */}
            <div className="grid grid-cols-2 gap-4">
              <div className="glass-panel p-4 rounded-2xl border border-slate-800/80 hover:border-cyan-500/40 transition group">
                <div className="w-8 h-8 rounded-xl bg-cyan-500/20 flex items-center justify-center text-cyan-300 mb-2 group-hover:scale-110 transition-transform">
                  <Cpu className="w-4 h-4" />
                </div>
                <h4 className="text-sm font-semibold text-white">Deep Transformers</h4>
                <p className="text-[11px] text-slate-400 mt-1">Wav2Vec 2.0 & LLM Fine-tuning</p>
              </div>

              <div className="glass-panel p-4 rounded-2xl border border-slate-800/80 hover:border-purple-500/40 transition group">
                <div className="w-8 h-8 rounded-xl bg-purple-500/20 flex items-center justify-center text-purple-300 mb-2 group-hover:scale-110 transition-transform">
                  <Award className="w-4 h-4" />
                </div>
                <h4 className="text-sm font-semibold text-white">Space & IIT Creds</h4>
                <p className="text-[11px] text-slate-400 mt-1">ISRO & 4x IIT Bombay Certified</p>
              </div>
            </div>

          </div>

          {/* Right Column: Interactive Terminal Command Center */}
          <div className="lg:col-span-7">
            <div className="glass-panel rounded-3xl border border-slate-800 overflow-hidden shadow-2xl shadow-black/80">
              
              {/* Terminal Title Bar */}
              <div className="bg-slate-950/90 px-4 py-3 border-b border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  <span className="text-xs font-mono text-slate-400 ml-2">somil-terminal:~/profile</span>
                </div>

                <button
                  type="button"
                  onClick={() => copyTerminalContent(activeTab)}
                  className="flex items-center gap-1 text-[11px] font-mono text-slate-400 hover:text-cyan-300 transition"
                  title="Copy terminal contents"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'COPIED' : 'COPY'}</span>
                </button>
              </div>

              {/* Terminal Tabs */}
              <div className="flex border-b border-slate-800 bg-slate-900/50 overflow-x-auto">
                {terminalTabs.map((tab) => {
                  const Icon = tab.icon;
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex items-center gap-2 px-4 py-2.5 text-xs font-mono border-r border-slate-800 transition whitespace-nowrap ${
                        isActive
                          ? 'bg-[#030712] text-cyan-300 border-b-2 border-b-cyan-400'
                          : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{tab.name}</span>
                    </button>
                  );
                })}
              </div>

              {/* Terminal Screen Content */}
              <div className="p-6 font-mono text-xs sm:text-sm bg-[#030712]/90 min-h-[360px] overflow-y-auto leading-relaxed">
                
                {activeTab === 'bio' && (
                  <div className="space-y-3 text-slate-300 animate-fadeIn">
                    <p className="text-cyan-400"># Somil Jain - Professional AI Summary</p>
                    <p className="text-slate-400">
                      <span className="text-purple-400">export</span> NAME="Somil Jain"<br />
                      <span className="text-purple-400">export</span> ROLE="AI & Full-Stack Engineer"<br />
                      <span className="text-purple-400">export</span> ALMA_MATER="Teerthanker Mahaveer University (TMU)"<br />
                      <span className="text-purple-400">export</span> SPECIALIZATION="B.Tech Computer Science (AI)"<br />
                      <span className="text-purple-400">export</span> PASSION="Autonomous Agents, Transformer Models & 3D Interactive Web"
                    </p>
                    <div className="p-3 bg-slate-900/60 rounded-xl border border-slate-800 text-slate-300">
                      <p className="text-emerald-400 font-semibold mb-1">&gt; Core Focus Areas:</p>
                      <ul className="list-disc list-inside space-y-1 text-slate-300 pl-2">
                        <li>Natural Language Processing & Transformer speech decoding (Wav2Vec 2.0).</li>
                        <li>Real-time computer vision healthcare systems (OptiGuard).</li>
                        <li>Decentralized & immutable record systems (SIH 2025 Smart Land Registry).</li>
                        <li>Space technology, GIS & remote sensing methodologies (ISRO).</li>
                      </ul>
                    </div>
                  </div>
                )}

                {activeTab === 'credentials' && (
                  <div className="space-y-2 text-slate-300 animate-fadeIn">
                    <p className="text-cyan-400">// Verified Industry & Academic Credentials</p>
                    <pre className="text-emerald-300 bg-slate-950 p-4 rounded-xl border border-slate-800 overflow-x-auto">
{`{
  "premier_institutes": [
    "ISRO (Indian Space Research Organisation) - Remote Sensing & Space Tech",
    "NPTEL / IIT Madras - Introduction to Machine Learning (Elite)",
    "IIT Bombay Spoken Tutorial - Python, Java, Git, R Programming (4x)",
    "IIT Roorkee / MoE - Innovation, Design & Entrepreneurship (IDE)"
  ],
  "industry_certifications": [
    "Google Cloud - Introduction to Generative AI Studio",
    "TCS iON - Generative AI Foundations",
    "AWS Summit - Cloud & AI Architecture",
    "EY Techathon 5.0 - National Finalist"
  ],
  "total_verified_certificates": 38
}`}
                    </pre>
                  </div>
                )}

                {activeTab === 'stack' && (
                  <div className="space-y-2 text-slate-300 animate-fadeIn">
                    <p className="text-cyan-400"># System Technical Architecture</p>
                    <pre className="text-cyan-300 bg-slate-950 p-4 rounded-xl border border-slate-800 overflow-x-auto">
{`version: '3.8'
services:
  ai_pipeline:
    frameworks: [PyTorch, HuggingFace, Scikit-Learn]
    vision: [OpenCV, MediaPipe, CNNs]
    speech: [Wav2Vec 2.0, ASR Transcribers]
    nlp: [LLM Prompting, Sentiment Analysis, LangChain]

  frontend_engine:
    stack: [React.js, Vite, Three.js, WebGL]
    styling: [Tailwind CSS, Glassmorphism, Canvas]

  backend_infrastructure:
    runtime: [Node.js, Express, Python FastAPI/Flask]
    databases: [PostgreSQL, MongoDB, SQL Graders]
    version_control: [Git, GitHub Actions, Docker]`}
                    </pre>
                  </div>
                )}

                {activeTab === 'telemetry' && (
                  <div className="space-y-2 text-slate-300 animate-fadeIn font-mono text-xs">
                    <p className="text-cyan-400">[2026-08-25 21:40:00 UTC] TELEMETRY STREAM INITIALIZED</p>
                    <div className="space-y-1 text-slate-400">
                      <p><span className="text-emerald-400">[OK]</span> Model Wav2Vec 2.0 acoustic checkpoint loaded (0.012s latency)</p>
                      <p><span className="text-emerald-400">[OK]</span> OpenCV MediaPipe eye tracking loop active @ 60 FPS</p>
                      <p><span className="text-emerald-400">[OK]</span> 38 Certificate cryptographic assets validated</p>
                      <p><span className="text-cyan-400">[INFO]</span> 23 GitHub public repositories indexed on @Somil-ai</p>
                      <p><span className="text-purple-400">[SYSTEM]</span> Ready to deploy intelligent software solutions.</p>
                    </div>
                  </div>
                )}

              </div>

              {/* Terminal Footer */}
              <div className="bg-slate-950 px-4 py-2 border-t border-slate-800 flex items-center justify-between text-[11px] font-mono text-slate-500">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  <span>HOST: TEERTHANKER MAHAVEER UNIVERSITY</span>
                </span>
                <span>UTF-8 // REACT + THREE.JS</span>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
