export default function ProjectArtPcbEsc() {
  return (
    <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-full w-full" aria-hidden="true">
      <rect width="400" height="240" fill="#0D0D0D" />
      <defs>
        <pattern id="pcbGrid" width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="8" cy="8" r="0.7" fill="#FFFFFF" fillOpacity="0.14" />
        </pattern>
      </defs>
      <rect width="400" height="240" fill="url(#pcbGrid)" />

      {/* 30x16mm ESC PCB Outline */}
      <rect x="64" y="46" width="272" height="148" rx="10" fill="#161616" stroke="#FFFFFF" strokeWidth="2" />

      {/* LiPo Battery Pads (Left) */}
      <rect x="74" y="64" width="26" height="44" rx="4" fill="#FFFFFF" />
      <rect x="74" y="132" width="26" height="44" rx="4" fill="#FFFFFF" />
      <text x="87" y="90" fill="#0D0D0D" fontSize="11" fontWeight="700" textAnchor="middle">+</text>
      <text x="87" y="158" fill="#0D0D0D" fontSize="12" fontWeight="700" textAnchor="middle">−</text>

      {/* 6x DFN-8 Power MOSFETs (2 rows of 3) */}
      {[124, 170, 216].map((x) => (
        <g key={`mos-${x}`}>
          <rect x={x} y="62" width="32" height="28" rx="3" fill="#2A2A2A" stroke="#FFFFFF" strokeWidth="1.3" />
          <rect x={x} y="150" width="32" height="28" rx="3" fill="#2A2A2A" stroke="#FFFFFF" strokeWidth="1.3" />
        </g>
      ))}

      {/* Center STM32G071 MCU + Gate Driver */}
      <rect x="132" y="102" width="36" height="36" rx="4" fill="#FFFFFF" />
      <rect x="140" y="110" width="20" height="20" rx="2" fill="#0D0D0D" />
      <rect x="190" y="106" width="28" height="28" rx="3" fill="#242424" stroke="#FFFFFF" strokeWidth="1.4" />

      {/* Copper routing traces */}
      <path d="M100 86 H124 M100 154 H124 M248 76 H298 M248 164 H298 M168 120 H190 M218 120 H298" stroke="#FFFFFF" strokeOpacity="0.65" strokeWidth="1.6" />

      {/* 3-Phase Motor Pads (Right) */}
      {[64, 108, 152].map((y, idx) => (
        <g key={y}>
          <rect x="298" y={y} width="28" height="24" rx="4" fill="#FFFFFF" />
          <text x="312" y={y + 16} fill="#0D0D0D" fontSize="10" fontWeight="700" textAnchor="middle">
            {["A", "B", "C"][idx]}
          </text>
        </g>
      ))}

      <text x="200" y="216" fill="#FFFFFF" fillOpacity="0.6" fontSize="9.5" fontFamily="monospace" textAnchor="middle">
        4-LAYER · STM32G071 · FD6288Q · 0 DRC ERRORS
      </text>
    </svg>
  );
}
