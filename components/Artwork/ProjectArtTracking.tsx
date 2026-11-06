export default function ProjectArtTracking() {
  return (
    <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-full w-full" aria-hidden="true">
      <rect width="400" height="240" fill="#FAFAFA" />
      <defs>
        <pattern id="trackGrid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" stroke="#EAEAEA" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="400" height="240" fill="url(#trackGrid)" />

      {/* Motion path arc */}
      <path d="M64 176 Q142 96 196 116" stroke="#0D0D0D" strokeOpacity="0.3" strokeWidth="1.6" strokeDasharray="4 4" />

      {/* Primary target bounding box */}
      <rect x="122" y="58" width="112" height="122" stroke="#0D0D0D" strokeWidth="2.2" fill="#FFFFFF" fillOpacity="0.55" />
      <rect x="122" y="40" width="76" height="18" fill="#0D0D0D" />
      <text x="129" y="53" fill="#FFFFFF" fontSize="10" fontFamily="monospace" fontWeight="600">
        LOCK · 0.96
      </text>

      {/* Center lock reticle */}
      <circle cx="178" cy="119" r="20" stroke="#0D0D0D" strokeWidth="1.5" />
      <line x1="148" y1="119" x2="208" y2="119" stroke="#0D0D0D" strokeWidth="1.4" />
      <line x1="178" y1="89" x2="178" y2="149" stroke="#0D0D0D" strokeWidth="1.4" />
      <circle cx="178" cy="119" r="4" fill="#0D0D0D" />

      {/* Secondary dashed box */}
      <rect x="266" y="88" width="74" height="82" stroke="#777777" strokeWidth="1.4" strokeDasharray="4 4" />

      {/* Pan-tilt servo dial indicator bottom-right */}
      <g transform="translate(332, 198)">
        <circle cx="0" cy="0" r="22" fill="#FFFFFF" stroke="#0D0D0D" strokeWidth="1.6" />
        <path d="M-15 0 A15 15 0 0 1 15 0" stroke="#0D0D0D" strokeOpacity="0.35" strokeWidth="2" />
        <line x1="0" y1="0" x2="10" y2="-10" stroke="#0D0D0D" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="0" cy="0" r="3" fill="#0D0D0D" />
      </g>
    </svg>
  );
}
