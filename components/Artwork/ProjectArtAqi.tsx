export default function ProjectArtAqi() {
  return (
    <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-full w-full" aria-hidden="true">
      <rect width="400" height="240" fill="#F5F5F5" />
      <rect x="28" y="24" width="344" height="192" rx="14" fill="#FFFFFF" stroke="#0D0D0D" strokeWidth="1.8" />

      {/* 0.96" OLED Screen Module */}
      <rect x="48" y="46" width="144" height="92" rx="8" fill="#0D0D0D" />
      <text x="64" y="70" fill="#AAAAAA" fontSize="9.5" fontFamily="monospace">PM2.5 · MQ135</text>
      <text x="64" y="108" fill="#FFFFFF" fontSize="30" fontWeight="700">
        AQI 42
      </text>
      <text x="64" y="126" fill="#FFFFFF" fillOpacity="0.7" fontSize="9.5" fontFamily="monospace">
        26.4°C · 54% RH
      </text>

      {/* ESP32 + Sensor Modules */}
      <rect x="216" y="46" width="136" height="58" rx="8" fill="#F4F4F4" stroke="#0D0D0D" strokeWidth="1.5" />
      <text x="284" y="79" fill="#0D0D0D" fontSize="12" fontFamily="monospace" fontWeight="700" textAnchor="middle">
        ESP32 · I2C
      </text>

      {/* MQ135 + BME280 + PMS5003 chips */}
      {[
        [216, "MQ135"],
        [264, "BME280"],
        [312, "PMS"],
      ].map(([x, label]) => (
        <g key={String(label)}>
          <rect x={Number(x)} y="122" width="40" height="38" rx="6" fill="#FFFFFF" stroke="#0D0D0D" strokeWidth="1.4" />
          <text x={Number(x) + 20} y="145" fill="#0D0D0D" fontSize="8.5" fontFamily="monospace" fontWeight="600" textAnchor="middle">
            {label}
          </text>
        </g>
      ))}

      {/* PCB bus line */}
      <path d="M192 92 H216 M236 104 V122 M284 104 V122 M332 104 V122" stroke="#0D0D0D" strokeWidth="1.5" />

      {/* Air Quality Gauge Bar */}
      <rect x="48" y="158" width="144" height="10" rx="5" fill="#EAEAEA" />
      <rect x="48" y="158" width="64" height="10" rx="5" fill="#0D0D0D" />
      <text x="48" y="188" fill="#666666" fontSize="9.5" fontFamily="monospace">
        KICAD PCB · BUZZER ALERT
      </text>
    </svg>
  );
}
