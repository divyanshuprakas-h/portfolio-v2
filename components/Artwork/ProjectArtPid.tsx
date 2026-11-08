export default function ProjectArtPid() {
  // Smooth damped oscillation path
  const points: string[] = [];
  for (let x = 28; x <= 252; x += 4) {
    const t = (x - 28) / 224;
    const y = 132 - Math.exp(-t * 4.2) * Math.sin(t * Math.PI * 6.5) * 72;
    points.push(`${x === 28 ? "M" : "L"}${x} ${y.toFixed(1)}`);
  }

  return (
    <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-full w-full" aria-hidden="true">
      <rect width="400" height="240" fill="#F5F5F5" />

      {/* Target equilibrium baseline */}
      <line x1="24" y1="132" x2="262" y2="132" stroke="#CCCCCC" strokeWidth="1.3" strokeDasharray="4 4" />
      <path d={points.join(" ")} stroke="#0D0D0D" strokeWidth="2.6" strokeLinecap="round" />

      {/* Ground floor line */}
      <line x1="268" y1="196" x2="372" y2="196" stroke="#0D0D0D" strokeOpacity="0.25" strokeWidth="1.5" />

      {/* Detailed Self-Balancing Robot Side Profile */}
      <g transform="translate(320, 174)">
        {/* Tilt arc indicator */}
        <path d="M-24 -76 A42 42 0 0 1 24 -76" stroke="#0D0D0D" strokeOpacity="0.35" strokeWidth="1.4" strokeDasharray="3 3" />
        {/* Chassis mast + decks */}
        <rect x="-18" y="-114" width="36" height="92" rx="6" fill="#FFFFFF" stroke="#0D0D0D" strokeWidth="2.2" />
        <rect x="-12" y="-102" width="24" height="16" rx="3" fill="#0D0D0D" />
        <line x1="-12" y1="-68" x2="12" y2="-68" stroke="#0D0D0D" strokeWidth="2" />
        <rect x="-10" y="-56" width="20" height="14" rx="2" fill="#EAEAEA" stroke="#0D0D0D" strokeWidth="1.4" />
        {/* Spoked Wheel */}
        <circle cx="0" cy="0" r="22" fill="#FFFFFF" stroke="#0D0D0D" strokeWidth="4" />
        <circle cx="0" cy="0" r="6" fill="#0D0D0D" />
        <line x1="-16" y1="0" x2="16" y2="0" stroke="#0D0D0D" strokeWidth="1.4" />
        <line x1="0" y1="-16" x2="0" y2="16" stroke="#0D0D0D" strokeWidth="1.4" />
      </g>
    </svg>
  );
}
