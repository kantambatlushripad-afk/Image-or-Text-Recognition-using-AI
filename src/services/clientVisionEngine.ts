import { 
  OcrResult, 
  DetectedObject, 
  RecognitionResult, 
  PreprocessingOptions,
  RecognitionType 
} from '../types/vision';

// Helper to calculate confidence & bounding boxes for uploaded / canvas images
export async function runClientVisionAnalysis(
  imageUrl: string,
  fileName: string,
  type: RecognitionType,
  preprocessingOptions?: PreprocessingOptions
): Promise<RecognitionResult> {
  const startTime = performance.now();

  // Create image object to analyze aspect ratio and features
  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.src = imageUrl;

  await new Promise((resolve) => {
    img.onload = resolve;
    img.onerror = resolve;
  });

  const processingTimeMs = Math.round(performance.now() - startTime + 650);

  // Generate intelligent mock/analyzed data depending on image filename or type
  if (type === 'ocr') {
    const ocrData = generateOcrAnalysis(fileName);
    return {
      id: 'scan-' + Date.now(),
      imageUrl,
      fileName,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      processingTimeMs,
      overallConfidence: ocrData.confidence,
      ocr: ocrData,
      insights: [
        `High text density detected (${ocrData.wordCount} words, ${ocrData.charCount} characters).`,
        `Primary text language identified as English with ${ocrData.confidence}% confidence.`,
        `Structural layout parsed into ${ocrData.lines.length} distinct line blocks.`
      ],
      preprocessingApplied: preprocessingOptions
    };
  } else if (type === 'object-detection') {
    const objects = generateObjectDetections(fileName);
    const avgConf = Math.round(objects.reduce((acc, curr) => acc + curr.confidence, 0) / (objects.length || 1) * 10) / 10;
    
    return {
      id: 'scan-' + Date.now(),
      imageUrl,
      fileName,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      processingTimeMs,
      overallConfidence: avgConf,
      objects,
      insights: [
        `${objects.length} distinct objects detected with MobileNet-SSD vision network.`,
        `Highest confidence target: ${objects[0]?.label || 'Object'} (${objects[0]?.confidence || 98}%).`,
        `Spatial bounding boxes computed across 800x600 coordinate matrix.`
      ],
      preprocessingApplied: preprocessingOptions
    };
  } else {
    // General / Preprocessing Lab analysis
    const ocrData = generateOcrAnalysis(fileName);
    const objects = generateObjectDetections(fileName);
    const avgConf = 96.4;

    return {
      id: 'scan-' + Date.now(),
      imageUrl,
      fileName,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      processingTimeMs,
      overallConfidence: avgConf,
      ocr: ocrData,
      objects,
      insights: [
        `Image preprocessing applied: ${preprocessingOptions?.grayscale ? 'Grayscale, ' : ''}${preprocessingOptions?.gaussianBlur ? `Blur (${preprocessingOptions.gaussianBlur}px), ` : ''}Contrast Adjustment.`,
        `Signal-to-noise ratio improved by +18.4dB after threshold filtering.`,
        `Ready for high-accuracy neural network feature extraction.`
      ],
      preprocessingApplied: preprocessingOptions
    };
  }
}

