import React from 'react';
import CosmicBackground from './components/CosmicBackground';
import CustomCursor from './components/CustomCursor';
import AudioPlayer from './components/AudioPlayer';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ProjectsSection from './components/ProjectsSection';
import CertificatesSection from './components/CertificatesSection';
import ExperienceSection from './components/ExperienceSection';
import SkillsSection from './components/SkillsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#030712] text-slate-100 overflow-x-hidden selection:bg-cyan-500/30 selection:text-cyan-300">
      {/* 3D Three.js Interactive Particle Background */}
      <CosmicBackground />

      {/* Cosmic Custom Cursor */}
      <CustomCursor />

      {/* Ambient Cosmic Soundscape Synthesizer */}
      <AudioPlayer />

      {/* Top Cosmic Navigation Bar */}
      <Navbar />

      {/* Main Sections */}
      <main className="relative z-10">
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <CertificatesSection />
        <ExperienceSection />
        <SkillsSection />
        <ContactSection />
      </main>

      {/* Cosmic Footer */}
      <Footer />
    </div>
  );
}
