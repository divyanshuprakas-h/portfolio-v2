export default function ProjectArtRag() {
  return (
    <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-full w-full" aria-hidden="true">
      <rect width="400" height="240" fill="#FFFFFF" />
      <rect x="16" y="16" width="368" height="208" rx="12" fill="#FAFAFA" stroke="#E5E5E5" />

      {/* Left: Stacked source documents */}
      <g transform="translate(36, 56)">
        <rect x="8" y="-8" width="66" height="84" rx="8" fill="#F0F0F0" stroke="#D4D4D4" />
        <rect x="0" y="0" width="66" height="84" rx="8" fill="#FFFFFF" stroke="#0D0D0D" strokeWidth="1.6" />
        <line x1="12" y1="20" x2="52" y2="20" stroke="#0D0D0D" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="12" y1="34" x2="48" y2="34" stroke="#B5B5B5" strokeWidth="2" strokeLinecap="round" />
        <line x1="12" y1="46" x2="54" y2="46" stroke="#B5B5B5" strokeWidth="2" strokeLinecap="round" />
        <line x1="12" y1="58" x2="40" y2="58" stroke="#B5B5B5" strokeWidth="2" strokeLinecap="round" />
      </g>

      {/* Connector lines into vector lattice */}
      <path d="M106 96 L156 76 M106 96 L156 120 M106 96 L156 164" stroke="#0D0D0D" strokeOpacity="0.3" strokeWidth="1.4" />

      {/* Middle: Vector lattice nodes */}
      {[
        [168, 76, false],
        [168, 120, true],
        [168, 164, false],
        [214, 96, true],
        [214, 146, false],
      ].map(([cx, cy, solid], idx) => (
        <g key={idx}>
          <circle
            cx={Number(cx)}
            cy={Number(cy)}
            r="11"
            fill={solid ? "#0D0D0D" : "#FFFFFF"}
            stroke="#0D0D0D"
            strokeWidth="1.6"
          />
        </g>
      ))}
      <line x1="179" y1="76" x2="203" y2="96" stroke="#0D0D0D" strokeWidth="1.4" />
      <line x1="179" y1="120" x2="203" y2="96" stroke="#0D0D0D" strokeWidth="1.8" />
      <line x1="179" y1="120" x2="203" y2="146" stroke="#0D0D0D" strokeWidth="1.4" />

      {/* Beam to grounded answer card */}
      <line x1="225" y1="96" x2="262" y2="112" stroke="#0D0D0D" strokeWidth="2" />

      {/* Right: Grounded citation card */}
      <rect x="262" y="54" width="102" height="128" rx="10" fill="#FFFFFF" stroke="#0D0D0D" strokeWidth="1.8" />
      <rect x="274" y="68" width="44" height="10" rx="5" fill="#0D0D0D" />
      <line x1="274" y1="92" x2="350" y2="92" stroke="#555555" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="274" y1="104" x2="342" y2="104" stroke="#B5B5B5" strokeWidth="2" strokeLinecap="round" />
      <line x1="274" y1="116" x2="334" y2="116" stroke="#B5B5B5" strokeWidth="2" strokeLinecap="round" />
      <rect x="274" y="136" width="76" height="32" rx="6" fill="#F4F4F4" stroke="#D4D4D4" />
      <rect x="282" y="146" width="28" height="12" rx="6" fill="#0D0D0D" />
    </svg>
  );
}
