export type RecognitionType = 'ocr' | 'object-detection' | 'preprocessing' | 'general-analysis';

export interface BoundingBox {
  x: number; // percentage 0-100 or relative pixel
  y: number;
  width: number;
  height: number;
}

export interface DetectedObject {
  id: string;
  label: string;
  confidence: number; // 0 to 100
  bbox: BoundingBox;
  category?: string;
  color?: string;
}

export interface OcrTextBlock {
  text: string;
  confidence: number;
  bbox: BoundingBox;
}

export interface OcrResult {
  text: string;
  confidence: number;
  wordCount: number;
  charCount: number;
  processingTimeMs: number;
  lines: string[];
  blocks: OcrTextBlock[];
}

export interface PreprocessingOptions {
  grayscale: boolean;
  gaussianBlur: number; // 0 to 10
  adaptiveThreshold: boolean;
  brightness: number; // -100 to 100
  contrast: number; // -100 to 100
  sharpness: number; // 0 to 10
  deskew: boolean;
}

export interface RecognitionResult {
  id: string;
  imageUrl: string;
  fileName: string;
  timestamp: string;
  processingTimeMs: number;
  overallConfidence: number;
  ocr?: OcrResult;
  objects?: DetectedObject[];
  insights: string[];
  preprocessingApplied?: PreprocessingOptions;
}

export interface HistoryItem {
  id: string;
  imageUrl: string;
  fileName: string;
  type: RecognitionType;
  confidence: number;
  timestamp: string;
  processingTimeMs: number;
  detailsSummary: string;
  result: RecognitionResult;
}

export interface AnalyticsStats {
  totalScans: number;
  ocrScans: number;
  objectDetections: number;
  averageConfidence: number;
  activityHistory: { date: string; ocr: number; objects: number }[];
  confidenceDistribution: { range: string; count: number }[];
  mostDetectedObjects: { name: string; count: number; percentage: number }[];
}
