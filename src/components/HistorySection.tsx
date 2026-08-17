import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { History, ExternalLink, Download, Trash2, Search, Calendar, Clock, Award } from 'lucide-react';
import { HistoryItem } from '../types/vision';

interface HistorySectionProps {
  history: HistoryItem[];
  onOpenItem: (item: HistoryItem) => void;
  onDeleteItem: (id: string) => void;
}

export const HistorySection: React.FC<HistorySectionProps> = ({
  history,
  onOpenItem,
  onDeleteItem,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<string>('all');

  const filteredHistory = history.filter((item) => {
    const matchesSearch = item.fileName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.detailsSummary.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'all' || item.type === filterType;
    return matchesSearch && matchesType;
  });

  return (
    <section id="history" className="py-20 px-4 sm:px-6 lg:px-8 bg-black text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto">
        
        {/* HEADER & CONTROLS */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-6 border-b border-white/10">
          <div>
            <span className="text-xs uppercase tracking-widest text-white/55 font-mono">
              PERSISTENT SCAN LOG
            </span>
            <h2 className="text-4xl sm:text-5xl font-medium tracking-tight mt-2 text-white">
              Your Recognition History.
            </h2>
          </div>

          {/* SEARCH & TYPE FILTER */}
          <div className="mt-6 md:mt-0 flex flex-col sm:flex-row items-center gap-3">
            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
              <input
                type="text"
                placeholder="Search history..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-4 py-2 rounded-full bg-white/[0.05] border border-white/18 text-xs text-white placeholder-white/40 focus:outline-none focus:border-accent transition-colors"
              />
            </div>

            <div className="flex items-center space-x-1 p-1 rounded-full bg-white/[0.05] border border-white/18">
              <button
                onClick={() => setFilterType('all')}
                className={`px-3 py-1 rounded-full text-xs font-mono transition-colors ${
                  filterType === 'all' ? 'bg-white text-black font-semibold' : 'text-white/70 hover:text-white'
                }`}
              >
                All ({history.length})
              </button>
              <button
                onClick={() => setFilterType('ocr')}
                className={`px-3 py-1 rounded-full text-xs font-mono transition-colors ${
                  filterType === 'ocr' ? 'bg-accent text-black font-semibold' : 'text-white/70 hover:text-white'
                }`}
              >
                OCR
              </button>
              <button
                onClick={() => setFilterType('object-detection')}
                className={`px-3 py-1 rounded-full text-xs font-mono transition-colors ${
                  filterType === 'object-detection' ? 'bg-purpleAccent text-black font-semibold' : 'text-white/70 hover:text-white'
                }`}
              >
                Object
              </button>
            </div>
          </div>
        </div>

        {/* EDITORIAL HORIZONTAL ROWS TABLE */}
        {filteredHistory.length === 0 ? (
          <div className="py-16 text-center text-white/40 font-mono text-sm border border-white/10 rounded-3xl bg-white/[0.01]">
            No recognition history records found. Start a scan to build your history log.
          </div>
        ) : (
          <div className="space-y-3">
            <AnimatePresence>
              {filteredHistory.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3, delay: idx * 0.05 }}
                  className="group rounded-2xl border border-white/15 bg-white/[0.02] hover:bg-white/[0.05] hover:border-white/30 p-4 sm:p-5 transition-all duration-300 flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  {/* THUMBNAIL & FILENAME */}
                  <div className="flex items-center space-x-4 min-w-[280px]">
                    <img
                      src={item.imageUrl}
                      alt={item.fileName}
                      className="w-16 h-16 rounded-xl object-cover border border-white/18 group-hover:scale-105 transition-transform"
                    />
                    <div className="overflow-hidden">
                      <h4 className="text-sm font-semibold text-white truncate group-hover:text-accent transition-colors">
                        {item.fileName}
                      </h4>
                      <p className="text-xs text-white/60 truncate mt-0.5 font-mono">
                        {item.detailsSummary}
                      </p>
                    </div>
                  </div>

                  {/* TYPE & CONFIDENCE */}
                  <div className="flex items-center space-x-6 text-xs font-mono">
                    <span className={`px-2.5 py-1 rounded-full uppercase tracking-wider ${
                      item.type === 'ocr'
                        ? 'bg-accent/20 text-accent border border-accent/40'
                        : 'bg-purpleAccent/20 text-purpleAccent border border-purpleAccent/40'
                    }`}>
                      {item.type}
                    </span>

                    <div className="flex items-center space-x-1.5">
                      <Award className="w-3.5 h-3.5 text-accent" />
                      <span className="text-white font-bold">{item.confidence}%</span>
                    </div>

                    <div className="hidden sm:flex items-center space-x-1 text-white/50">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{item.processingTimeMs}ms</span>
                    </div>

                    <div className="hidden sm:flex items-center space-x-1 text-white/50">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{item.timestamp}</span>
                    </div>
                  </div>

                  {/* ACTIONS: OPEN, DOWNLOAD, DELETE */}
                  <div className="flex items-center space-x-2 border-t md:border-t-0 pt-3 md:pt-0 border-white/10">
                    <button
                      onClick={() => onOpenItem(item)}
                      className="inline-flex items-center space-x-1 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white text-white hover:text-black text-xs font-semibold transition-colors"
                      title="Inspect Full Scan Results"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Open</span>
                    </button>

                    <button
                      onClick={() => {
                        const a = document.createElement('a');
                        a.href = item.imageUrl;
                        a.download = item.fileName;
                        a.click();
                      }}
                      className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                      title="Download Visual Payload"
                    >
                      <Download className="w-3.5 h-3.5" />
                    </button>

                    <button
                      onClick={() => onDeleteItem(item.id)}
                      className="p-2 rounded-full bg-red-500/20 hover:bg-red-500/30 text-red-400 transition-colors"
                      title="Delete History Record"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}

      </div>
    </section>
  );
};
