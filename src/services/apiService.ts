import {
  RecognitionResult,
  RecognitionType,
  PreprocessingOptions,
  HistoryItem,
  AnalyticsStats,
} from '../types/vision';
import { runClientVisionAnalysis } from './clientVisionEngine';

// Direct Flask URL — bypasses Vite proxy to avoid proxy ECONNREFUSED logs
const FLASK_URL = 'http://localhost:5000';
let flaskAvailable: boolean | null = null; // null = unchecked

/** Check once if Flask is reachable. Caches result to avoid repeated timeouts. */
async function isFlaskOnline(): Promise<boolean> {
  if (flaskAvailable !== null) return flaskAvailable;
  try {
    const controller = new AbortController();
    setTimeout(() => controller.abort(), 1200);
    const res = await fetch(`${FLASK_URL}/api/health`, { signal: controller.signal });
    flaskAvailable = res.ok;
  } catch {
    flaskAvailable = false;
  }
  return flaskAvailable;
}

export async function processVisionApi(
  imageUrl: string,
  fileName: string,
  type: RecognitionType,
  preprocessingOptions?: PreprocessingOptions
): Promise<RecognitionResult> {
  if (await isFlaskOnline()) {
    const endpoint = type === 'object-detection' ? 'detect' : type === 'preprocessing' ? 'preprocess' : type;
    try {
      const controller = new AbortController();
      setTimeout(() => controller.abort(), 3000);
      const response = await fetch(`${FLASK_URL}/api/${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          image: imageUrl.length > 100_000 ? imageUrl.substring(0, 200) : imageUrl,
          filename: fileName,
          type,
          preprocessing: preprocessingOptions,
        }),
        signal: controller.signal,
      });
      if (response.ok) {
        const data = await response.json();
        return data;
      }
    } catch {
      // Flask may have gone offline — reset cache
      flaskAvailable = null;
    }
  }

  // Always falls back to client-side browser vision engine
  return runClientVisionAnalysis(imageUrl, fileName, type, preprocessingOptions);
}

export async function fetchHistoryApi(): Promise<HistoryItem[]> {
  if (await isFlaskOnline()) {
    try {
      const controller = new AbortController();
      setTimeout(() => controller.abort(), 1500);
      const res = await fetch(`${FLASK_URL}/api/history`, { signal: controller.signal });
      if (res.ok) return await res.json();
    } catch { /* fall through */ }
  }
  return getLocalStorageHistory();
}

export async function deleteHistoryItemApi(id: string): Promise<boolean> {
  if (await isFlaskOnline()) {
    try {
      const controller = new AbortController();
      setTimeout(() => controller.abort(), 1500);
      const res = await fetch(`${FLASK_URL}/api/history/${id}`, {
        method: 'DELETE',
        signal: controller.signal,
      });
      if (res.ok) return true;
    } catch { /* fall through */ }
  }
  const history = getLocalStorageHistory();
  const updated = history.filter((item) => item.id !== id);
  localStorage.setItem('visionpro_history', JSON.stringify(updated));
  return true;
}

export async function fetchAnalyticsApi(): Promise<AnalyticsStats> {
  if (await isFlaskOnline()) {
    try {
      const controller = new AbortController();
      setTimeout(() => controller.abort(), 1500);
      const res = await fetch(`${FLASK_URL}/api/analytics`, { signal: controller.signal });
      if (res.ok) return await res.json();
    } catch { /* fall through */ }
  }
  return getMockAnalytics();
}

function getMockAnalytics(): AnalyticsStats {
  return {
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
}

export function getLocalStorageHistory(): HistoryItem[] {
  try {
    const raw = localStorage.getItem('visionpro_history');
    if (raw) return JSON.parse(raw);
  } catch { /* ignore */ }
  return [];
}

export function saveToLocalStorageHistory(result: RecognitionResult, type: RecognitionType): HistoryItem[] {
  const history = getLocalStorageHistory();
  const newItem: HistoryItem = {
    id: result.id,
    imageUrl: result.imageUrl,
    fileName: result.fileName,
    type,
    confidence: result.overallConfidence,
    timestamp: result.timestamp,
    processingTimeMs: result.processingTimeMs,
    detailsSummary:
      type === 'ocr'
        ? `${result.ocr?.wordCount || 0} words extracted (${result.ocr?.confidence || 0}% conf)`
        : `${result.objects?.length || 0} objects identified (${result.overallConfidence}% conf)`,
    result,
  };
  const updated = [newItem, ...history.filter((h) => h.id !== newItem.id)].slice(0, 50);
  try {
    localStorage.setItem('visionpro_history', JSON.stringify(updated));
  } catch { /* ignore storage limit */ }
  return updated;
}
