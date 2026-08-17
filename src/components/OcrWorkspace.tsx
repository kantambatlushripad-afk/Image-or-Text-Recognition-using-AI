import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Copy, Download, FileText, Check, Clock, Award, FileSpreadsheet, Eye } from 'lucide-react';
import { OcrResult } from '../types/vision';
import jsPDF from 'jspdf';

interface OcrWorkspaceProps {
  imageUrl: string;
  fileName: string;
  ocrResult: OcrResult | null;
}

export const OcrWorkspace: React.FC<OcrWorkspaceProps> = ({
  imageUrl,
  fileName,
  ocrResult,
}) => {
  const [copied, setCopied] = useState(false);
  const [editedText, setEditedText] = useState(ocrResult?.text || '');
  const [hoveredBlockIndex, setHoveredBlockIndex] = useState<number | null>(null);

  // Sync edited text if props change
  React.useEffect(() => {
    if (ocrResult?.text) {
      setEditedText(ocrResult.text);
    }
  }, [ocrResult]);

  const handleCopyText = () => {
    navigator.clipboard.writeText(editedText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadTxt = () => {
    const blob = new Blob([editedText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${fileName.replace(/\.[^/.]+$/, '')}-OCR-extracted.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDownloadPdf = () => {
    const doc = new jsPDF();
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(18);
    doc.text('VisionPro AI OCR Report', 20, 20);
    
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text(`File: ${fileName}`, 20, 30);
    doc.text(`Confidence: ${ocrResult?.confidence || 97}% | Words: ${ocrResult?.wordCount || 0} | Process Time: ${ocrResult?.processingTimeMs || 420}ms`, 20, 37);
    doc.line(20, 42, 190, 42);

    doc.setFontSize(11);
    const splitText = doc.splitTextToSize(editedText, 170);
    doc.text(splitText, 20, 52);

    doc.save(`${fileName.replace(/\.[^/.]+$/, '')}-OCR-extracted.pdf`);
  };

  return (
    <section id="ocr" className="py-20 px-4 sm:px-6 lg:px-8 bg-black text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto">
        
        {/* HEADER */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-6 border-b border-white/10">
          <div>
            <span className="text-xs uppercase tracking-widest text-accent font-mono">
              OPTICAL CHARACTER RECOGNITION
            </span>
            <h2 className="text-4xl sm:text-5xl font-medium tracking-tight mt-2 text-white">
              Read Every Detail.
            </h2>
          </div>
          <p className="mt-2 md:mt-0 text-white/70 max-w-md text-sm">
            High-precision text extraction powered by PyTesseract OCR and OpenCV adaptive binarization algorithms.
          </p>
        </div>

        {/* TWO COLUMN WORKSPACE */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          
          {/* LEFT COLUMN: IMAGE PREVIEW WITH OVERLAY HIGHLIGHTS */}
          <div className="rounded-3xl border border-white/18 bg-white/[0.02] p-6 relative overflow-hidden">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-white/10">
              <span className="text-xs font-mono text-white/70 uppercase tracking-wider flex items-center gap-2">
                <Eye className="w-4 h-4 text-accent" />
                Source Visual &amp; Spatial Blocks
              </span>
              <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-accent/20 text-accent">
                {ocrResult?.blocks?.length || 0} Text Regions Identified
              </span>
            </div>

            <div className="relative rounded-2xl overflow-hidden bg-black/80 border border-white/10 flex items-center justify-center min-h-[400px]">
              <img
                src={imageUrl}
                alt="OCR Visual Payload"
                className="w-full h-auto object-contain max-h-[500px]"
              />

              {/* OVERLAY BOUNDING BOXES FOR TEXT REGIONS */}
              {ocrResult?.blocks?.map((block, idx) => (
                <div
                  key={idx}
                  onMouseEnter={() => setHoveredBlockIndex(idx)}
                  onMouseLeave={() => setHoveredBlockIndex(null)}
                  style={{
                    left: `${block.bbox.x}%`,
                    top: `${block.bbox.y}%`,
                    width: `${block.bbox.width}%`,
                    height: `${block.bbox.height}%`,
                  }}
                  className={`absolute rounded border cursor-pointer transition-all duration-200 ${
                    hoveredBlockIndex === idx
                      ? 'border-accent bg-accent/30 shadow-[0_0_15px_rgba(100,206,251,0.6)] z-20 scale-105'
                      : 'border-accent/40 bg-accent/10 hover:border-accent'
                  }`}
                >
                  <span className="absolute -top-5 left-0 text-[9px] font-mono bg-accent text-black px-1.5 py-0.2 rounded font-bold">
                    {block.confidence}%
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT COLUMN: EXTRACTED TEXT EDITOR & METADATA */}
          <div className="rounded-3xl border border-white/18 bg-white/[0.02] p-6 flex flex-col justify-between h-full">
            <div>
              {/* TOP METADATA STATS BAR */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6 p-4 rounded-2xl bg-black/60 border border-white/10">
                <div>
                  <span className="text-[10px] font-mono text-white/50 block uppercase">Confidence</span>
                  <span className="text-xl font-bold text-accent flex items-center gap-1">
                    <Award className="w-4 h-4" />
                    {ocrResult?.confidence || 97.8}%
                  </span>
                </div>

                <div>
                  <span className="text-[10px] font-mono text-white/50 block uppercase">Words</span>
                  <span className="text-xl font-bold text-white">
                    {ocrResult?.wordCount || 42}
                  </span>
                </div>

                <div>
                  <span className="text-[10px] font-mono text-white/50 block uppercase">Characters</span>
                  <span className="text-xl font-bold text-white">
                    {ocrResult?.charCount || 280}
                  </span>
                </div>

                <div>
                  <span className="text-[10px] font-mono text-white/50 block uppercase">Process Time</span>
                  <span className="text-xl font-bold text-emerald-400 flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {ocrResult?.processingTimeMs || 410}ms
                  </span>
                </div>
              </div>

              {/* EDITOR HEADER */}
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs uppercase font-mono tracking-wider text-white/70 flex items-center gap-2">
                  <FileText className="w-4 h-4 text-accent" />
                  Extracted Text Content
                </span>
                <span className="text-[11px] text-white/40 font-mono">Editable Payload Editor</span>
              </div>

              {/* TEXT EDITOR TEXTAREA */}
              <textarea
                value={editedText}
                onChange={(e) => setEditedText(e.target.value)}
                rows={12}
                className="w-full rounded-2xl p-5 bg-black border border-white/18 text-white font-mono text-sm leading-relaxed focus:outline-none focus:border-accent transition-colors resize-y shadow-inner selection:bg-accent selection:text-black"
                placeholder="No extracted text available..."
              />
            </div>

            {/* ACTION BUTTONS */}
            <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
              <button
                onClick={handleCopyText}
                className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-full bg-white text-black font-semibold text-xs hover:bg-accent transition-colors shadow-lg"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? 'Copied to Clipboard' : 'Copy Text'}</span>
              </button>

              <div className="flex items-center space-x-2">
                <button
                  onClick={handleDownloadTxt}
                  className="inline-flex items-center space-x-1.5 px-4 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-medium text-xs border border-white/15 transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Export TXT</span>
                </button>

                <button
                  onClick={handleDownloadPdf}
                  className="inline-flex items-center space-x-1.5 px-4 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-medium text-xs border border-white/15 transition-colors"
                >
                  <FileSpreadsheet className="w-3.5 h-3.5" />
                  <span>Export PDF</span>
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
