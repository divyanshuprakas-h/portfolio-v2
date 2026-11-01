export default function AchievementsDoodle() {
  return (
    <svg
      width="88"
      height="56"
      viewBox="0 0 88 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0"
      aria-hidden="true"
    >
      {/* Orbit ring behind cup */}
      <ellipse
        cx="44"
        cy="30"
        rx="34"
        ry="10"
        transform="rotate(-14 44 30)"
        stroke="#0D0D0D"
        strokeWidth="1.3"
        strokeDasharray="3 3"
      />
      {/* Cute little trophy-bot */}
      <path d="M29 18 H59 L55 34 C54 39 49 42 44 42 C39 42 34 39 33 34 Z" fill="#0D0D0D" />
      <path d="M29 20 C22 20 21 28 29 30" stroke="#0D0D0D" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M59 20 C66 20 67 28 59 30" stroke="#0D0D0D" strokeWidth="2.2" strokeLinecap="round" />
      {/* Tiny happy face inside cup */}
      <circle cx="39" cy="27" r="2" fill="#FFFFFF" />
      <circle cx="49" cy="27" r="2" fill="#FFFFFF" />
      <path d="M41.5 32 Q44 34.5 46.5 32" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
      {/* Base */}
      <path d="M44 42 V48 M34 49 H54" stroke="#0D0D0D" strokeWidth="2.4" strokeLinecap="round" />
      {/* Twinkle star */}
      <path d="M72 10 L73.5 13.5 L77 15 L73.5 16.5 L72 20 L70.5 16.5 L67 15 L70.5 13.5 Z" fill="#0D0D0D" />
    </svg>
  );
}
