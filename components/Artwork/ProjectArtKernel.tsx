export default function ProjectArtKernel() {
  return (
    <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-full w-full" aria-hidden="true">
      <rect width="400" height="240" fill="#0D0D0D" />
      {/* Desktop Top Bar */}
      <rect x="18" y="16" width="364" height="22" rx="6" fill="#1B1B1B" stroke="#333333" />
      <circle cx="32" cy="27" r="3" fill="#FFFFFF" />
      <rect x="44" y="24" width="62" height="6" rx="3" fill="#777777" />
      <rect x="318" y="24" width="50" height="6" rx="3" fill="#FFFFFF" fillOpacity="0.6" />

      {/* Left Window: Serial UART /dev/ttyS0 */}
      <rect x="18" y="48" width="196" height="146" rx="8" fill="#141414" stroke="#FFFFFF" strokeOpacity="0.6" />
      <line x1="18" y1="68" x2="214" y2="68" stroke="#FFFFFF" strokeOpacity="0.2" />
      <text x="30" y="61" fill="#FFFFFF" fontSize="9.5" fontFamily="monospace">/dev/ttyS0 · UART</text>
      <text x="30" y="90" fill="#BBBBBB" fontSize="9" fontFamily="monospace">[limine] x86_64 ok</text>
      <text x="30" y="108" fill="#FFFFFF" fontSize="9" fontFamily="monospace">[ring3] isolated</text>
      <text x="30" y="126" fill="#BBBBBB" fontSize="9" fontFamily="monospace">[vfs] 16550A ready</text>
      <rect x="30" y="142" width="12" height="14" fill="#FFFFFF" />

      {/* Right Window: Telemetry Oscilloscope */}
      <rect x="224" y="48" width="158" height="146" rx="8" fill="#141414" stroke="#3A3A3A" />
      <text x="236" y="61" fill="#AAAAAA" fontSize="9" fontFamily="monospace">TELEMETRY</text>
      <path d="M236 122 L258 104 L278 134 L302 92 L324 140 L346 110 L368 118" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="236" y="160" width="58" height="18" rx="4" fill="#FFFFFF" />
      <rect x="302" y="160" width="66" height="18" rx="4" fill="#262626" stroke="#555555" />

      {/* Bottom Dock */}
      <rect x="128" y="204" width="144" height="22" rx="11" fill="#1D1D1D" stroke="#444444" />
      {[152, 176, 200, 224, 248].map((cx) => (
        <circle key={cx} cx={cx} cy="215" r="5" fill="#FFFFFF" fillOpacity="0.85" />
      ))}
    </svg>
  );
}