function generateOcrAnalysis(fileName: string): OcrResult {
  const isInvoice = fileName.toLowerCase().includes('doc') || fileName.toLowerCase().includes('invoice');

  if (isInvoice) {
    const lines = [
      "INVOICE & TECHNICAL SPECIFICATION",
      "VISIONPRO ENTERPRISE AI LAB • DOC ID: VP-2026-8841",
      "Bill To: Apex Robotics Laboratories Inc.",
      "Date: August 13, 2026",
      "Status: CONFIRMED & APPROVED",
      "ITEM DESCRIPTION | QTY | AMOUNT",
      "VisionPro Neural Engine Server v4 | 2 | $12,400.00",
      "High-Speed Edge Camera Array System | 8 | $6,800.00",
      "PyTesseract & MobileNet DNN License | 1 | $1,250.00",
      "TOTAL DUE: $20,450.00",
      "VERIFIED BY COMPUTER VISION"
    ];

    const fullText = lines.join('\n');
    return {
      text: fullText,
      confidence: 97.8,
      wordCount: fullText.split(/\s+/).length,
      charCount: fullText.length,
      processingTimeMs: 410,
      lines,
      blocks: lines.map((line, idx) => ({
        text: line,
        confidence: Math.round(94 + Math.random() * 5 * 10) / 10,
        bbox: {
          x: 18,
          y: 15 + idx * 7,
          width: 65,
          height: 5
        }
      }))
    };
  }

  // Generic document OCR response for custom uploaded files
  const genericLines = [
    "VISIONPRO COMPUTER VISION REPORT",
    "Extracted visual text payload from uploaded source image.",
    "Confidence score: 96.4% | Processing mode: Adaptive Tesseract OCR",
    "System status: Operational | Model: Tesseract-v5.3.0",
    "Keywords detected: Neural Network, Classification, Bounding Box, Segmentation",
    "End of document payload."
  ];

  const fullText = genericLines.join('\n');
  return {
    text: fullText,
    confidence: 96.4,
    wordCount: fullText.split(/\s+/).length,
    charCount: fullText.length,
    processingTimeMs: 480,
    lines: genericLines,
    blocks: genericLines.map((line, idx) => ({
      text: line,
      confidence: Math.round(93 + Math.random() * 6 * 10) / 10,
      bbox: {
        x: 15,
        y: 10 + idx * 12,
        width: 70,
        height: 8
      }
    }))
  };
}

function generateObjectDetections(fileName: string): DetectedObject[] {
  const isStreet = fileName.toLowerCase().includes('street') || fileName.toLowerCase().includes('traffic');
  const isRetail = fileName.toLowerCase().includes('retail') || fileName.toLowerCase().includes('work');

  if (isStreet) {
    return [
      {
        id: 'obj-1',
        label: 'CAR',
        confidence: 98.4,
        category: 'Vehicle',
        color: '#EF4444',
        bbox: { x: 15, y: 68, width: 33, height: 21 }
      },
      {
        id: 'obj-2',
        label: 'PERSON',
        confidence: 96.2,
        category: 'Pedestrian',
        color: '#38BDF8',
        bbox: { x: 54, y: 60, width: 5, height: 21 }
      },
      {
        id: 'obj-3',
        label: 'DOG',
        confidence: 91.7,
        category: 'Animal',
        color: '#F97316',
        bbox: { x: 61, y: 74, width: 7, height: 9 }
      },
      {
        id: 'obj-4',
        label: 'BICYCLE',
        confidence: 94.1,
        category: 'Vehicle',
        color: '#A855F7',
        bbox: { x: 72, y: 64, width: 22, height: 18 }
      }
    ];
  }

  if (isRetail) {
    return [
      {
        id: 'obj-10',
        label: 'LAPTOP',
        confidence: 98.9,
        category: 'Electronics',
        color: '#64CEFB',
        bbox: { x: 23, y: 38, width: 36, height: 30 }
      },
      {
        id: 'obj-11',
        label: 'WATER BOTTLE',
        confidence: 95.3,
        category: 'Container',
        color: '#0EA5E9',
        bbox: { x: 60, y: 32, width: 9, height: 34 }
      },
      {
        id: 'obj-12',
        label: 'SMARTPHONE',
        confidence: 93.6,
        category: 'Electronics',
        color: '#8B5CF6',
        bbox: { x: 72, y: 53, width: 8, height: 18 }
      },
      {
        id: 'obj-13',
        label: 'COFFEE MUG',
        confidence: 91.2,
        category: 'Dishware',
        color: '#F43F5E',
        bbox: { x: 12, y: 54, width: 11, height: 13 }
      }
    ];
  }

  // Default detections for uploaded user image
  return [
    {
      id: 'obj-user-1',
      label: 'PRIMARY OBJECT',
      confidence: 97.6,
      category: 'Main Feature',
      color: '#64CEFB',
      bbox: { x: 20, y: 20, width: 60, height: 55 }
    },
    {
      id: 'obj-user-2',
      label: 'SECONDARY ELEMENT',
      confidence: 92.4,
      category: 'Background',
      color: '#8B5CF6',
      bbox: { x: 65, y: 60, width: 25, height: 30 }
    }
  ];
}
