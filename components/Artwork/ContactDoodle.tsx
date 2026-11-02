export default function ContactDoodle() {
  return (
    <svg
      width="84"
      height="50"
      viewBox="0 0 84 50"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0"
      aria-hidden="true"
    >
      {/* Dotted flight trail */}
      <path d="M6 38 Q22 42 32 31" stroke="#0D0D0D" strokeWidth="1.4" strokeDasharray="3 3" strokeLinecap="round" />
      {/* Cute origami paper-plane bot */}
      <path
        d="M26 24 L72 10 L56 40 L44 31 Z"
        fill="#FFFFFF"
        stroke="#0D0D0D"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M72 10 L44 31 L44 41 L51 35" fill="#0D0D0D" />
      {/* Tiny cute scout eyes on wing */}
      <circle cx="48" cy="22" r="1.6" fill="#0D0D0D" />
      <circle cx="54" cy="20" r="1.6" fill="#0D0D0D" />
    </svg>
  );
}
