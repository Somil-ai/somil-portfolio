import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, Radio, Sparkles } from 'lucide-react';

export default function AudioPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioCtxRef = useRef(null);
  const oscillator1Ref = useRef(null);
  const oscillator2Ref = useRef(null);
  const gainNodeRef = useRef(null);
  const lfoRef = useRef(null);

  const startCosmicSound = () => {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;

      const ctx = new AudioContext();
      audioCtxRef.current = ctx;

      // Master Gain
      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0.01, ctx.currentTime);
      masterGain.gain.exponentialRampToValueAtTime(0.06, ctx.currentTime + 3);
      masterGain.connect(ctx.destination);
      gainNodeRef.current = masterGain;

      // Deep Space Drone 1 (Sine wave C2)
      const osc1 = ctx.createOscillator();
      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(65.41, ctx.currentTime); // C2

      // Filter for warm analog warmth
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(280, ctx.currentTime);

      osc1.connect(filter);
      filter.connect(masterGain);
      osc1.start();
      oscillator1Ref.current = osc1;

      // Harmonic Drone 2 (G2 + subtle detune)
      const osc2 = ctx.createOscillator();
      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(98.00, ctx.currentTime); // G2
      osc2.detune.setValueAtTime(4, ctx.currentTime);

      const filter2 = ctx.createBiquadFilter();
      filter2.type = 'bandpass';
      filter2.frequency.setValueAtTime(440, ctx.currentTime);
      filter2.Q.setValueAtTime(3, ctx.currentTime);

      osc2.connect(filter2);
      filter2.connect(masterGain);
      osc2.start();
      oscillator2Ref.current = osc2;

      // LFO for breathing space modulation
      const lfo = ctx.createOscillator();
      lfo.frequency.setValueAtTime(0.12, ctx.currentTime); // 0.12Hz slow pulse
      const lfoGain = ctx.createGain();
      lfoGain.gain.setValueAtTime(80, ctx.currentTime);
      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency);
      lfo.start();
      lfoRef.current = lfo;

      setIsPlaying(true);
    } catch (e) {
      console.warn("Audio synthesis error:", e);
    }
  };

  const stopCosmicSound = () => {
    if (gainNodeRef.current && audioCtxRef.current) {
      gainNodeRef.current.gain.exponentialRampToValueAtTime(0.0001, audioCtxRef.current.currentTime + 1);
      setTimeout(() => {
        if (oscillator1Ref.current) {
          try { oscillator1Ref.current.stop(); } catch (_) {}
        }
        if (oscillator2Ref.current) {
          try { oscillator2Ref.current.stop(); } catch (_) {}
        }
        if (lfoRef.current) {
          try { lfoRef.current.stop(); } catch (_) {}
        }
        if (audioCtxRef.current) {
          try { audioCtxRef.current.close(); } catch (_) {}
        }
        setIsPlaying(false);
      }, 1000);
    } else {
      setIsPlaying(false);
    }
  };

  const toggleSound = () => {
    if (isPlaying) {
      stopCosmicSound();
    } else {
      startCosmicSound();
    }
  };

  useEffect(() => {
    return () => {
      stopCosmicSound();
    };
  }, []);

  return (
    <div className="fixed bottom-6 right-6 z-40">
      <button
        type="button"
        onClick={toggleSound}
        className={`group relative flex items-center gap-2.5 px-3.5 py-2.5 rounded-full border backdrop-blur-xl transition-all duration-300 shadow-xl ${
          isPlaying
            ? 'bg-cyan-950/80 border-cyan-400 text-cyan-300 shadow-cyan-500/30'
            : 'bg-slate-900/80 border-slate-700 text-slate-400 hover:text-slate-200 hover:border-slate-500'
        }`}
        title={isPlaying ? "Mute Cosmic Ambience" : "Play Cosmic Space Ambience"}
      >
        {isPlaying ? (
          <>
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-500"></span>
            </span>
            <Volume2 className="w-4 h-4 text-cyan-300 animate-pulse" />
            <span className="text-xs font-mono tracking-wider font-medium hidden sm:inline">COSMIC AUDIO [ON]</span>
          </>
        ) : (
          <>
            <VolumeX className="w-4 h-4" />
            <span className="text-xs font-mono tracking-wider font-medium hidden sm:inline">COSMIC AUDIO [OFF]</span>
          </>
        )}
      </button>
    </div>
  );
}
