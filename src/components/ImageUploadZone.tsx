import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Upload, Image as ImageIcon, RefreshCw, Trash2, Maximize2, Download, Check, Sparkles } from 'lucide-react';
import { SAMPLE_IMAGES, SampleImage } from '../assets/sample-images';

interface ImageUploadZoneProps {
  currentImage: string | null;
  fileName: string | null;
  onImageSelected: (url: string, name: string) => void;
  onRemoveImage: () => void;
}

export const ImageUploadZone: React.FC<ImageUploadZoneProps> = ({
  currentImage,
  fileName,
  onImageSelected,
  onRemoveImage,
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const processFile = (file: File) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      if (event.target?.result) {
        onImageSelected(event.target.result as string, file.name);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const handleDownload = () => {
    if (!currentImage) return;
    const a = document.createElement('a');
    a.href = currentImage;
    a.download = fileName || 'visionpro-image.png';
    a.click();
  };

  return (
    <section id="upload" className="py-20 px-4 sm:px-6 lg:px-8 bg-black border-t border-white/10 text-white">
      <div className="max-w-7xl mx-auto">
        
        {/* HEADER */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs uppercase tracking-widest text-white/55 font-mono">
            INPUT SOURCE WORKSPACE
          </span>
          <h2 className="text-4xl sm:text-5xl font-medium tracking-tight mt-2 text-white">
            Bring Your Image.
          </h2>
          <p className="text-white/70 text-base sm:text-lg mt-3">
            Drop an image or select a sample visual payload to run VisionPro recognition.
          </p>
        </div>

        {/* DRAG & DROP AREA OR PREVIEW */}
        <div className="max-w-4xl mx-auto">
          {!currentImage ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`relative rounded-3xl border-2 border-dashed p-12 sm:p-16 text-center cursor-pointer transition-all duration-300 flex flex-col items-center justify-center min-h-[380px] ${
                isDragging
                  ? 'border-accent bg-accent/10 scale-[1.01]'
                  : 'border-white/20 hover:border-white/40 bg-white/[0.02] hover:bg-white/[0.04]'
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/png, image/jpeg, image/jpg, image/webp"
                className="hidden"
                onChange={handleFileChange}
              />
              
              <div className="w-16 h-16 rounded-full bg-white/5 border border-white/18 flex items-center justify-center mb-6 text-accent group-hover:scale-110 transition-transform">
                <Upload className="w-8 h-8 text-accent animate-bounce" />
              </div>

              <h3 className="text-xl sm:text-2xl font-medium text-white mb-2">
                Drag & Drop Your Image Here
              </h3>
              <p className="text-white/60 text-sm max-w-md mb-6">
                Supports PNG, JPG, JPEG, WEBP images up to 25MB.
              </p>

              <button className="px-6 py-3 rounded-full bg-white text-black font-semibold text-xs uppercase tracking-wider hover:bg-accent transition-colors shadow-lg">
                Upload Image File
              </button>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="relative rounded-3xl border border-white/18 bg-white/[0.02] p-4 sm:p-6 overflow-hidden"
            >
              {/* IMAGE HEADER & CONTROLS */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 mb-4 border-b border-white/10">
                <div className="flex items-center space-x-3 overflow-hidden">
                  <div className="p-2 rounded-xl bg-white/10 text-accent">
                    <ImageIcon className="w-5 h-5" />
                  </div>
                  <div className="truncate">
                    <p className="text-sm font-medium text-white truncate">{fileName}</p>
                    <p className="text-xs text-white/50">Ready for VisionPro Processing</p>
                  </div>
                </div>

                {/* CONTROLS: REPLACE, REMOVE, FULLSCREEN, DOWNLOAD */}
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-medium transition-colors"
                    title="Replace Image"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Replace</span>
                  </button>

                  <button
                    onClick={() => setIsFullscreen(!isFullscreen)}
                    className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                    title="Toggle Fullscreen"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </button>

                  <button
                    onClick={handleDownload}
                    className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                    title="Download Source Image"
                  >
                    <Download className="w-4 h-4" />
                  </button>

                  <button
                    onClick={onRemoveImage}
                    className="p-2 rounded-full bg-red-500/20 hover:bg-red-500/30 text-red-400 transition-colors"
                    title="Remove Image"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* IMAGE PREVIEW SURFACE */}
              <div className="relative rounded-2xl overflow-hidden bg-black/60 border border-white/10 flex items-center justify-center max-h-[500px]">
                <img
                  src={currentImage}
                  alt={fileName || 'Uploaded Source Visual'}
                  className="max-h-[480px] w-auto object-contain rounded-xl"
                />
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/png, image/jpeg, image/jpg, image/webp"
                className="hidden"
                onChange={handleFileChange}
              />
            </motion.div>
          )}

          {/* QUICK SAMPLE IMAGES SELECTOR GALLERY */}
          <div className="mt-10 pt-8 border-t border-white/10">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-mono uppercase tracking-widest text-white/55 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-accent" />
                Or Try Sample Datasets
              </span>
              <span className="text-xs text-white/40">Click any image to test immediately</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {SAMPLE_IMAGES.map((sample: SampleImage) => (
                <div
                  key={sample.id}
                  onClick={() => onImageSelected(sample.url, sample.name)}
                  className={`group rounded-2xl p-3 border transition-all cursor-pointer flex items-center space-x-3 bg-white/[0.02] hover:bg-white/[0.06] ${
                    currentImage === sample.url ? 'border-accent bg-accent/10' : 'border-white/10 hover:border-white/30'
                  }`}
                >
                  <img
                    src={sample.url}
                    alt={sample.name}
                    className="w-16 h-16 rounded-xl object-cover border border-white/10"
                  />
                  <div className="overflow-hidden">
                    <p className="text-xs font-semibold text-white truncate group-hover:text-accent transition-colors">
                      {sample.name}
                    </p>
                    <span className="text-[10px] font-mono text-white/50 capitalize">
                      {sample.suggestedType} dataset
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
