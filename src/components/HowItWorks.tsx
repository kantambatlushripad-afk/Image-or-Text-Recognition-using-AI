import React from 'react';
import { motion } from 'framer-motion';
import { Upload, Sliders, Scan, Filter, Brain, Download, ArrowRight } from 'lucide-react';

export const HowItWorks: React.FC = () => {
  const steps = [
    {
      num: 'STEP 01',
      title: 'Upload',
      desc: 'Ingest raw PNG, JPG, WEBP visual payloads into the workspace canvas.',
      icon: Upload,
    },
    {
      num: 'STEP 02',
      title: 'Preprocess',
      desc: 'Apply OpenCV binarization, deskewing, and Gaussian blur spatial filters.',
      icon: Sliders,
    },
    {
      num: 'STEP 03',
      title: 'Recognize',
      desc: 'Run PyTesseract OCR and MobileNet-SSD deep neural networks.',
      icon: Scan,
    },
    {
      num: 'STEP 04',
      title: 'Filter',
      desc: 'Apply empirical threshold filtering to eliminate false positives.',
      icon: Filter,
    },
    {
      num: 'STEP 05',
      title: 'Understand',
      desc: 'Synthesize structured machine insights, text blocks, and bounding boxes.',
      icon: Brain,
    },
    {
      num: 'STEP 06',
      title: 'Export',
      desc: 'Export clean JSON, TXT, or PDF vector reports directly to your pipeline.',
      icon: Download,
    },
  ];

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-black text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto">
        
        {/* HEADER */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-6 border-b border-white/10">
          <div>
            <span className="text-xs uppercase tracking-widest text-white/55 font-mono">
              ARCHITECTURE &amp; PIPELINE
            </span>
            <h2 className="text-4xl sm:text-5xl font-medium tracking-tight mt-2 text-white">
              How VisionPro Works.
            </h2>
          </div>
          <p className="mt-2 md:mt-0 text-white/70 max-w-sm text-sm">
            End-to-end computer vision processing sequence from raw pixels to structured machine intelligence.
          </p>
        </div>

        {/* HORIZONTAL VISUAL PROCESS STEP GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
          {steps.map((step, idx) => {
            const IconComponent = step.icon;
            return (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group relative rounded-3xl p-6 bg-white/[0.02] border border-white/18 hover:border-accent/60 transition-all duration-300 flex flex-col justify-between hover:-translate-y-1.5"
              >
                <div>
                  <span className="text-[11px] font-mono tracking-widest text-accent uppercase block mb-4">
                    {step.num}
                  </span>

                  <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 text-white group-hover:text-accent group-hover:scale-110 transition-all">
                    <IconComponent className="w-6 h-6" />
                  </div>

                  <h3 className="text-xl font-medium text-white mb-2 tracking-tight">
                    {step.title}
                  </h3>

                  <p className="text-white/60 text-xs leading-relaxed">
                    {step.desc}
                  </p>
                </div>

                {/* Arrow connector indicator */}
                {idx < steps.length - 1 && (
                  <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 z-10 text-white/30">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
