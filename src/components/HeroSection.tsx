import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown, Sparkles, Zap, Eye, Shield, Cpu } from 'lucide-react';
import { ShinyText } from './ShinyText';

interface HeroSectionProps {
  onStartRecognition: () => void;
  onExploreClick: () => void;
}

// Floating particle component
const Particle: React.FC<{ delay: number; x: number; size: number; speed: number }> = ({ delay, x, size, speed }) => (
  <motion.div
    className="absolute rounded-full bg-accent/30 pointer-events-none"
    style={{ left: `${x}%`, bottom: '-10px', width: size, height: size }}
    animate={{ y: [0, -800], opacity: [0, 0.8, 0] }}
    transition={{ duration: speed, delay, repeat: Infinity, ease: 'linear' }}
  />
);

// Scanning grid lines
const GridLines: React.FC = () => (
  <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-[0.07]">
    <div className="w-full h-full" style={{
      backgroundImage: `
        linear-gradient(to right, rgba(100,206,251,0.6) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(100,206,251,0.6) 1px, transparent 1px)
      `,
      backgroundSize: '80px 80px'
    }} />
  </div>
);

// Animated scan laser line
const ScanLaser: React.FC = () => (
  <motion.div
    className="absolute left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-accent to-transparent pointer-events-none z-10 opacity-60"
    animate={{ top: ['0%', '100%', '0%'] }}
    transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
  />
);

// Stat badge component
const StatBadge: React.FC<{ value: string; label: string; icon: React.ReactNode }> = ({ value, label, icon }) => (
  <motion.div
    className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md"
    whileHover={{ scale: 1.03, borderColor: 'rgba(100,206,251,0.4)' }}
  >
    <div className="text-accent">{icon}</div>
    <div>
      <div className="text-white font-bold text-lg leading-none">{value}</div>
      <div className="text-white/50 text-xs font-mono mt-0.5">{label}</div>
    </div>
  </motion.div>
);

export const HeroSection: React.FC<HeroSectionProps> = ({
  onStartRecognition,
  onExploreClick,
}) => {
  const particles = Array.from({ length: 18 }, (_, i) => ({
    delay: i * 0.6,
    x: (i * 5.5 + 5) % 100,
    size: Math.random() * 4 + 2,
    speed: Math.random() * 10 + 12,
  }));

  return (
    <section
      className="relative min-h-screen h-screen w-full bg-black overflow-hidden flex flex-col justify-between pt-20 pb-8 select-none"
      aria-label="VisionPro Hero Section"
    >
      {/* ─── CINEMATIC VIDEO BACKGROUND ─── */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover scale-[1.08] brightness-[0.5] contrast-125"
          poster="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='100%25' height='100%25'><rect fill='%23000'/></svg>"
        >
          <source src="https://assets.mixkit.co/videos/preview/mixkit-circuit-board-microchip-close-up-40176-large.mp4" type="video/mp4" />
          <source src="https://assets.mixkit.co/videos/preview/mixkit-abstract-technology-background-657-large.mp4" type="video/mp4" />
        </video>

        {/* Multi-layer depth overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/90" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/60" />

        {/* Radial accent glow */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_60%,rgba(100,206,251,0.12),transparent_70%)]" />

        {/* Subtle vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_100%_100%_at_50%_50%,transparent_40%,rgba(0,0,0,0.8)_100%)]" />
      </div>

      {/* ─── GRID LINES ─── */}
      <GridLines />

      {/* ─── SCAN LASER ─── */}
      <ScanLaser />

      {/* ─── FLOATING PARTICLES ─── */}
      <div className="absolute inset-0 pointer-events-none">
        {particles.map((p, i) => (
          <Particle key={i} {...p} />
        ))}
      </div>

      {/* ─── TOP TWO-COLUMN SUPPORTING CONTENT ─── */}
      <div className="relative z-20 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-4 items-start pt-4">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="max-w-[420px]"
        >
          <p className="text-white/70 text-xs sm:text-sm leading-relaxed border-l-2 border-accent/60 pl-3">
            We transform images into intelligent information using computer vision, OCR, and AI-powered neural recognition.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col items-start md:items-end gap-3"
        >
          <p className="text-white/70 text-xs sm:text-sm text-left md:text-right">
            AI-Powered Vision. Built for Real-World Recognition.
          </p>

          {/* Animated live status indicator */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
            <span className="text-[11px] font-mono tracking-wider text-emerald-400 uppercase">
              Recognition Engine Ready
            </span>
          </div>
        </motion.div>
      </div>

      {/* ─── CENTER HERO CONTENT ─── */}
      <div className="relative z-20 flex-1 flex flex-col items-center justify-center text-center px-4 sm:px-6 -mt-8">

        {/* Eyebrow label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="inline-flex items-center gap-2 mb-6"
        >
          <div className="h-px w-8 bg-accent/60" />
          <span className="text-[11px] sm:text-xs uppercase tracking-[0.25em] text-accent font-semibold">
            Image Intelligence Redefined
          </span>
          <div className="h-px w-8 bg-accent/60" />
        </motion.div>

        {/* ─── OVERSIZED MAIN HEADING ─── */}
        <motion.h1
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="text-[clamp(3.5rem,12vw,9rem)] font-medium tracking-tighter leading-[0.82] text-white select-none"
        >
          <span className="block">See.</span>
          <span className="block">
            <ShinyText text="Understand." speed={3} />
          </span>
          <span className="block">
            <ShinyText text="Everything." speed={3} />
          </span>
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="mt-7 max-w-[600px] text-white/60 text-sm sm:text-base md:text-lg leading-relaxed"
        >
          Extract text, detect objects, analyze images — and turn visual data into structured, machine-readable AI intelligence.
        </motion.p>

        {/* ─── CTA BUTTONS ─── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button
            onClick={onStartRecognition}
            className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white text-black font-semibold text-sm overflow-hidden transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_40px_rgba(100,206,251,0.5)] shadow-2xl"
          >
            {/* Accent shimmer on hover */}
            <span className="absolute inset-0 bg-gradient-to-r from-accent via-white to-accent opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[length:200%_100%] animate-none group-hover:animate-shimmer" />
            <span className="relative z-10">Start Recognition</span>
            <ArrowRight className="relative z-10 w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </button>

          <button
            onClick={onExploreClick}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white/5 text-white/80 hover:text-white font-medium text-sm border border-white/15 hover:border-white/35 hover:bg-white/10 transition-all duration-300 hover:-translate-y-0.5 backdrop-blur-sm"
          >
            <span>Explore Features</span>
          </button>
        </motion.div>

        {/* ─── STAT BADGES ─── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          <StatBadge value="98.4%" label="Avg Accuracy" icon={<Shield className="w-4 h-4" />} />
          <StatBadge value="< 500ms" label="Inference Time" icon={<Zap className="w-4 h-4" />} />
          <StatBadge value="1,420+" label="Total Scans" icon={<Eye className="w-4 h-4" />} />
          <StatBadge value="MobileNet" label="DNN Engine" icon={<Cpu className="w-4 h-4" />} />
        </motion.div>
      </div>

      {/* ─── SCROLL INDICATOR ─── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="relative z-20 flex flex-col items-center gap-1.5 cursor-pointer pb-2"
        onClick={onExploreClick}
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-white/40 font-mono">Scroll to Explore</span>
        <motion.div
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown className="w-5 h-5 text-white/50" />
        </motion.div>
      </motion.div>

      {/* ─── BOTTOM ACCENT LINE ─── */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent z-20" />
    </section>
  );
};
