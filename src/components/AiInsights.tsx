import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Brain, CheckCircle2 } from 'lucide-react';
import { RecognitionResult } from '../types/vision';

interface AiInsightsProps {
  result: RecognitionResult | null;
}

export const AiInsights: React.FC<AiInsightsProps> = ({ result }) => {
  const insights = result?.insights || [
    "7 objects were detected with an average confidence of 94.2%.",
    "The highest-confidence detection was Person at 98.4%.",
    "Text recognition quality is above the configured threshold.",
    "No document rotation skewed text lines beyond the 2.5° tolerance limit."
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-black text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto">
        <div className="rounded-3xl border border-white/18 bg-gradient-to-b from-accent/10 via-black to-black p-8 sm:p-12 relative overflow-hidden">
          
          {/* Subtle Glow backdrop */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl pointer-events-none" />

          <div className="flex items-center space-x-3 mb-6">
            <div className="p-2.5 rounded-2xl bg-accent/20 border border-accent/40 text-accent">
              <Brain className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <span className="text-xs uppercase tracking-widest text-accent font-mono block">
                NEURAL REASONING ENGINE
              </span>
              <h2 className="text-3xl sm:text-4xl font-medium tracking-tight text-white mt-0.5">
                Intelligence Behind Every Scan.
              </h2>
            </div>
          </div>

          {/* EDITORIAL REVEALED INSIGHT LINES */}
          <div className="space-y-6 mt-8 max-w-4xl">
            {insights.map((insightText, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -15 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className="flex items-start space-x-4 p-5 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-accent/40 transition-colors"
              >
                <div className="mt-1">
                  <CheckCircle2 className="w-5 h-5 text-accent" />
                </div>
                <p className="text-white/90 text-base sm:text-lg font-normal leading-relaxed font-sans">
                  {insightText}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between text-xs text-white/50 font-mono">
            <span>VISIONPRO INFERENCE PIPELINE v4.2</span>
            <span>MODEL CONFIDENCE: 98.6%</span>
          </div>

        </div>
      </div>
    </section>
  );
};
