export default function ProjectArtMicrotrace() {
  return (
    <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-full w-full" aria-hidden="true">
      <rect width="400" height="240" fill="#0D0D0D" />
      <circle cx="110" cy="118" r="56" stroke="#FFFFFF" strokeOpacity="0.12" strokeDasharray="3 3" />
      <circle cx="288" cy="126" r="64" stroke="#FFFFFF" strokeOpacity="0.12" />

      {/* Brownian & Directed Molecule Trajectories */}
      <path
        d="M78 134 L94 118 L88 96 L112 104 L124 88 L114 126 L138 138"
        stroke="#FFFFFF"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M172 174 C198 148, 224 134, 248 112 C266 94, 294 82, 336 62"
        stroke="#FFFFFF"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M242 162 L262 154 L256 138 L278 148 L292 134 L304 156"
        stroke="#AAAAAA"
        strokeWidth="1.6"
        strokeLinecap="round"
      />

      {/* Sub-pixel Gaussian fluorescent spots */}
      {[
        [138, 138, 7],
        [336, 62, 8],
        [304, 156, 5.5],
        [204, 72, 4.5],
        [68, 66, 4],
      ].map(([cx, cy, r], idx) => (
        <g key={idx}>
          <circle cx={cx} cy={cy} r={r * 2} fill="#FFFFFF" fillOpacity="0.12" />
          <circle cx={cx} cy={cy} r={r} fill="#FFFFFF" />
        </g>
      ))}
    </svg>
  );
}
