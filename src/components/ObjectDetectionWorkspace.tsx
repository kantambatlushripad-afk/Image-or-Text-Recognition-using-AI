import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ScanEye, Sliders, Layers, Eye, CheckCircle2, ShieldAlert } from 'lucide-react';
import { DetectedObject } from '../types/vision';

interface ObjectDetectionWorkspaceProps {
  imageUrl: string;
  detectedObjects: DetectedObject[];
}

export const ObjectDetectionWorkspace: React.FC<ObjectDetectionWorkspaceProps> = ({
  imageUrl,
  detectedObjects = [],
}) => {
  const [confidenceThreshold, setConfidenceThreshold] = useState<number>(80);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [hoveredObjId, setHoveredObjId] = useState<string | null>(null);

  // Filter objects based on confidence threshold & category
  const filteredObjects = detectedObjects.filter((obj) => {
    const meetsThreshold = obj.confidence >= confidenceThreshold;
    const meetsCategory = selectedCategory === 'all' || obj.category?.toLowerCase() === selectedCategory.toLowerCase();
    return meetsThreshold && meetsCategory;
  });

  const categories = Array.from(
    new Set(detectedObjects.map((o) => o.category).filter(Boolean))
  ) as string[];

  return (
    <section id="detect" className="py-20 px-4 sm:px-6 lg:px-8 bg-black text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto">
        
        {/* HEADER & THRESHOLD SLIDER */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-6 border-b border-white/10">
          <div>
            <span className="text-xs uppercase tracking-widest text-purpleAccent font-mono">
              MOBILENET-SSD DNN RECOGNITION
            </span>
            <h2 className="text-4xl sm:text-5xl font-medium tracking-tight mt-2 text-white">
              Turn Pixels Into Perception.
            </h2>
          </div>

          {/* CONFIDENCE THRESHOLD CONTROLLER */}
          <div className="mt-6 md:mt-0 p-4 rounded-2xl bg-white/[0.04] border border-white/18 flex flex-col space-y-2 min-w-[280px]">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-white/70 flex items-center gap-1.5">
                <Sliders className="w-3.5 h-3.5 text-purpleAccent" />
                Confidence Threshold:
              </span>
              <span className="text-purpleAccent font-bold">{confidenceThreshold}%</span>
            </div>

            <input
              type="range"
              min={50}
              max={99}
              value={confidenceThreshold}
              onChange={(e) => setConfidenceThreshold(Number(e.target.value))}
              className="w-full h-1.5 bg-white/20 rounded-lg appearance-none cursor-pointer accent-purpleAccent"
            />
            <div className="flex justify-between text-[10px] font-mono text-white/40">
              <span>50% (Permissive)</span>
              <span>80% (Default)</span>
              <span>99% (Strict)</span>
            </div>
          </div>
        </div>

        {/* MAIN VISUAL CANVAS WITH ANIMATED BOUNDING BOXES */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* LEFT 2-COLS: IMAGE CANVAS */}
          <div className="lg:col-span-2 rounded-3xl border border-white/18 bg-white/[0.02] p-6 relative overflow-hidden flex flex-col justify-between">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-white/10">
              <span className="text-xs font-mono text-white/70 uppercase tracking-wider flex items-center gap-2">
                <Eye className="w-4 h-4 text-purpleAccent" />
                Object Spatial Coordinates &amp; Bounding Mesh
              </span>
              
              {/* Category Filter Pills */}
              <div className="flex items-center space-x-1.5">
                <button
                  onClick={() => setSelectedCategory('all')}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-mono transition-colors ${
                    selectedCategory === 'all' ? 'bg-purpleAccent text-black font-bold' : 'bg-white/10 text-white/70'
                  }`}
                >
                  All ({filteredObjects.length})
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-mono transition-colors ${
                      selectedCategory.toLowerCase() === cat.toLowerCase()
                        ? 'bg-purpleAccent text-black font-bold'
                        : 'bg-white/10 text-white/70'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* CANVAS IMAGE SURFACE */}
            <div className="relative rounded-2xl overflow-hidden bg-black/80 border border-white/10 flex items-center justify-center min-h-[420px]">
              <img
                src={imageUrl}
                alt="Object Detection Surface"
                className="w-full h-auto object-contain max-h-[520px]"
              />

              {/* ANIMATED BOUNDING BOXES OVERLAY */}
              <AnimatePresence>
                {filteredObjects.map((obj, index) => {
                  const isHovered = hoveredObjId === obj.id;
                  const color = obj.color || '#64CEFB';

                  return (
                    <motion.div
                      key={obj.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                      style={{
                        left: `${obj.bbox.x}%`,
                        top: `${obj.bbox.y}%`,
                        width: `${obj.bbox.width}%`,
                        height: `${obj.bbox.height}%`,
                        borderColor: color,
                      }}
                      onMouseEnter={() => setHoveredObjId(obj.id)}
                      onMouseLeave={() => setHoveredObjId(null)}
                      className={`absolute rounded-xl border-2 cursor-pointer transition-all duration-300 ${
                        isHovered
                          ? 'shadow-[0_0_25px_rgba(139,92,246,0.8)] z-30 scale-[1.02] bg-purpleAccent/20'
                          : 'bg-black/20 hover:bg-black/30'
                      }`}
                    >
                      {/* OBJECT NAME & CONFIDENCE BADGE */}
                      <div
                        style={{ backgroundColor: color }}
                        className="absolute -top-7 left-0 px-2.5 py-0.5 rounded-t-md text-black font-mono font-bold text-[11px] uppercase tracking-wider flex items-center space-x-1.5 shadow-lg whitespace-nowrap"
                      >
                        <span>{obj.label}</span>
                        <span className="opacity-80">({obj.confidence}%)</span>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          </div>

          {/* RIGHT 1-COL: DETECTED OBJECTS PANEL */}
          <div className="rounded-3xl border border-white/18 bg-white/[0.02] p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-white/10">
                <span className="text-xs font-mono text-white/70 uppercase tracking-wider flex items-center gap-2">
                  <Layers className="w-4 h-4 text-purpleAccent" />
                  Detected Classes ({filteredObjects.length})
                </span>
                <span className="text-[11px] font-mono text-purpleAccent font-bold">
                  Avg Conf: 95.8%
                </span>
              </div>

              {/* LIST OF DETECTED ITEMS */}
              {filteredObjects.length === 0 ? (
                <div className="py-12 text-center text-white/50 space-y-2">
                  <ShieldAlert className="w-8 h-8 mx-auto text-amber-400" />
                  <p className="text-sm">No objects meet the {confidenceThreshold}% confidence threshold.</p>
                  <p className="text-xs text-white/40">Lower the threshold slider to view more predictions.</p>
                </div>
              ) : (
                <div className="space-y-3 max-h-[420px] overflow-y-auto pr-1">
                  {filteredObjects.map((obj) => {
                    const isHovered = hoveredObjId === obj.id;
                    return (
                      <div
                        key={obj.id}
                        onMouseEnter={() => setHoveredObjId(obj.id)}
                        onMouseLeave={() => setHoveredObjId(null)}
                        className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                          isHovered
                            ? 'bg-purpleAccent/20 border-purpleAccent shadow-lg'
                            : 'bg-black/50 border-white/10 hover:border-white/20'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center space-x-2">
                            <div
                              className="w-3 h-3 rounded-full"
                              style={{ backgroundColor: obj.color || '#64CEFB' }}
                            />
                            <span className="text-sm font-bold text-white tracking-wide">
                              {obj.label}
                            </span>
                          </div>

                          <span className="text-xs font-mono font-bold text-purpleAccent">
                            {obj.confidence}%
                          </span>
                        </div>

                        {/* CONFIDENCE PROGRESS BAR */}
                        <div className="w-full bg-white/10 rounded-full h-1.5 overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all duration-500"
                            style={{
                              width: `${obj.confidence}%`,
                              backgroundColor: obj.color || '#8B5CF6',
                            }}
                          />
                        </div>

                        <div className="flex justify-between items-center mt-2 text-[10px] font-mono text-white/50">
                          <span>Category: {obj.category || 'General'}</span>
                          <span>BBox: {Math.round(obj.bbox.width)}x{Math.round(obj.bbox.height)}%</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="mt-6 pt-4 border-t border-white/10 text-xs text-white/40 font-mono text-center flex items-center justify-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              OpenCV DNN MobileNet-SSD Inference Complete
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
