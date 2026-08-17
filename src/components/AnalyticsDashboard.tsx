import React from 'react';
import { motion } from 'framer-motion';
import { BarChart3, PieChart, Activity, ShieldCheck, Zap } from 'lucide-react';
import { AnalyticsStats } from '../types/vision';

interface AnalyticsDashboardProps {
  stats: AnalyticsStats;
}

export const AnalyticsDashboard: React.FC<AnalyticsDashboardProps> = ({ stats }) => {
  const maxActivity = Math.max(...stats.activityHistory.map(a => Math.max(a.ocr, a.objects)), 1);

  return (
    <section id="analytics" className="py-20 px-4 sm:px-6 lg:px-8 bg-black text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto">
        
        {/* HEADER */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-6 border-b border-white/10">
          <div>
            <span className="text-xs uppercase tracking-widest text-accent font-mono">
              REAL-TIME VISION INSIGHTS
            </span>
            <h2 className="text-4xl sm:text-5xl font-medium tracking-tight mt-2 text-white">
              Understand Your Recognition.
            </h2>
          </div>
          <p className="mt-2 md:mt-0 text-white/70 max-w-sm text-sm">
            High-level analytical metrics documenting model throughput, confidence spread, and object frequency.
          </p>
        </div>

        {/* OVERSIZED METRICS STAT CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="p-8 rounded-3xl bg-white/[0.02] border border-white/18">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-mono text-white/50 uppercase">Total Scans</span>
              <Activity className="w-5 h-5 text-accent" />
            </div>
            <span className="text-5xl font-bold tracking-tight text-white block">
              {stats.totalScans.toLocaleString()}
            </span>
            <span className="text-xs text-emerald-400 font-mono mt-2 block">+14.2% from last week</span>
          </div>

          <div className="p-8 rounded-3xl bg-white/[0.02] border border-white/18">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-mono text-white/50 uppercase">OCR Scans</span>
              <Zap className="w-5 h-5 text-blue-400" />
            </div>
            <span className="text-5xl font-bold tracking-tight text-blue-400 block">
              {stats.ocrScans.toLocaleString()}
            </span>
            <span className="text-xs text-white/40 font-mono mt-2 block">PyTesseract Engine</span>
          </div>

          <div className="p-8 rounded-3xl bg-white/[0.02] border border-white/18">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-mono text-white/50 uppercase">Object Detections</span>
              <BarChart3 className="w-5 h-5 text-purpleAccent" />
            </div>
            <span className="text-5xl font-bold tracking-tight text-purpleAccent block">
              {stats.objectDetections.toLocaleString()}
            </span>
            <span className="text-xs text-white/40 font-mono mt-2 block">MobileNet DNN Mesh</span>
          </div>

          <div className="p-8 rounded-3xl bg-white/[0.02] border border-white/18">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-mono text-white/50 uppercase">Avg Confidence</span>
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
            </div>
            <span className="text-5xl font-bold tracking-tight text-emerald-400 block">
              {stats.averageConfidence}%
            </span>
            <span className="text-xs text-white/40 font-mono mt-2 block">Optimal Detection Threshold</span>
          </div>
        </div>

        {/* MINIMAL ELEGANT CHARTS GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* CHART 1: RECOGNITION ACTIVITY TIMELINE */}
          <div className="rounded-3xl border border-white/18 bg-white/[0.02] p-8">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
              <h3 className="text-sm font-mono uppercase tracking-wider text-white">
                Recognition Activity (Weekly)
              </h3>
              <div className="flex items-center space-x-3 text-xs font-mono">
                <span className="flex items-center gap-1 text-accent">● OCR</span>
                <span className="flex items-center gap-1 text-purpleAccent">● Objects</span>
              </div>
            </div>

            <div className="h-64 flex items-end justify-between gap-3 pt-6 px-2">
              {stats.activityHistory.map((item, idx) => {
                const ocrHeight = (item.ocr / maxActivity) * 100;
                const objHeight = (item.objects / maxActivity) * 100;

                return (
                  <div key={idx} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                    <div className="w-full flex items-end justify-center gap-1 h-48">
                      <motion.div
                        initial={{ height: 0 }}
                        whileInView={{ height: `${ocrHeight}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: idx * 0.05 }}
                        className="w-1/2 bg-accent rounded-t-sm"
                        title={`OCR: ${item.ocr}`}
                      />
                      <motion.div
                        initial={{ height: 0 }}
                        whileInView={{ height: `${objHeight}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: idx * 0.05 + 0.1 }}
                        className="w-1/2 bg-purpleAccent rounded-t-sm"
                        title={`Objects: ${item.objects}`}
                      />
                    </div>
                    <span className="text-[11px] font-mono text-white/50">{item.date}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* CHART 2: MOST DETECTED OBJECT FREQUENCY */}
          <div className="rounded-3xl border border-white/18 bg-white/[0.02] p-8">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
              <h3 className="text-sm font-mono uppercase tracking-wider text-white">
                Most Detected Objects Frequency
              </h3>
              <span className="text-xs font-mono text-white/40">MobileNet-SSD Benchmark</span>
            </div>

            <div className="space-y-4">
              {stats.mostDetectedObjects.map((obj, idx) => (
                <div key={idx} className="space-y-1.5">
                  <div className="flex justify-between items-center text-xs font-mono">
                    <span className="text-white font-semibold">{obj.name}</span>
                    <span className="text-white/60">{obj.count} scans ({obj.percentage}%)</span>
                  </div>
                  <div className="w-full bg-white/10 rounded-full h-2 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${obj.percentage}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: idx * 0.1 }}
                      className="h-full rounded-full bg-gradient-to-r from-accent via-purpleAccent to-blue-500"
                    />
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
