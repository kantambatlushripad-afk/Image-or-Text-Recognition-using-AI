import React from 'react';
import { Eye, ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-16 px-4 sm:px-6 lg:px-8 bg-black text-white border-t border-white/10 select-none">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        
        {/* LOGO & TAGLINE */}
        <div className="flex items-center space-x-4">
          <div className="w-10 h-10 rounded-full border-2 border-white flex items-center justify-center">
            <div className="w-3 h-3 rounded-full bg-accent" />
          </div>
          <div>
            <h3 className="text-xl font-bold tracking-tight text-white">VisionPro</h3>
            <p className="text-xs text-white/55 font-mono">See. Understand. Extract.</p>
          </div>
        </div>

        {/* COPYRIGHT & SECONDARY TAGLINE */}
        <div className="text-center md:text-center text-xs text-white/50 font-mono">
          <p>© 2026 VisionPro AI Computer Vision Platform. All rights reserved.</p>
          <p className="mt-1 text-white/40">Transforming visual pixels into machine-readable insights.</p>
        </div>

        {/* BACK TO TOP BUTTON */}
        <button
          onClick={scrollToTop}
          className="inline-flex items-center space-x-2 px-4 py-2 rounded-full border border-white/18 bg-white/5 hover:bg-white hover:text-black text-xs font-semibold transition-all group"
        >
          <span>Back to Top</span>
          <ArrowUp className="w-3.5 h-3.5 transition-transform group-hover:-translate-y-0.5" />
        </button>

      </div>
    </footer>
  );
};
