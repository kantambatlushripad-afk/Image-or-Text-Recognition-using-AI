import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Code2, Layers, Cpu, CheckCircle, ChevronRight } from 'lucide-react';

export const DocumentationSection: React.FC = () => {
  const [selectedTopic, setSelectedTopic] = useState<string>('cv');

  const topics = [
    {
      id: 'cv',
      title: 'Computer Vision Core',
      summary: 'High-speed image matrix transformation & spatial feature representation.',
      content: `VisionPro relies on mathematical image representations where visual data is converted into multi-dimensional NumPy tensor matrices. Key transformations include matrix convolution, spatial frequency analysis, and color space mapping (BGR to Grayscale, HSV, LAB).`,
      code: `import cv2\nimport numpy as np\n\n# Load & Convert image to Grayscale matrix\nimg = cv2.imread('input.jpg')\ngray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)\n\n# Apply 5x5 Gaussian Kernel Blur\nblurred = cv2.GaussianBlur(gray, (5, 5), 0)`
    },
    {
      id: 'ocr',
      title: 'OCR & PyTesseract Pipeline',
      summary: 'Adaptive binarization and Neural LSTM text recognition.',
      content: `The OCR subsystem utilizes PyTesseract (Tesseract OCR v5). Visual regions are preprocessed with Adaptive Thresholding to separate foreground text from noisy background imagery before running LSTM character sequence estimation.`,
      code: `import pytesseract\nfrom PIL import Image\n\n# PyTesseract Configuration: Page Segmentation Mode 6 (Uniform Block)\ncustom_config = r'--oem 3 --psm 6'\ntext = pytesseract.image_to_string(gray_image, config=custom_config)\n\n# Detailed Bounding Box & Confidence Dict\ndata = pytesseract.image_to_data(gray_image, output_type=pytesseract.Output.DICT)`
    },
    {
      id: 'mobilenet',
      title: 'MobileNet-SSD Object Detection',
      summary: 'Single Shot MultiBox Detector for real-time bounding box detection.',
      content: `MobileNet-SSD uses depthwise separable convolutions to achieve high frame-rate object detection on lightweight compute resources. It predicts spatial coordinates (ymin, xmin, ymax, xmax) and category confidence probabilities.`,
      code: `import cv2\n\n# Load MobileNet-SSD Caffe Model weights & proto\nnet = cv2.dnn.readNetFromCaffe('deploy.prototxt', 'mobilenet_iter_73000.caffemodel')\n\n# Prepare input image blob (300x300 normalization)\nblob = cv2.dnn.blobFromImage(cv2.resize(image, (300, 300)), 0.007843, (300, 300), 127.5)\nnet.setInput(blob)\ndetections = net.forward()`
    },
    {
      id: 'preprocessing',
      title: 'Image Preprocessing & Thresholding',
      summary: 'Noise reduction, deskewing, and contrast normalization.',
      content: `Preprocessing improves signal-to-noise ratio prior to AI inference. Adaptive Thresholding dynamically calculates pixel thresholds for local image regions to handle uneven illumination and shadow gradients.`,
      code: `# Adaptive Thresholding using Gaussian C windowing\nthresh = cv2.adaptiveThreshold(\n    gray, 255, cv2.ADAPTIVE_THRESH_GAUSSIAN_C,\n    cv2.THRESH_BINARY, 11, 2\n)`
    },
  ];

  const active = topics.find(t => t.id === selectedTopic) || topics[0];

  return (
    <section id="docs" className="py-24 px-4 sm:px-6 lg:px-8 bg-black text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto">
        
        {/* HEADER */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-6 border-b border-white/10">
          <div>
            <span className="text-xs uppercase tracking-widest text-accent font-mono">
              TECHNICAL DOCUMENTATION
            </span>
            <h2 className="text-4xl sm:text-5xl font-medium tracking-tight mt-2 text-white">
              Under The Hood.
            </h2>
          </div>
          <p className="mt-2 md:mt-0 text-white/70 max-w-sm text-sm">
            Detailed developer guide detailing Computer Vision pipelines, MobileNet-SSD architecture, and OpenCV parameters.
          </p>
        </div>

        {/* INTERACTIVE DOCS LAYOUT */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* TOPIC SELECTOR MENU */}
          <div className="space-y-3">
            {topics.map((t) => (
              <div
                key={t.id}
                onClick={() => setSelectedTopic(t.id)}
                className={`p-5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                  selectedTopic === t.id
                    ? 'bg-white/10 border-accent text-white shadow-lg'
                    : 'bg-white/[0.02] border-white/10 text-white/70 hover:border-white/30'
                }`}
              >
                <div>
                  <h4 className="text-base font-semibold tracking-tight">{t.title}</h4>
                  <p className="text-xs text-white/50 line-clamp-1 font-sans mt-0.5">{t.summary}</p>
                </div>
                <ChevronRight className={`w-4 h-4 transition-transform ${selectedTopic === t.id ? 'text-accent translate-x-1' : 'text-white/30'}`} />
              </div>
            ))}
          </div>

          {/* DOCUMENTATION DISPLAY BODY */}
          <div className="lg:col-span-2 rounded-3xl border border-white/18 bg-white/[0.02] p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center space-x-3 mb-6 pb-4 border-b border-white/10">
                <BookOpen className="w-5 h-5 text-accent" />
                <h3 className="text-2xl font-medium text-white tracking-tight">
                  {active.title}
                </h3>
              </div>

              <p className="text-white/80 text-sm sm:text-base leading-relaxed mb-6 font-normal">
                {active.content}
              </p>

              {/* CODE EXAMPLE SNIPPET */}
              <div className="rounded-2xl bg-black border border-white/18 p-5 font-mono text-xs text-accent overflow-x-auto shadow-inner">
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/10 text-white/40">
                  <span className="flex items-center gap-1.5">
                    <Code2 className="w-3.5 h-3.5 text-accent" />
                    Python Implementation Reference
                  </span>
                  <span>OpenCV 4.10 / PyTesseract</span>
                </div>
                <pre className="text-accent/90 leading-relaxed">{active.code}</pre>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono text-white/40">
              <span>REST API Spec: POST /api/{active.id}</span>
              <span className="text-emerald-400">Production Verified ✓</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
