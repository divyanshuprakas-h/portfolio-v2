export default function ProjectArtDrone() {
  return (
    <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-full w-full" aria-hidden="true">
      <rect width="400" height="240" fill="#0D0D0D" />
      <defs>
        <pattern id="droneGrid" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M 24 0 L 0 0 0 24" stroke="#FFFFFF" strokeOpacity="0.06" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="400" height="240" fill="url(#droneGrid)" />

      {/* HUD Horizon & Pitch Ticks */}
      <line x1="28" y1="120" x2="72" y2="120" stroke="#FFFFFF" strokeOpacity="0.25" strokeWidth="1.2" />
      <line x1="328" y1="120" x2="372" y2="120" stroke="#FFFFFF" strokeOpacity="0.25" strokeWidth="1.2" />
      <circle cx="200" cy="120" r="88" stroke="#FFFFFF" strokeOpacity="0.12" strokeDasharray="4 5" />

      {/* Optical scan cone */}
      <path d="M200 132 L135 224 L265 224 Z" fill="#FFFFFF" fillOpacity="0.05" />
      <line x1="200" y1="132" x2="135" y2="224" stroke="#FFFFFF" strokeOpacity="0.22" strokeDasharray="3 3" />
      <line x1="200" y1="132" x2="265" y2="224" stroke="#FFFFFF" strokeOpacity="0.22" strokeDasharray="3 3" />

      {/* Quadrotor X-Arms */}
      <path d="M116 74 L284 166 M284 74 L116 166" stroke="#E5E5E5" strokeWidth="5" strokeLinecap="round" />

      {/* 4 Rotors with motion arcs */}
      {[
        [116, 74],
        [284, 74],
        [116, 166],
        [284, 166],
      ].map(([cx, cy], idx) => (
        <g key={idx}>
          <circle cx={cx} cy={cy} r="36" stroke="#FFFFFF" strokeOpacity="0.28" strokeWidth="1.3" />
          <path d={`M ${cx - 28} ${cy - 18} A 34 34 0 0 1 ${cx + 22} ${cy - 26}`} stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
          <line x1={cx - 26} y1={cy - 6} x2={cx + 26} y2={cy + 6} stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx={cx} cy={cy} r="6" fill="#FFFFFF" />
        </g>
      ))}

      {/* Center flight controller stack */}
      <rect x="172" y="101" width="56" height="38" rx="9" fill="#FFFFFF" />
      <rect x="182" y="109" width="36" height="22" rx="4" fill="#0D0D0D" />
      <circle cx="200" cy="120" r="4" fill="#FFFFFF" />

      {/* Corner HUD brackets */}
      <path d="M20 34 V20 H34 M366 20 H380 V34 M20 206 V220 H34 M366 220 H380 V206" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="1.5" />
    </svg>
  );
}
