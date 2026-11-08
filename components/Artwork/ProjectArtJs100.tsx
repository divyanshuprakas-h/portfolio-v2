export default function ProjectArtJs100() {
  return (
    <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-full w-full" aria-hidden="true">
      <rect width="400" height="240" fill="#111111" />

      {/* Bauhaus-style 3x2 kinetic micro-app tiles */}
      {/* Tile 1: Analog clock */}
      <rect x="24" y="24" width="108" height="88" rx="10" fill="#FFFFFF" />
      <circle cx="78" cy="68" r="24" stroke="#0D0D0D" strokeWidth="2" />
      <line x1="78" y1="68" x2="78" y2="54" stroke="#0D0D0D" strokeWidth="2" strokeLinecap="round" />
      <line x1="78" y1="68" x2="90" y2="74" stroke="#0D0D0D" strokeWidth="2" strokeLinecap="round" />

      {/* Tile 2: Waveform */}
      <rect x="146" y="24" width="108" height="88" rx="10" fill="#1D1D1D" stroke="#333333" />
      <path d="M162 68 Q174 42 186 68 T210 68 T234 68" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />

      {/* Tile 3: Toggle UI */}
      <rect x="268" y="24" width="108" height="88" rx="10" fill="#242424" stroke="#333333" />
      <rect x="294" y="54" width="56" height="28" rx="14" fill="#FFFFFF" />
      <circle cx="336" cy="68" r="10" fill="#0D0D0D" />

      {/* Tile 4: Slider / Bars */}
      <rect x="24" y="128" width="108" height="88" rx="10" fill="#1D1D1D" stroke="#333333" />
      <rect x="46" y="180" width="12" height="20" rx="3" fill="#777777" />
      <rect x="66" y="160" width="12" height="40" rx="3" fill="#FFFFFF" />
      <rect x="86" y="170" width="12" height="30" rx="3" fill="#BBBBBB" />
      <rect x="106" y="148" width="12" height="52" rx="3" fill="#FFFFFF" />

      {/* Tile 5: Concentric Radar */}
      <rect x="146" y="128" width="108" height="88" rx="10" fill="#FFFFFF" />
      <circle cx="200" cy="172" r="24" stroke="#0D0D0D" strokeWidth="1.6" />
      <circle cx="200" cy="172" r="14" stroke="#0D0D0D" strokeWidth="1.6" />
      <circle cx="200" cy="172" r="4" fill="#0D0D0D" />

      {/* Tile 6: 100 Counter Badge */}
      <rect x="268" y="128" width="108" height="88" rx="10" fill="#1D1D1D" stroke="#333333" />
      <text x="322" y="182" fill="#FFFFFF" fontSize="28" fontWeight="700" textAnchor="middle" letterSpacing="-1">
        100
      </text>
    </svg>
  );
}
