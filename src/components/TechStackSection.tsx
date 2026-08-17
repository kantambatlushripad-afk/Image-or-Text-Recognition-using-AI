import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Terminal, Code, Cpu } from 'lucide-react';

export const TechStackSection: React.FC = () => {
  const [hoveredTech, setHoveredTech] = useState<string | null>(null);

  const technologies = [
    { name: 'Python', desc: 'Core backend inference runtime and computer vision API server.' },
    { name: 'OpenCV', desc: 'Open Source Computer Vision Library for image matrix transformations.' },
    { name: 'Tesseract OCR', desc: 'HP/Google optical character recognition engine with neural LSTM.' },
    { name: 'pytesseract', desc: 'Python wrapper for Tesseract OCR text extraction engine.' },
    { name: 'MobileNet-SSD', desc: 'Single Shot MultiBox Detector lightweight deep neural network model.' },
    { name: 'OpenCV DNN', desc: 'Deep Neural Network inference module optimized for MobileNet weights.' },
    { name: 'NumPy', desc: 'High-performance multi-dimensional array image manipulation library.' },
    { name: 'Pillow', desc: 'Python Imaging Library for image decoding, cropping, and color space math.' },
    { name: 'React 18', desc: 'Declarative component architecture for ultra-responsive visual feedback.' },
    { name: 'TypeScript', desc: 'Type-safe computer vision state models and bounding box math.' },
    { name: 'Tailwind CSS', desc: 'Utility-first CSS framework enforcing cinematic editorial styling.' },
    { name: 'Framer Motion', desc: 'Production physics animation engine for smooth visual transitions.' },
  ];

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-black text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto">
        
        {/* HEADER */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-6 border-b border-white/10">
          <div>
            <span className="text-xs uppercase tracking-widest text-white/55 font-mono">
              ENGINEERING FOUNDATION
            </span>
            <h2 className="text-4xl sm:text-5xl font-medium tracking-tight mt-2 text-white">
              Built On Modern AI Technology.
            </h2>
          </div>
          <p className="mt-2 md:mt-0 text-white/70 max-w-sm text-sm">
            Interactive tech stack showcasing the underlying algorithms, deep neural models, and visual frameworks.
          </p>
        </div>

        {/* MINIMAL TYPOGRAPHY-BASED INTERACTIVE TEXT GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {technologies.map((tech) => {
            const isHovered = hoveredTech === tech.name;
            return (
              <motion.div
                key={tech.name}
                onMouseEnter={() => setHoveredTech(tech.name)}
                onMouseLeave={() => setHoveredTech(null)}
                className={`p-6 rounded-3xl border transition-all duration-300 cursor-pointer ${
                  isHovered
                    ? 'border-accent bg-accent/10 shadow-[0_0_20px_rgba(100,206,251,0.3)] scale-[1.03]'
                    : 'border-white/18 bg-white/[0.02] hover:border-white/40'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-2xl font-bold tracking-tight text-white group-hover:text-accent">
                    {tech.name}
                  </span>
                  <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                </div>
                <p className="text-white/60 text-xs leading-relaxed font-sans">
                  {tech.desc}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
