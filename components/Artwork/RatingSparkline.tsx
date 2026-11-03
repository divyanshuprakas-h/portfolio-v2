interface RatingSparklineProps {
  points: number[];
}

export default function RatingSparkline({ points }: RatingSparklineProps) {
  const w = 180;
  const h = 48;
  const pad = 4;
  const min = Math.min(...points);
  const max = Math.max(...points);
  const span = Math.max(1, max - min);

  const coords = points.map((val, idx) => {
    const x = pad + (idx / Math.max(1, points.length - 1)) * (w - pad * 2);
    const y = h - pad - ((val - min) / span) * (h - pad * 2);
    return { x, y };
  });

  const path = coords
    .map((pt, idx) => `${idx === 0 ? "M" : "L"}${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`)
    .join(" ");

  const last = coords[coords.length - 1];

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-12 w-full"
      aria-hidden="true"
    >
      <line x1="0" y1={h - 4} x2={w} y2={h - 4} stroke="#EAEAEA" strokeWidth="1" />
      <path d={path} stroke="#0D0D0D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      {last && <circle cx={last.x} cy={last.y} r="3.5" fill="#0D0D0D" />}
    </svg>
  );
}
