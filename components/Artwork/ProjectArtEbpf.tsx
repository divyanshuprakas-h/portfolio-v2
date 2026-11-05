export default function ProjectArtEbpf() {
  return (
    <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-full w-full" aria-hidden="true">
      <rect width="400" height="240" fill="#FAFAFA" />
      <rect x="18" y="18" width="364" height="204" rx="12" fill="#FFFFFF" stroke="#E0E0E0" />

      {/* Kernel / Userspace Split */}
      <line x1="28" y1="126" x2="372" y2="126" stroke="#0D0D0D" strokeDasharray="5 4" strokeWidth="1.4" />
      <text x="36" y="40" fill="#777777" fontSize="9.5" fontFamily="monospace">GO USERSPACE · DRA PROFILER</text>
      <text x="36" y="144" fill="#777777" fontSize="9.5" fontFamily="monospace">LINUX eBPF CO-RE · PCIe / L3</text>

      {/* Latency Spike Bars */}
      {[46, 66, 86, 106, 126, 146, 166, 186, 206, 226, 246, 266, 286, 306, 326, 346].map((x, idx) => {
        const h = [18, 24, 16, 52, 22, 18, 28, 60, 44, 20, 16, 48, 24, 18, 30, 20][idx];
        const hot = h >= 44;
        return (
          <rect
            key={x}
            x={x}
            y={114 - h}
            width="10"
            height={h}
            rx="2"
            fill={hot ? "#0D0D0D" : "#D4D4D4"}
          />
        );
      })}

      {/* Bus Contention Ring Nodes */}
      <rect x="44" y="160" width="84" height="36" rx="8" fill="#0D0D0D" />
      <text x="86" y="182" fill="#FFFFFF" fontSize="10" fontFamily="monospace" fontWeight="600" textAnchor="middle">
        Ringbuf
      </text>
      <line x1="128" y1="178" x2="158" y2="178" stroke="#0D0D0D" strokeWidth="1.8" />
      <rect x="158" y="160" width="84" height="36" rx="8" fill="#F4F4F4" stroke="#0D0D0D" strokeWidth="1.5" />
      <text x="200" y="182" fill="#0D0D0D" fontSize="10" fontFamily="monospace" fontWeight="600" textAnchor="middle">
        L3 Cache
      </text>
      <line x1="242" y1="178" x2="272" y2="178" stroke="#0D0D0D" strokeWidth="1.8" />
      <rect x="272" y="160" width="84" height="36" rx="8" fill="#F4F4F4" stroke="#0D0D0D" strokeWidth="1.5" />
      <text x="314" y="182" fill="#0D0D0D" fontSize="10" fontFamily="monospace" fontWeight="600" textAnchor="middle">
        PCIe µs
      </text>
    </svg>
  );
}
