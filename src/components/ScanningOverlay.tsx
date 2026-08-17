import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Cpu } from 'lucide-react';

interface ScanningOverlayProps {
  isScanning: boolean;
  onScanComplete: () => void;
  targetType: string;
}

export const ScanningOverlay: React.FC<ScanningOverlayProps> = ({
  isScanning,
  onScanComplete,
  targetType,
}) => {
  const [stepIndex, setStepIndex] = useState(0);

  const steps = [
    'ANALYZING IMAGE...',
    'PREPROCESSING...',
    'RUNNING RECOGNITION...',
    'FILTERING RESULTS...',
    'ANALYSIS COMPLETE ✓',
  ];

  useEffect(() => {
    if (!isScanning) {
      setStepIndex(0);
      return;
    }

    const interval = setInterval(() => {
      setStepIndex((prev) => {
        if (prev < steps.length - 1) {
          return prev + 1;
        } else {
          clearInterval(interval);
          setTimeout(() => {
            onScanComplete();
          }, 400);
          return prev;
        }
      });
    }, 450);

    return () => clearInterval(interval);
  }, [isScanning, onScanComplete]);

  if (!isScanning) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xl flex flex-col items-center justify-center p-6 select-none"
      >
        <div className="relative max-w-md w-full rounded-3xl p-8 bg-black border border-white/18 text-center flex flex-col items-center shadow-2xl overflow-hidden">
          
          {/* Top Ambient Glow */}
          <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-64 h-64 bg-accent/20 rounded-full blur-3xl pointer-events-none" />

          {/* Animated Vision Sensor Eye / Pulse Icon */}
          <div className="relative w-20 h-20 mb-6 flex items-center justify-center">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 rounded-full border-2 border-dashed border-accent/60"
            />
            <div className="w-14 h-14 rounded-full bg-accent/10 border border-accent flex items-center justify-center text-accent">
              <Cpu className="w-7 h-7 animate-pulse" />
            </div>
          </div>

          <span className="text-[11px] font-mono uppercase tracking-widest text-accent mb-2">
            VISIONPRO NEURAL ENGINE • {targetType.toUpperCase()}
          </span>

          {/* STATUS STEP TEXT */}
          <div className="h-10 flex items-center justify-center mb-6">
            <motion.p
              key={stepIndex}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="text-lg font-mono font-medium text-white tracking-wide flex items-center gap-2"
            >
              {stepIndex === steps.length - 1 && (
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              )}
              <span>{steps[stepIndex]}</span>
            </motion.p>
          </div>

          {/* PROGRESS BAR */}
          <div className="w-full bg-white/10 rounded-full h-1.5 overflow-hidden">
            <motion.div
              className="h-full bg-accent"
              initial={{ width: '0%' }}
              animate={{ width: `${((stepIndex + 1) / steps.length) * 100}%` }}
              transition={{ duration: 0.4 }}
            />
          </div>

          <p className="text-white/40 text-xs mt-4 font-mono">
            Processing OpenCV DNN and Neural Tesseract Pipeline...
          </p>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
