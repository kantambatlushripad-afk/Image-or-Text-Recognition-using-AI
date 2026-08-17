import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sliders, RotateCcw, Image as ImageIcon, Sparkles, MoveHorizontal } from 'lucide-react';
import { PreprocessingOptions } from '../types/vision';

interface PreprocessingLabProps {
  imageUrl: string;
  onOptionsChange?: (options: PreprocessingOptions) => void;
}

export const PreprocessingLab: React.FC<PreprocessingLabProps> = ({
  imageUrl,
  onOptionsChange,
}) => {
  const [options, setOptions] = useState<PreprocessingOptions>({
    grayscale: false,
    gaussianBlur: 0,
    adaptiveThreshold: false,
    brightness: 0,
    contrast: 0,
    sharpness: 0,
    deskew: false,
  });

  const [sliderPosition, setSliderPosition] = useState<number>(50); // 0 to 100 %
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const processedCanvasRef = useRef<HTMLCanvasElement>(null);

  // Apply real-time canvas transformations to render the "After" image
  useEffect(() => {
    if (!imageUrl || !processedCanvasRef.current) return;

    const canvas = processedCanvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = imageUrl;

    img.onload = () => {
      canvas.width = img.naturalWidth || 800;
      canvas.height = img.naturalHeight || 600;

      // Reset filter & context
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Build CSS Filter String for canvas context
      const filters: string[] = [];

      if (options.grayscale) filters.push('grayscale(100%)');
      if (options.gaussianBlur > 0) filters.push(`blur(${options.gaussianBlur}px)`);
      
      const brightnessVal = 100 + options.brightness;
      const contrastVal = 100 + options.contrast;
      filters.push(`brightness(${brightnessVal}%)`);
      filters.push(`contrast(${contrastVal}%)`);

      ctx.filter = filters.length ? filters.join(' ') : 'none';

      // Handle Deskew rotation transform if enabled
      if (options.deskew) {
        ctx.save();
        ctx.translate(canvas.width / 2, canvas.height / 2);
        ctx.rotate((-2.5 * Math.PI) / 180); // Simulate -2.5 deg auto deskew
        ctx.drawImage(img, -canvas.width / 2, -canvas.height / 2);
        ctx.restore();
      } else {
        ctx.drawImage(img, 0, 0);
      }

      // Handle Adaptive Threshold Binarization effect if toggled
      if (options.adaptiveThreshold) {
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const data = imageData.data;
        for (let i = 0; i < data.length; i += 4) {
          const avg = (data[i] + data[i + 1] + data[i + 2]) / 3;
          const binary = avg > 128 ? 255 : 0;
          data[i] = binary;
          data[i + 1] = binary;
          data[i + 2] = binary;
        }
        ctx.putImageData(imageData, 0, 0);
      }
    };
  }, [imageUrl, options]);

  const handleReset = () => {
    const defaultOptions: PreprocessingOptions = {
      grayscale: false,
      gaussianBlur: 0,
      adaptiveThreshold: false,
      brightness: 0,
      contrast: 0,
      sharpness: 0,
      deskew: false,
    };
    setOptions(defaultOptions);
  };

  const handleSliderMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (isDragging) {
      handleSliderMove(e.touches[0].clientX);
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      handleSliderMove(e.clientX);
    }
  };

  return (
    <section id="lab" className="py-20 px-4 sm:px-6 lg:px-8 bg-black text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto">
        
        {/* HEADER */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-6 border-b border-white/10">
          <div>
            <span className="text-xs uppercase tracking-widest text-blue-400 font-mono">
              OPENCV PREPROCESSING LABORATORY
            </span>
            <h2 className="text-4xl sm:text-5xl font-medium tracking-tight mt-2 text-white">
              Prepare Every Pixel.
            </h2>
          </div>
          <p className="mt-2 md:mt-0 text-white/70 max-w-md text-sm">
            Tune image brightness, contrast, adaptive thresholding, and binarization for peak AI recognition performance.
          </p>
        </div>

        {/* WORKSPACE GRID: CONTROLS LEFT, BEFORE/AFTER SLIDER RIGHT */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* LEFT 1-COL: PREPROCESSING CONTROLS PANEL */}
          <div className="rounded-3xl border border-white/18 bg-white/[0.02] p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-6 pb-3 border-b border-white/10">
                <span className="text-xs font-mono text-white/70 uppercase tracking-wider flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-blue-400" />
                  Visual Tuning Controls
                </span>

                <button
                  onClick={handleReset}
                  className="inline-flex items-center space-x-1 text-xs text-white/60 hover:text-white transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset All</span>
                </button>
              </div>

              <div className="space-y-6">
                {/* TOGGLES: GRAYSCALE, ADAPTIVE THRESHOLD, DESKEW */}
                <div className="grid grid-cols-1 gap-3">
                  <label className="flex items-center justify-between p-3 rounded-2xl bg-black/50 border border-white/10 cursor-pointer hover:border-white/20 transition-colors">
                    <span className="text-xs font-semibold text-white">Grayscale Mode</span>
                    <input
                      type="checkbox"
                      checked={options.grayscale}
                      onChange={(e) => setOptions({ ...options, grayscale: e.target.checked })}
                      className="w-4 h-4 accent-blue-400 cursor-pointer rounded"
                    />
                  </label>

                  <label className="flex items-center justify-between p-3 rounded-2xl bg-black/50 border border-white/10 cursor-pointer hover:border-white/20 transition-colors">
                    <span className="text-xs font-semibold text-white">Adaptive Threshold (Binarize)</span>
                    <input
                      type="checkbox"
                      checked={options.adaptiveThreshold}
                      onChange={(e) => setOptions({ ...options, adaptiveThreshold: e.target.checked })}
                      className="w-4 h-4 accent-blue-400 cursor-pointer rounded"
                    />
                  </label>

                  <label className="flex items-center justify-between p-3 rounded-2xl bg-black/50 border border-white/10 cursor-pointer hover:border-white/20 transition-colors">
                    <span className="text-xs font-semibold text-white">Auto Deskew Alignment</span>
                    <input
                      type="checkbox"
                      checked={options.deskew}
                      onChange={(e) => setOptions({ ...options, deskew: e.target.checked })}
                      className="w-4 h-4 accent-blue-400 cursor-pointer rounded"
                    />
                  </label>
                </div>

                {/* SLIDERS: BRIGHTNESS, CONTRAST, GAUSSIAN BLUR, SHARPNESS */}
                <div className="space-y-4 pt-2">
                  <div>
                    <div className="flex justify-between text-xs font-mono text-white/70 mb-1">
                      <span>Brightness</span>
                      <span className="text-blue-400 font-bold">{options.brightness}</span>
                    </div>
                    <input
                      type="range"
                      min={-100}
                      max={100}
                      value={options.brightness}
                      onChange={(e) => setOptions({ ...options, brightness: Number(e.target.value) })}
                      className="w-full h-1.5 bg-white/20 rounded-lg appearance-none cursor-pointer accent-blue-400"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-mono text-white/70 mb-1">
                      <span>Contrast</span>
                      <span className="text-blue-400 font-bold">{options.contrast}</span>
                    </div>
                    <input
                      type="range"
                      min={-100}
                      max={100}
                      value={options.contrast}
                      onChange={(e) => setOptions({ ...options, contrast: Number(e.target.value) })}
                      className="w-full h-1.5 bg-white/20 rounded-lg appearance-none cursor-pointer accent-blue-400"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-mono text-white/70 mb-1">
                      <span>Gaussian Blur</span>
                      <span className="text-blue-400 font-bold">{options.gaussianBlur}px</span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={10}
                      value={options.gaussianBlur}
                      onChange={(e) => setOptions({ ...options, gaussianBlur: Number(e.target.value) })}
                      className="w-full h-1.5 bg-white/20 rounded-lg appearance-none cursor-pointer accent-blue-400"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-white/10 text-xs text-white/40 font-mono">
              Live OpenCV parameters active. Drag Before/After handle to compare pixel changes.
            </div>
          </div>

          {/* RIGHT 2-COLS: DRAGGABLE BEFORE / AFTER COMPARISON SLIDER */}
          <div className="lg:col-span-2 rounded-3xl border border-white/18 bg-white/[0.02] p-6 relative overflow-hidden flex flex-col justify-between">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-white/10">
              <span className="text-xs font-mono text-white/70 uppercase tracking-wider flex items-center gap-2">
                <MoveHorizontal className="w-4 h-4 text-blue-400" />
                Interactive Before / After Comparison Canvas
              </span>
              <div className="flex items-center space-x-3 text-[11px] font-mono">
                <span className="px-2 py-0.5 rounded bg-white/10 text-white/60">BEFORE (ORIGINAL)</span>
                <span className="px-2 py-0.5 rounded bg-blue-500/20 text-blue-400">AFTER (PROCESSED)</span>
              </div>
            </div>

            {/* COMPARISON CONTAINER */}
            <div
              ref={containerRef}
              onMouseDown={() => setIsDragging(true)}
              onMouseUp={() => setIsDragging(false)}
              onMouseLeave={() => setIsDragging(false)}
              onMouseMove={handleMouseMove}
              onTouchStart={() => setIsDragging(true)}
              onTouchEnd={() => setIsDragging(false)}
              onTouchMove={handleTouchMove}
              className="relative rounded-2xl overflow-hidden bg-black/90 border border-white/10 min-h-[420px] max-h-[520px] select-none cursor-ew-resize flex items-center justify-center"
            >
              {/* ORIGINAL IMAGE (BEFORE - BACKGROUND) */}
              <img
                src={imageUrl}
                alt="Original Visual Source"
                className="w-full h-auto object-contain max-h-[500px]"
              />

              {/* PROCESSED CANVAS (AFTER - OVERLAY CLIPPED) */}
              <div
                style={{ width: `${sliderPosition}%` }}
                className="absolute inset-y-0 left-0 overflow-hidden border-r-2 border-accent shadow-[0_0_20px_rgba(100,206,251,0.8)] z-10"
              >
                <canvas
                  ref={processedCanvasRef}
                  className="w-full h-auto object-contain max-h-[500px] min-w-full"
                />
              </div>

              {/* CENTER DRAGGABLE SLIDER HANDLE */}
              <div
                style={{ left: `${sliderPosition}%` }}
                className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 z-20 w-9 h-9 rounded-full bg-accent text-black flex items-center justify-center shadow-[0_0_20px_rgba(100,206,251,0.9)] cursor-ew-resize border-2 border-white pointer-events-none"
              >
                <MoveHorizontal className="w-4 h-4 font-bold" />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
