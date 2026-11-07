export default function ProjectArtSlam() {
  const dots: { x: number; y: number; r: number; o: number }[] = [];
  for (let i = 0; i < 160; i++) {
    const angle = i * 0.42;
    const rad = 28 + (i % 65) * 1.45 + Math.sin(angle * 3) * 14;
    dots.push({
      x: 205 + Math.cos(angle) * rad * 1.35,
      y: 112 + Math.sin(angle) * rad * 0.56,
      r: i % 5 === 0 ? 1.8 : 1.1,
      o: 0.25 + (i % 6) * 0.12,
    });
  }

  return (
    <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-full w-full" aria-hidden="true">
      <rect width="400" height="240" fill="#0D0D0D" />

      {/* Perspective floor grid */}
      {[-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map((i) => (
        <line
          key={`v-${i}`}
          x1={200 + i * 38}
          y1={240}
          x2={200 + i * 11}
          y2={86}
          stroke="#FFFFFF"
          strokeOpacity="0.08"
        />
      ))}
      {[104, 126, 152, 184, 220].map((y) => (
        <line key={`h-${y}`} x1="0" y1={y} x2="400" y2={y} stroke="#FFFFFF" strokeOpacity="0.08" />
      ))}

      {/* Sparse 3D point cloud */}
      {dots.map((d, idx) => (
        <circle key={idx} cx={d.x} cy={d.y} r={d.r} fill="#FFFFFF" fillOpacity={d.o} />
      ))}

      {/* Feature match rays */}
      <path d="M126 164 L164 96 M206 154 L236 88 M268 122 L292 72" stroke="#FFFFFF" strokeOpacity="0.3" strokeDasharray="3 3" />

      {/* Trajectory curve */}
      <path d="M62 194 C132 162, 228 174, 326 68" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />

      {/* Camera pose frustums */}
      {[
        [102, 178, -15],
        [182, 162, 5],
        [262, 128, -28],
        [326, 68, -40],
      ].map(([x, y, rot], idx) => (
        <g key={idx} transform={`translate(${x}, ${y}) rotate(${rot})`}>
          <polygon points="0,0 -13,-9 5,-14" fill="#0D0D0D" stroke="#FFFFFF" strokeWidth="1.5" />
          <circle cx="0" cy="0" r="2.5" fill="#FFFFFF" />
        </g>
      ))}
    </svg>
  );
}
