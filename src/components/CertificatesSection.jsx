import React, { useState, useMemo } from 'react';
import { certificates } from '../data/portfolioData';
import { Award, Search, Sparkles, ExternalLink, X, ChevronLeft, ChevronRight, ShieldCheck, ZoomIn, FileText } from 'lucide-react';

export default function CertificatesSection() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeModalCert, setActiveModalCert] = useState(null);

  const categories = [
    'All',
    'Space Tech & Premier Institutes',
    'AI & Machine Learning',
    'Hackathons & Challenges',
    'Internships & Industry',
    'Cloud & Data',
    'Leadership & Development'
  ];

  // Filter and search logic
  const filteredCertificates = useMemo(() => {
    return certificates.filter((cert) => {
      const matchesCat = activeCategory === 'All' || cert.category === activeCategory;
      const matchesSearch =
        searchQuery.trim() === '' ||
        cert.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        cert.issuer.toLowerCase().includes(searchQuery.toLowerCase()) ||
        cert.badge.toLowerCase().includes(searchQuery.toLowerCase()) ||
        cert.highlight.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCat && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  // Navigate lightbox modal
  const handleModalNavigate = (direction) => {
    if (!activeModalCert) return;
    const currentIndex = filteredCertificates.findIndex((c) => c.id === activeModalCert.id);
    if (currentIndex === -1) return;

    if (direction === 'next') {
      const nextIndex = (currentIndex + 1) % filteredCertificates.length;
      setActiveModalCert(filteredCertificates[nextIndex]);
    } else {
      const prevIndex = (currentIndex - 1 + filteredCertificates.length) % filteredCertificates.length;
      setActiveModalCert(filteredCertificates[prevIndex]);
    }
  };

  return (
    <section id="certificates" className="relative py-24 md:py-32 overflow-hidden">
      {/* Radial Background Accent */}
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-cyan-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 font-mono text-xs mb-3">
            <span className="text-cyan-400">03 //</span> VERIFIED CREDENTIALS
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold text-white">
            {certificates.length}+ Certificates <span className="text-gradient">Galaxy & Honors</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-2xl mt-3 font-normal">
            Certified across Space Technology (ISRO), IITs (Bombay, Roorkee, Madras), Generative AI (Google Cloud, TCS), and National Hackathons.
          </p>
        </div>

        {/* Search & Filter Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
          
          {/* Keyword Search Input */}
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-cyan-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by ISRO, IIT, Python, TCS, AI..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-900/90 border border-slate-700/80 rounded-2xl pl-10 pr-4 py-2.5 text-xs sm:text-sm font-mono text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white text-xs font-mono"
              >
                Clear
              </button>
            )}
          </div>

          {/* Results Counter */}
          <div className="flex items-center gap-2 text-xs font-mono text-cyan-300 bg-slate-900/80 px-4 py-2 rounded-xl border border-slate-800">
            <ShieldCheck className="w-4 h-4 text-cyan-400" />
            <span>SHOWING {filteredCertificates.length} OF {certificates.length} VERIFIED CREDENTIALS</span>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-2 mb-10">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all duration-300 ${
                activeCategory === category
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/50 shadow-sm shadow-cyan-500/20 font-semibold'
                  : 'bg-slate-900/60 text-slate-400 hover:text-slate-200 hover:bg-slate-800 border border-slate-800'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Certificates Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredCertificates.map((cert) => (
            <div
              key={cert.id}
              onClick={() => setActiveModalCert(cert)}
              className="glass-panel rounded-2xl overflow-hidden border border-slate-800/80 hover:border-cyan-500/50 transition-all duration-300 flex flex-col justify-between group cursor-pointer hover:-translate-y-1.5 hover:shadow-xl hover:shadow-cyan-500/10"
            >
              {/* Image Preview with Hover Zoom */}
              <div className="relative aspect-[4/3] bg-slate-950 overflow-hidden">
                {cert.image.toLowerCase().endsWith('.pdf') ? (
                  <iframe
                    src={`${cert.image}#toolbar=0&navpanes=0&scrollbar=0`}
                    title={`${cert.title} certificate preview`}
                    loading="lazy"
                    tabIndex={-1}
                    className="w-full h-full pointer-events-none"
                  />
                ) : (
                  <img
                    src={cert.image}
                    alt={cert.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity" />

                {/* Issuer Badge */}
                <div className="absolute top-2.5 left-2.5">
                  <span className="text-[10px] font-mono px-2.5 py-1 rounded-lg bg-slate-950/80 text-cyan-300 border border-cyan-500/30 backdrop-blur-md font-semibold">
                    {cert.badge}
                  </span>
                </div>

                {/* Inspect icon */}
                <div className="absolute bottom-2.5 right-2.5 w-8 h-8 rounded-lg bg-slate-950/80 border border-cyan-500/30 text-cyan-300 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-md">
                  <ZoomIn className="w-4 h-4" />
                </div>
              </div>

              {/* Card Meta Content */}
              <div className="p-4 flex flex-col justify-between flex-grow">
                <div>
                  <p className="text-[11px] font-mono text-purple-400 font-medium mb-1">
                    {cert.issuer}
                  </p>
                  <h4 className="text-sm font-semibold text-white group-hover:text-cyan-300 transition-colors line-clamp-2 leading-snug">
                    {cert.title}
                  </h4>
                </div>

                <div className="mt-3 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] font-mono text-slate-400">
                  <span>{cert.category.split(' ')[0]}</span>
                  <span className="text-cyan-400 flex items-center gap-1">
                    <span>Inspect</span>
                    <ChevronRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredCertificates.length === 0 && (
          <div className="text-center py-16 glass-panel rounded-3xl border border-slate-800">
            <Award className="w-12 h-12 text-slate-600 mx-auto mb-3 animate-pulse" />
            <h4 className="text-lg font-semibold text-slate-300">No certificates found</h4>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">Try refining your search keyword or clearing the filter.</p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('All');
                setSearchQuery('');
              }}
              className="mt-4 px-4 py-2 rounded-xl bg-cyan-500/20 text-cyan-300 text-xs font-mono hover:bg-cyan-500/30 transition"
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>

      {/* Fullscreen High-Resolution Lightbox Modal */}
      {activeModalCert && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/90 backdrop-blur-2xl animate-fadeIn">
          <div className="relative w-full max-w-4xl max-h-[90vh] glass-panel rounded-3xl border border-cyan-500/40 bg-[#070d1e] overflow-hidden flex flex-col shadow-2xl">
            
            {/* Modal Header */}
            <div className="p-4 sm:p-5 bg-slate-950/90 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono px-2.5 py-1 rounded-lg bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-semibold">
                  {activeModalCert.badge}
                </span>
                <div>
                  <h3 className="text-base sm:text-lg font-display font-bold text-white leading-tight">
                    {activeModalCert.title}
                  </h3>
                  <p className="text-xs font-mono text-purple-400">{activeModalCert.issuer}</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setActiveModalCert(null)}
                className="w-9 h-9 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white flex items-center justify-center transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Certificate Image Display */}
            <div className="relative flex-grow bg-slate-950 p-2 sm:p-4 flex items-center justify-center overflow-auto max-h-[60vh]">
              {activeModalCert.image.toLowerCase().endsWith('.pdf') ? (
                <iframe
                  src={activeModalCert.image}
                  title={`${activeModalCert.title} certificate`}
                  className="w-full h-[56vh] rounded-xl border border-slate-800"
                />
              ) : (
                <img
                  src={activeModalCert.image}
                  alt={activeModalCert.title}
                  className="max-h-[56vh] w-auto object-contain rounded-xl shadow-2xl border border-slate-800"
                />
              )}

              {/* Prev / Next Buttons */}
              <button
                type="button"
                onClick={() => handleModalNavigate('prev')}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-slate-900/80 border border-slate-700 text-white hover:bg-cyan-500/30 hover:border-cyan-400 flex items-center justify-center transition"
                title="Previous Certificate"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <button
                type="button"
                onClick={() => handleModalNavigate('next')}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-slate-900/80 border border-slate-700 text-white hover:bg-cyan-500/30 hover:border-cyan-400 flex items-center justify-center transition"
                title="Next Certificate"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            {/* Modal Footer Description */}
            <div className="p-4 sm:p-5 bg-slate-950/90 border-t border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs sm:text-sm text-slate-300">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>{activeModalCert.highlight}</span>
              </div>

              <div className="flex items-center gap-2 font-mono text-xs text-slate-400 self-end sm:self-center">
                <span>Category: {activeModalCert.category}</span>
                {activeModalCert.image.toLowerCase().endsWith('.pdf') && (
                  <a href={activeModalCert.image} target="_blank" rel="noopener noreferrer" className="ml-2 inline-flex items-center gap-1 text-cyan-300 hover:text-cyan-100">
                    <FileText className="w-3.5 h-3.5" /> Open PDF
                  </a>
                )}
              </div>
            </div>

          </div>
        </div>
      )}
    </section>
  );
}
