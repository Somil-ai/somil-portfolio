import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Play, Pause, RefreshCw, Film, Sparkles, Layers, Sliders } from 'lucide-react';

const TOTAL_FRAMES = 300;

export default function HeroFrameScrubber() {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const imagesRef = useRef([]);
  const [currentFrame, setCurrentFrame] = useState(1);
  const [isLoaded, setIsLoaded] = useState(false);
  const [loadProgress, setLoadProgress] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackMode, setPlaybackMode] = useState('scrub'); // 'scrub' | 'video'
  const [isHovered, setIsHovered] = useState(false);
  const animFrameIdRef = useRef(null);
  const lastTimeRef = useRef(0);

  // Format frame number with leading zeros (e.g., 001, 042, 300)
  const getFramePath = (index) => {
    const padded = String(index).padStart(3, '0');
    return `/frames/ezgif-frame-${padded}.jpg`;
  };

  // Preload initial set of keyframes and buffer the rest
  useEffect(() => {
    let loadedCount = 0;
    const images = [];

    // Preload all frames progressively
    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      img.src = getFramePath(i);
      img.onload = () => {
        loadedCount++;
        setLoadProgress(Math.floor((loadedCount / TOTAL_FRAMES) * 100));
        if (loadedCount >= Math.min(30, TOTAL_FRAMES)) {
          setIsLoaded(true);
        }
      };
      img.onerror = () => {
        loadedCount++;
      };
      images.push(img);
    }
    imagesRef.current = images;

    return () => {
      imagesRef.current = [];
    };
  }, []);

  // Render current frame to canvas
  const renderFrame = useCallback((frameIndex) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = imagesRef.current[frameIndex - 1];
    if (img && img.complete && img.naturalWidth > 0) {
      canvas.width = canvas.clientWidth * window.devicePixelRatio;
      canvas.height = canvas.clientHeight * window.devicePixelRatio;
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';

      // Draw aspect ratio cover
      const hRatio = canvas.width / img.width;
      const vRatio = canvas.height / img.height;
      const ratio = Math.max(hRatio, vRatio);
      const centerShiftX = (canvas.width - img.width * ratio) / 2;
      const centerShiftY = (canvas.height - img.height * ratio) / 2;

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(
        img,
        0,
        0,
        img.width,
        img.height,
        centerShiftX,
        centerShiftY,
        img.width * ratio,
        img.height * ratio
      );
    }
  }, []);

  // Initial draw and frame update
  useEffect(() => {
    renderFrame(currentFrame);
  }, [currentFrame, renderFrame, isLoaded]);

  // Scroll synchronization
  useEffect(() => {
    const handleScroll = () => {
      if (playbackMode !== 'scrub' || isPlaying) return;
      const heroSection = document.getElementById('hero');
      if (!heroSection) return;

      const rect = heroSection.getBoundingClientRect();
      const heroHeight = rect.height || window.innerHeight;
      const scrollProgress = Math.min(Math.max(-rect.top / (heroHeight * 0.8), 0), 1);
      
      const targetFrame = Math.max(1, Math.min(TOTAL_FRAMES, Math.floor(scrollProgress * (TOTAL_FRAMES - 1)) + 1));
      setCurrentFrame(targetFrame);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [playbackMode, isPlaying]);

  // Mouse move interactive scrubbing
  const handleMouseMove = (e) => {
    if (playbackMode !== 'scrub' || isPlaying) return;
    const container = containerRef.current;
    if (!container) return;

    const rect = container.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const width = rect.width;
    const ratio = Math.max(0, Math.min(1, x / width));
    const targetFrame = Math.max(1, Math.min(TOTAL_FRAMES, Math.floor(ratio * (TOTAL_FRAMES - 1)) + 1));
    setCurrentFrame(targetFrame);
  };

  // Auto-play loop
  useEffect(() => {
    if (!isPlaying) {
      if (animFrameIdRef.current) cancelAnimationFrame(animFrameIdRef.current);
      return;
    }

    const fps = 30;
    const interval = 1000 / fps;

    const loop = (timestamp) => {
      if (timestamp - lastTimeRef.current >= interval) {
        lastTimeRef.current = timestamp;
        setCurrentFrame((prev) => (prev >= TOTAL_FRAMES ? 1 : prev + 1));
      }
      animFrameIdRef.current = requestAnimationFrame(loop);
    };

    animFrameIdRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animFrameIdRef.current);
  }, [isPlaying]);

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative w-full max-w-lg lg:max-w-xl aspect-[9/16] sm:aspect-[4/5] md:aspect-[3/4] mx-auto rounded-3xl overflow-hidden glass-panel border border-cyan-500/30 shadow-2xl shadow-cyan-500/20 group select-none"
    >
      {/* Background Neon Halo */}
      <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 via-indigo-500 to-purple-500 rounded-3xl blur-xl opacity-30 group-hover:opacity-60 transition duration-700 pointer-events-none" />

      {/* Main Content Area */}
      <div className="relative w-full h-full bg-[#070d1e]/80 backdrop-blur-md rounded-3xl overflow-hidden flex items-center justify-center">
        {playbackMode === 'scrub' ? (
          <>
            {/* HTML5 Canvas */}
            <canvas
              ref={canvasRef}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />

            {/* Loading Overlay */}
            {!isLoaded && (
              <div className="absolute inset-0 bg-[#030712]/90 flex flex-col items-center justify-center gap-4 z-20">
                <div className="relative w-16 h-16">
                  <div className="w-16 h-16 rounded-full border-2 border-cyan-500/20 border-t-cyan-400 animate-spin" />
                  <Sparkles className="w-6 h-6 text-cyan-400 absolute inset-0 m-auto animate-pulse" />
                </div>
                <div className="text-center">
                  <p className="text-cyan-300 font-mono text-sm tracking-wider font-semibold">INITIALIZING 3D FRAMES</p>
                  <p className="text-slate-400 text-xs font-mono mt-1">{loadProgress}% CACHED</p>
                  <div className="w-48 h-1.5 bg-slate-800 rounded-full mt-2 overflow-hidden mx-auto">
                    <div
                      className="h-full bg-gradient-to-r from-cyan-500 to-purple-500 transition-all duration-300"
                      style={{ width: `${loadProgress}%` }}
                    />
                  </div>
                </div>
              </div>
            )}
          </>
        ) : (
          /* Video Mode fallback */
          <video
            src="/hero-video.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
          />
        )}

        {/* Cyber HUD Overlay */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10 pointer-events-none">
          <div className="flex items-center gap-2 bg-slate-950/70 border border-cyan-500/30 px-3 py-1.5 rounded-full backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
            <span className="text-[11px] font-mono text-cyan-300 tracking-wider font-semibold uppercase">
              {playbackMode === 'scrub' ? (isPlaying ? 'AUTO ANIMATING' : 'SCROLL / HOVER SCRUB') : 'HD VIDEO FEED'}
            </span>
          </div>

          <div className="bg-slate-950/70 border border-purple-500/30 px-3 py-1.5 rounded-full backdrop-blur-md">
            <span className="text-[11px] font-mono text-purple-300 font-semibold">
              FRAME {String(currentFrame).padStart(3, '0')} / {TOTAL_FRAMES}
            </span>
          </div>
        </div>

        {/* Interactive Scrub Timeline Bar at Bottom */}
        <div className="absolute bottom-4 left-4 right-4 bg-slate-950/80 border border-slate-700/60 p-3 rounded-2xl backdrop-blur-lg flex flex-col gap-2 z-10 transition-all duration-300 opacity-90 group-hover:opacity-100">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsPlaying(!isPlaying)}
                className="w-8 h-8 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/40 border border-cyan-400/40 flex items-center justify-center text-cyan-300 transition"
                title={isPlaying ? "Pause Animation" : "Auto-Play 300 Frames"}
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
              </button>

              <button
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  setCurrentFrame(1);
                }}
                className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-600 flex items-center justify-center text-slate-300 transition"
                title="Reset to Frame 1"
              >
                <RefreshCw className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Mode Switcher */}
            <div className="flex items-center bg-slate-900/90 rounded-lg p-1 border border-slate-700/50">
              <button
                type="button"
                onClick={() => {
                  setPlaybackMode('scrub');
                  setIsPlaying(false);
                }}
                className={`px-2.5 py-1 rounded text-xs font-mono flex items-center gap-1.5 transition ${
                  playbackMode === 'scrub'
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Layers className="w-3 h-3" />
                <span>3D Canvas</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setPlaybackMode('video');
                  setIsPlaying(false);
                }}
                className={`px-2.5 py-1 rounded text-xs font-mono flex items-center gap-1.5 transition ${
                  playbackMode === 'video'
                    ? 'bg-purple-500/20 text-purple-300 border border-purple-500/40'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Film className="w-3 h-3" />
                <span>HD Video</span>
              </button>
            </div>
          </div>

          {/* Interactive Range Scrubber */}
          {playbackMode === 'scrub' && (
            <div className="flex items-center gap-3">
              <input
                type="range"
                min="1"
                max={TOTAL_FRAMES}
                value={currentFrame}
                onChange={(e) => {
                  setIsPlaying(false);
                  setCurrentFrame(Number(e.target.value));
                }}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400 focus:outline-none"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
