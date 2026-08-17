export interface SampleImage {
  id: string;
  name: string;
  category: 'document' | 'street' | 'retail' | 'tech';
  description: string;
  url: string;
  suggestedType: 'ocr' | 'object-detection' | 'preprocessing';
}

// Generate crisp SVG data URLs for realistic AI testing without external image network dependency
const createDocumentSvg = () => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600" fill="none">
    <rect width="800" height="600" fill="#0F172A"/>
    <rect x="100" y="40" width="600" height="520" rx="8" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="4"/>
    <!-- Header -->
    <text x="140" y="100" font-family="Inter, sans-serif" font-size="28" font-weight="bold" fill="#0F172A">INVOICE &amp; TECHNICAL SPECIFICATION</text>
    <text x="140" y="130" font-family="Inter, sans-serif" font-size="14" fill="#64748B">VISIONPRO ENTERPRISE AI LAB • DOC ID: VP-2026-8841</text>
    <line x1="140" y1="150" x2="660" y2="150" stroke="#CBD5E1" stroke-width="2"/>
    
    <!-- Content section -->
    <text x="140" y="190" font-family="Inter, sans-serif" font-size="16" font-weight="600" fill="#1E293B">Bill To: Apex Robotics Laboratories Inc.</text>
    <text x="140" y="215" font-family="Inter, sans-serif" font-size="14" fill="#475569">Date: August 13, 2026</text>
    <text x="140" y="240" font-family="Inter, sans-serif" font-size="14" fill="#475569">Status: CONFIRMED &amp; APPROVED</text>
    
    <!-- Table -->
    <rect x="140" y="270" width="520" height="35" fill="#E2E8F0"/>
    <text x="160" y="293" font-family="Inter, sans-serif" font-size="14" font-weight="bold" fill="#334155">ITEM DESCRIPTION</text>
    <text x="440" y="293" font-family="Inter, sans-serif" font-size="14" font-weight="bold" fill="#334155">QTY</text>
    <text x="560" y="293" font-family="Inter, sans-serif" font-size="14" font-weight="bold" fill="#334155">AMOUNT</text>
    
    <text x="160" y="335" font-family="Inter, sans-serif" font-size="14" fill="#1E293B">VisionPro Neural Engine Server v4</text>
    <text x="450" y="335" font-family="Inter, sans-serif" font-size="14" fill="#1E293B">2</text>
    <text x="560" y="335" font-family="Inter, sans-serif" font-size="14" fill="#1E293B">$12,400.00</text>
    
    <text x="160" y="375" font-family="Inter, sans-serif" font-size="14" fill="#1E293B">High-Speed Edge Camera Array System</text>
    <text x="450" y="375" font-family="Inter, sans-serif" font-size="14" fill="#1E293B">8</text>
    <text x="560" y="375" font-family="Inter, sans-serif" font-size="14" fill="#1E293B">$6,800.00</text>

    <text x="160" y="415" font-family="Inter, sans-serif" font-size="14" fill="#1E293B">PyTesseract &amp; MobileNet DNN License</text>
    <text x="450" y="415" font-family="Inter, sans-serif" font-size="14" fill="#1E293B">1</text>
    <text x="560" y="415" font-family="Inter, sans-serif" font-size="14" fill="#1E293B">$1,250.00</text>
    
    <line x1="140" y1="440" x2="660" y2="440" stroke="#CBD5E1" stroke-width="2"/>
    
    <text x="420" y="475" font-family="Inter, sans-serif" font-size="18" font-weight="bold" fill="#0F172A">TOTAL DUE: $20,450.00</text>
    
    <!-- Footer stamp -->
    <rect x="140" y="500" width="220" height="40" rx="4" fill="#DBEAFE" stroke="#3B82F6"/>
    <text x="155" y="525" font-family="Inter, sans-serif" font-size="13" font-weight="bold" fill="#1E40AF">VERIFIED BY COMPUTER VISION</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};

