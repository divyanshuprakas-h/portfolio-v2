export default function ProjectArtVoiceAi() {
  return (
    <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-full w-full" aria-hidden="true">
      <rect width="400" height="240" fill="#0D0D0D" />

      {/* Reactive Voice Orb */}
      <circle cx="130" cy="120" r="64" stroke="#FFFFFF" strokeOpacity="0.18" strokeWidth="1.5" />
      <circle cx="130" cy="120" r="48" stroke="#FFFFFF" strokeOpacity="0.4" strokeWidth="1.5" strokeDasharray="6 4" />
      <circle cx="130" cy="120" r="32" fill="#FFFFFF" />
      <path d="M112 120 Q121 106 130 120 T148 120" stroke="#0D0D0D" strokeWidth="2.4" strokeLinecap="round" />

      {/* Clause Risk Card */}
      <rect x="224" y="44" width="146" height="152" rx="12" fill="#181818" stroke="#FFFFFF" strokeOpacity="0.55" />
      <rect x="240" y="62" width="54" height="10" rx="5" fill="#FFFFFF" />
      <line x1="240" y1="88" x2="352" y2="88" stroke="#777777" strokeWidth="2" strokeLinecap="round" />
      <line x1="240" y1="102" x2="338" y2="102" stroke="#555555" strokeWidth="2" strokeLinecap="round" />
      <rect x="240" y="122" width="112" height="24" rx="6" fill="#FFFFFF" />
      <text x="296" y="138" fill="#0D0D0D" fontSize="9.5" fontFamily="monospace" fontWeight="700" textAnchor="middle">
        CLAUSE VERIFIED
      </text>
      <rect x="240" y="156" width="112" height="22" rx="6" fill="#262626" stroke="#555555" />
    </svg>
  );
}
