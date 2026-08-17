import React, { useState, useEffect, useCallback } from 'react';
import confetti from 'canvas-confetti';

// Component Imports
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { RecognitionSelector } from './components/RecognitionSelector';
import { ImageUploadZone } from './components/ImageUploadZone';
import { ScanningOverlay } from './components/ScanningOverlay';
import { OcrWorkspace } from './components/OcrWorkspace';
import { ObjectDetectionWorkspace } from './components/ObjectDetectionWorkspace';
import { PreprocessingLab } from './components/PreprocessingLab';
import { ConfidenceResults } from './components/ConfidenceResults';
import { HistorySection } from './components/HistorySection';
import { AnalyticsDashboard } from './components/AnalyticsDashboard';
import { AiInsights } from './components/AiInsights';
import { HowItWorks } from './components/HowItWorks';
import { TechStackSection } from './components/TechStackSection';
import { ApplicationsSection } from './components/ApplicationsSection';
import { DocumentationSection } from './components/DocumentationSection';
import { Footer } from './components/Footer';

// Types & Services
import { RecognitionType, RecognitionResult, HistoryItem, AnalyticsStats } from './types/vision';
import {
  processVisionApi,
  fetchHistoryApi,
  deleteHistoryItemApi,
  fetchAnalyticsApi,
  saveToLocalStorageHistory,
} from './services/apiService';
import { SAMPLE_IMAGES } from './assets/sample-images';