const createStreetSvg = () => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600" fill="none">
    <rect width="800" height="600" fill="#0B0F19"/>
    <!-- City Sky & Buildings -->
    <path d="M0 350 L80 250 L160 250 L200 180 L280 180 L350 220 L480 120 L580 280 L650 200 L800 300 L800 450 L0 450 Z" fill="#1E293B"/>
    <!-- Street Road -->
    <polygon points="0,450 800,450 800,600 0,600" fill="#0F172A"/>
    <line x1="0" y1="525" x2="800" y2="525" stroke="#F59E0B" stroke-width="6" stroke-dasharray="30 20"/>

    <!-- Car 1 (Red Sports Car) -->
    <g id="car1">
      <rect x="120" y="460" width="260" height="75" rx="15" fill="#EF4444"/>
      <path d="M160 460 L200 410 L300 410 L340 460 Z" fill="#9CA3AF"/>
      <circle cx="170" cy="535" r="22" fill="#1F2937" stroke="#9CA3AF" stroke-width="4"/>
      <circle cx="330" cy="535" r="22" fill="#1F2937" stroke="#9CA3AF" stroke-width="4"/>
      <circle cx="135" cy="485" r="8" fill="#FEF08A"/>
    </g>

    <!-- Person Walking -->
    <g id="person1">
      <circle cx="450" cy="380" r="14" fill="#38BDF8"/>
      <rect x="440" y="396" width="20" height="50" rx="6" fill="#0284C7"/>
      <line x1="443" y1="446" x2="438" y2="495" stroke="#0284C7" stroke-width="8" stroke-linecap="round"/>
      <line x1="457" y1="446" x2="465" y2="495" stroke="#0284C7" stroke-width="8" stroke-linecap="round"/>
    </g>

    <!-- Dog / Pet -->
    <g id="dog1">
      <ellipse cx="510" cy="475" rx="22" ry="14" fill="#F97316"/>
      <circle cx="530" cy="460" r="10" fill="#F97316"/>
      <line x1="495" y1="485" x2="492" y2="505" stroke="#F97316" stroke-width="5"/>
      <line x1="522" y1="485" x2="525" y2="505" stroke="#F97316" stroke-width="5"/>
    </g>

    <!-- Bicycle -->
    <g id="bicycle1">
      <circle cx="610" cy="480" r="30" fill="none" stroke="#A855F7" stroke-width="5"/>
      <circle cx="710" cy="480" r="30" fill="none" stroke="#A855F7" stroke-width="5"/>
      <polygon points="610,480 660,430 710,480 650,480" fill="none" stroke="#E9D5FF" stroke-width="5"/>
      <line x1="660" y1="430" x2="655" y2="405" stroke="#E9D5FF" stroke-width="6"/>
    </g>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};

const createRetailSvg = () => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600" fill="none">
    <rect width="800" height="600" fill="#18181B"/>
    <!-- Table surface -->
    <rect x="50" y="420" width="700" height="150" fill="#27272A" rx="10"/>

    <!-- Laptop -->
    <g id="laptop">
      <rect x="220" y="240" width="220" height="150" rx="10" fill="#3F3F46" stroke="#71717A" stroke-width="3"/>
      <rect x="235" y="255" width="190" height="120" rx="4" fill="#000000"/>
      <text x="250" y="320" font-family="Inter, sans-serif" font-size="14" fill="#64CEFB">VISIONPRO AI LAB</text>
      <path d="M190 390 L470 390 L480 410 L180 410 Z" fill="#52525B"/>
    </g>

    <!-- Water Bottle -->
    <g id="bottle">
      <rect x="490" y="220" width="55" height="170" rx="14" fill="#0EA5E9" stroke="#38BDF8" stroke-width="3"/>
      <rect x="505" y="195" width="25" height="25" rx="3" fill="#0284C7"/>
      <text x="498" y="310" font-family="sans-serif" font-size="11" fill="#FFFFFF" font-weight="bold">HYDRO</text>
    </g>

    <!-- Smartphone -->
    <g id="phone">
      <rect x="580" y="320" width="60" height="110" rx="12" fill="#111827" stroke="#A855F7" stroke-width="3"/>
      <rect x="586" y="330" width="48" height="90" rx="6" fill="#8B5CF6"/>
      <circle cx="610" cy="336" r="3" fill="#FFFFFF"/>
    </g>

    <!-- Coffee Mug -->
    <g id="cup">
      <rect x="130" y="330" width="65" height="70" rx="8" fill="#F43F5E"/>
      <path d="M130 345 C100 345 100 385 130 385" fill="none" stroke="#F43F5E" stroke-width="6"/>
    </g>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};

export const SAMPLE_IMAGES: SampleImage[] = [
  {
    id: 'sample-doc',
    name: 'Invoice & Technical Spec Document',
    category: 'document',
    description: 'High-contrast text document with tables, numbers, and headers ideal for OCR extraction.',
    url: createDocumentSvg(),
    suggestedType: 'ocr',
  },
  {
    id: 'sample-street',
    name: 'Urban Traffic & Pedestrian Scene',
    category: 'street',
    description: 'Street environment with car, pedestrian, pet, and bicycle for multi-object detection.',
    url: createStreetSvg(),
    suggestedType: 'object-detection',
  },
  {
    id: 'sample-retail',
    name: 'Workspace Products & Electronics',
    category: 'retail',
    description: 'Desk layout containing laptop, smartphone, water bottle, and coffee mug.',
    url: createRetailSvg(),
    suggestedType: 'preprocessing',
  },
];
