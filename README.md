# VisionPro — AI Computer Vision Platform

> See. Understand. Everything.

A premium, production-quality AI Computer Vision web application with OCR, Object Detection, and Image Preprocessing capabilities.

---

## Project Structure

```
inten p4/
├── frontend/          ← React + TypeScript + Vite + Tailwind + Framer Motion
│   ├── src/
│   │   ├── components/    ← All UI components
│   │   ├── services/      ← API service + client vision engine
│   │   ├── types/         ← TypeScript interfaces
│   │   ├── assets/        ← Sample images
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   ├── vite.config.ts
│   ├── tailwind.config.js
│   └── tsconfig.json
│
└── backend/           ← Python Flask REST API
    ├── app.py             ← Main Flask server (port 5000)
    ├── requirements.txt   ← Python dependencies
    └── README.md
```

---

## Running the App

### Option A — Frontend Only (Works Immediately, No Setup Needed)
The frontend includes a built-in **Client Vision Engine** that runs entirely in the browser. No Python or Flask installation is needed.

```bash
# From project root
npm run dev
```
Open: http://localhost:3000

### Option B — Full Stack (Frontend + Python Flask Backend)

**Step 1: Start the Flask backend**
```bash
cd backend
pip install -r requirements.txt
python app.py
```
Backend runs at: http://localhost:5000

**Step 2: Start the frontend**
```bash
npm run dev
```
Open: http://localhost:3000

The frontend auto-detects the Flask backend. If Flask is running, it routes through the Python AI pipeline. If Flask is unavailable, it seamlessly falls back to the browser-based vision engine.

---

## Features

| Feature | Description |
|---|---|
| **OCR** | Extract text via PyTesseract + OpenCV adaptive thresholding |
| **Object Detection** | MobileNet-SSD bounding box detection with confidence threshold |
| **Image Preprocessing Lab** | Grayscale, Gaussian Blur, Adaptive Threshold, Brightness/Contrast, Deskew |
| **Before/After Slider** | Live comparison of raw vs processed image |
| **Recognition History** | Persistent scan log with search/filter |
| **AI Insights** | Machine-generated text summaries per scan |
| **Analytics Dashboard** | Scan activity, confidence distribution, object frequency charts |
| **Documentation** | Interactive technical docs with code references |

---

## Tech Stack

### Frontend
- React 18 + TypeScript
- Vite (dev server + bundler)
- Tailwind CSS v3
- Framer Motion
- Lucide React icons
- jsPDF (PDF export)

### Backend
- Python + Flask
- OpenCV (`cv2`)
- PyTesseract + Tesseract OCR v5
- MobileNet-SSD via OpenCV DNN
- NumPy + Pillow

---

## REST API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/ocr` | Extract text from image |
| POST | `/api/detect` | Object detection with bounding boxes |
| POST | `/api/preprocess` | Apply OpenCV preprocessing filters |
| POST | `/api/upload` | Upload and validate image |
| GET | `/api/history` | Get recognition scan history |
| DELETE | `/api/history/:id` | Delete a history record |
| GET | `/api/analytics` | Get analytics and statistics |
| GET | `/api/health` | Backend health check |