export function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [isDark, setIsDark] = useState<boolean>(true);

  // Vision Analysis State
  const [currentImage, setCurrentImage] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [selectedType, setSelectedType] = useState<RecognitionType>('ocr');
  const [isScanning, setIsScanning] = useState<boolean>(false);
  const [pendingResult, setPendingResult] = useState<RecognitionResult | null>(null);
  const [result, setResult] = useState<RecognitionResult | null>(null);

  // History & Analytics State
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [analytics, setAnalytics] = useState<AnalyticsStats | null>(null);

  // Handle Theme Toggling
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.classList.add('light');
    }
  }, [isDark]);

  // Load history & analytics on mount (no auto-scan)
  useEffect(() => {
    fetchHistoryApi().then((data) => setHistory(data));
    fetchAnalyticsApi().then((data) => setAnalytics(data));
  }, []);

  // Run analysis — but DON'T trigger scanning overlay until user explicitly requests it
  const runAnalysis = useCallback(async (imgUrl: string, imgName: string, type: RecognitionType) => {
    setIsScanning(true);
    setPendingResult(null);
    try {
      const res = await processVisionApi(imgUrl, imgName, type);
      setPendingResult(res);
    } catch (err) {
      console.error('Vision analysis failed:', err);
      setIsScanning(false);
    }
  }, []);

  // Called by ScanningOverlay when its animation finishes
  const handleScanComplete = useCallback(() => {
    setIsScanning(false);

    if (pendingResult) {
      setResult(pendingResult);
      // Save to history
      const updatedHistory = saveToLocalStorageHistory(pendingResult, selectedType);
      setHistory(updatedHistory);

      // Celebration confetti
      try {
        confetti({
          particleCount: 60,
          spread: 70,
          origin: { y: 0.8 },
          colors: ['#64CEFB', '#8B5CF6', '#FFFFFF'],
        });
      } catch { /* ignore */ }

      // Smooth scroll to the relevant results section
      const targetId = selectedType === 'ocr' ? 'ocr' : selectedType === 'object-detection' ? 'detect' : 'lab';
      setTimeout(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
      }, 300);
    }
  }, [pendingResult, selectedType]);

  const handleSelectOption = (type: RecognitionType) => {
    setSelectedType(type);
    if (currentImage && fileName) {
      runAnalysis(currentImage, fileName, type);
    } else {
      // No image yet — scroll to upload
      document.getElementById('upload')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleImageSelected = (url: string, name: string) => {
    setCurrentImage(url);
    setFileName(name);
    runAnalysis(url, name, selectedType);
  };

  const handleRemoveImage = () => {
    setCurrentImage(null);
    setFileName(null);
    setResult(null);
    setPendingResult(null);
  };

  const handleDeleteHistory = async (id: string) => {
    await deleteHistoryItemApi(id);
    setHistory((prev) => prev.filter((item) => item.id !== id));
  };

  const handleOpenHistoryItem = (item: HistoryItem) => {
    setCurrentImage(item.imageUrl);
    setFileName(item.fileName);
    setSelectedType(item.type);
    setResult(item.result);
    const targetId = item.type === 'ocr' ? 'ocr' : item.type === 'object-detection' ? 'detect' : 'lab';
    document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleStartRecognitionClick = () => {
    document.getElementById('recognition')?.scrollIntoView({ behavior: 'smooth' });
  };

  // Use preloaded sample image for demo
  const handleTrySample = (sampleIdx: number = 0) => {
    const sample = SAMPLE_IMAGES[sampleIdx];
    handleImageSelected(sample.url, sample.name);
  };

  const defaultAnalytics: AnalyticsStats = {
    totalScans: 1420,
    ocrScans: 840,
    objectDetections: 580,
    averageConfidence: 96.2,
    activityHistory: [
      { date: 'Mon', ocr: 42, objects: 28 },
      { date: 'Tue', ocr: 55, objects: 34 },
      { date: 'Wed', ocr: 68, objects: 45 },
      { date: 'Thu', ocr: 82, objects: 60 },
      { date: 'Fri', ocr: 95, objects: 72 },
      { date: 'Sat', ocr: 60, objects: 40 },
      { date: 'Sun', ocr: 45, objects: 30 },
    ],
    confidenceDistribution: [
      { range: '95-100%', count: 850 },
      { range: '90-94%', count: 420 },
      { range: '85-89%', count: 110 },
      { range: '<85%', count: 40 },
    ],
    mostDetectedObjects: [
      { name: 'Person', count: 340, percentage: 35.5 },
      { name: 'Car', count: 220, percentage: 23.0 },
      { name: 'Laptop', count: 180, percentage: 18.8 },
      { name: 'Document Text', count: 140, percentage: 14.6 },
      { name: 'Bottle', count: 76, percentage: 7.9 },
    ],
  };

  return (
    <div className="min-h-screen bg-black text-white font-sans overflow-x-hidden">

      {/* SCANNING OVERLAY — only shown when isScanning=true */}
      <ScanningOverlay
        isScanning={isScanning}
        onScanComplete={handleScanComplete}
        targetType={selectedType}
      />

      {/* FIXED TRANSPARENT NAVBAR */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onStartRecognition={handleStartRecognitionClick}
        isDark={isDark}
        setIsDark={setIsDark}
      />

      {/* ─── HERO ─── */}
      <HeroSection
        onStartRecognition={handleStartRecognitionClick}
        onExploreClick={handleStartRecognitionClick}
      />

      {/* ─── RECOGNITION MODE SELECTOR ─── */}
      <RecognitionSelector onSelectOption={handleSelectOption} />

      {/* ─── IMAGE UPLOAD WORKSPACE ─── */}
      <ImageUploadZone
        currentImage={currentImage}
        fileName={fileName}
        onImageSelected={handleImageSelected}
        onRemoveImage={handleRemoveImage}
      />

      {/* ─── OCR WORKSPACE (shown after image + OCR result) ─── */}
      {currentImage && (
        <OcrWorkspace
          imageUrl={currentImage}
          fileName={fileName || 'source-image.png'}
          ocrResult={result?.ocr || null}
        />
      )}

      {/* ─── OBJECT DETECTION WORKSPACE ─── */}
      {currentImage && (
        <ObjectDetectionWorkspace
          imageUrl={currentImage}
          detectedObjects={result?.objects || []}
        />
      )}

      {/* ─── PREPROCESSING LAB ─── */}
      {currentImage && (
        <PreprocessingLab imageUrl={currentImage} />
      )}

      {/* ─── CONFIDENCE RESULTS ─── */}
      <ConfidenceResults result={result} />

      {/* ─── AI INSIGHTS ─── */}
      <AiInsights result={result} />

      {/* ─── RECOGNITION HISTORY ─── */}
      <HistorySection
        history={history}
        onOpenItem={handleOpenHistoryItem}
        onDeleteItem={handleDeleteHistory}
      />

      {/* ─── ANALYTICS DASHBOARD ─── */}
      <AnalyticsDashboard stats={analytics || defaultAnalytics} />

      {/* ─── HOW IT WORKS ─── */}
      <HowItWorks />

      {/* ─── APPLICATIONS ─── */}
      <ApplicationsSection />

      {/* ─── TECH STACK ─── */}
      <TechStackSection />

      {/* ─── DOCUMENTATION ─── */}
      <DocumentationSection />

      {/* ─── FOOTER ─── */}
      <Footer />

    </div>
  );
}
