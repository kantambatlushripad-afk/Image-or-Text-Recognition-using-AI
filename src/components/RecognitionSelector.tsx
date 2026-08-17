import React from 'react';
import { motion } from 'framer-motion';
import { ScanText, ScanEye, Image as ImageIcon, ArrowRight } from 'lucide-react';
import { RecognitionType } from '../types/vision';

interface RecognitionSelectorProps {
  onSelectOption: (type: RecognitionType) => void;
}

export const RecognitionSelector: React.FC<RecognitionSelectorProps> = ({ onSelectOption }) => {
  const options = [
    {
      id: 'ocr' as RecognitionType,
      title: 'OCR',
      tagline: 'Read Every Detail',
      description: 'Extract readable text, characters, tables, and document layout directly from images.',
      icon: ScanText,
      buttonText: 'Try OCR',
      badge: 'Optical Character Recognition',
      color: 'from-accent/20 via-black to-black',
      borderColor: 'group-hover:border-accent/60',
      textColor: 'text-accent',
    },
    {
      id: 'object-detection' as RecognitionType,
      title: 'Object Detection',
      tagline: 'Perceive Every Target',
      description: 'Identify multi-class objects and pinpoint coordinates with precision bounding boxes.',
      icon: ScanEye,
      buttonText: 'Detect Objects',
      badge: 'MobileNet-SSD DNN Engine',
      color: 'from-purpleAccent/20 via-black to-black',
      borderColor: 'group-hover:border-purpleAccent/60',
      textColor: 'text-purpleAccent',
    },
    {
      id: 'preprocessing' as RecognitionType,
      title: 'Image Analysis',
      tagline: 'Prepare Every Pixel',
      description: 'Preprocess, deskew, sharpen, and transform visual data with OpenCV laboratory filters.',
      icon: ImageIcon,
      buttonText: 'Analyze Image',
      badge: 'OpenCV Preprocessing Lab',
      color: 'from-blue-500/20 via-black to-black',
      borderColor: 'group-hover:border-blue-400/60',
      textColor: 'text-blue-400',
    },
  ];

  return (
    <section id="recognition" className="py-24 px-4 sm:px-6 lg:px-8 bg-black text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto">
        
        {/* EDITORIAL SECTION HEADER */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-6 border-b border-white/10">
          <div>
            <span className="text-xs uppercase tracking-widest text-white/55 font-mono">
              RECOGNITION WORKSPACE
            </span>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-medium tracking-tight mt-2 text-white">
              One Image.<br />
              <span className="text-white/80 font-normal">Multiple Possibilities.</span>
            </h2>
          </div>
          <p className="mt-4 md:mt-0 text-white/70 max-w-sm text-sm sm:text-base font-normal">
            Choose how VisionPro interprets your image to extract structured machine-readable intelligence.
          </p>
        </div>

        {/* LARGE EDITORIAL PANELS GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {options.map((opt, index) => {
            const IconComponent = opt.icon;
            return (
              <motion.div
                key={opt.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                onClick={() => onSelectOption(opt.id)}
                className={`group relative rounded-3xl p-8 sm:p-10 bg-gradient-to-b ${opt.color} border border-white/18 ${opt.borderColor} hover:border-opacity-100 transition-all duration-500 cursor-pointer flex flex-col justify-between overflow-hidden min-h-[420px] shadow-2xl hover:-translate-y-1.5`}
              >
                {/* Background ambient lighting blur */}
                <div className="absolute -right-16 -top-16 w-48 h-48 rounded-full bg-white/5 blur-3xl group-hover:bg-white/10 transition-colors pointer-events-none" />

                {/* Top Badge & Icon */}
                <div>
                  <div className="flex items-center justify-between mb-8">
                    <span className="text-[11px] font-mono tracking-wider uppercase px-3 py-1 rounded-full bg-white/10 border border-white/15 text-white/80">
                      {opt.badge}
                    </span>
                    <div className="p-3 rounded-2xl bg-white/5 border border-white/10 group-hover:scale-110 group-hover:bg-white/15 transition-all">
                      <IconComponent className={`w-6 h-6 ${opt.textColor}`} />
                    </div>
                  </div>

                  <h3 className="text-3xl sm:text-4xl font-medium tracking-tight text-white mb-2">
                    {opt.title}
                  </h3>
                  <p className={`text-xs uppercase tracking-wider font-mono mb-4 ${opt.textColor}`}>
                    {opt.tagline}
                  </p>
                  <p className="text-white/70 text-sm leading-relaxed">
                    {opt.description}
                  </p>
                </div>

                {/* Editorial Bottom Action */}
                <div className="pt-8 border-t border-white/10 flex items-center justify-between mt-8">
                  <span className="text-xs uppercase font-mono tracking-widest text-white/50 group-hover:text-white transition-colors">
                    SELECT MODE
                  </span>
                  <button className="group/btn inline-flex items-center space-x-2 px-5 py-2.5 rounded-full bg-white text-black font-semibold text-xs hover:bg-accent transition-all duration-300">
                    <span>{opt.buttonText}</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-1" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
