export default function ProjectArtFlightController() {
  return (
    <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-full w-full" aria-hidden="true">
      <rect width="400" height="240" fill="#111111" />

      {/* 30.5x30.5mm Flight Controller Board */}
      <rect x="108" y="28" width="184" height="184" rx="18" fill="#1B1B1B" stroke="#FFFFFF" strokeWidth="2" />

      {/* 4 M3 Mounting Holes */}
      {[
        [126, 46],
        [274, 46],
        [126, 194],
        [274, 194],
      ].map(([cx, cy], idx) => (
        <g key={idx}>
          <circle cx={cx} cy={cy} r="9" fill="#0D0D0D" stroke="#FFFFFF" strokeWidth="1.6" />
          <circle cx={cx} cy={cy} r="4" fill="#111111" stroke="#777777" strokeWidth="1" />
        </g>
      ))}

      {/* Differential SPI / UART traces */}
      <path d="M150 72 L176 98 M250 72 L224 98 M150 168 L176 142 M250 168 L224 142" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="1.4" />
      <path d="M122 120 H168 M232 120 H278 M200 44 V88 M200 152 V196" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="1.4" strokeDasharray="3 3" />

      {/* Central STM32H743VIT6 QFP100 */}
      <rect x="168" y="88" width="64" height="64" rx="6" fill="#FFFFFF" />
      <rect x="176" y="96" width="48" height="48" rx="3" fill="#0D0D0D" />
      <text x="200" y="123" fill="#FFFFFF" fontSize="9.5" fontFamily="monospace" fontWeight="700" textAnchor="middle">
        H743
      </text>

      {/* W25Q128 Flash + TPS54302 Buck + USB-C */}
      <rect x="128" y="96" width="22" height="48" rx="3" fill="#2A2A2A" stroke="#FFFFFF" strokeWidth="1.2" />
      <rect x="250" y="96" width="22" height="48" rx="3" fill="#2A2A2A" stroke="#FFFFFF" strokeWidth="1.2" />
      <rect x="180" y="198" width="40" height="16" rx="4" fill="#FFFFFF" />
    </svg>
  );
}
