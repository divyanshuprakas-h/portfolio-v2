export default function AboutVennArt() {
  return (
    <svg
      viewBox="0 0 320 190"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-auto w-full max-w-[320px]"
      aria-label="Intersection of AI, Vision, and Robotics"
    >
      {/* Subtle blueprint grid */}
      <defs>
        <pattern id="aboutGrid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" stroke="#EFEFEF" strokeWidth="1" />
        </pattern>
      </defs>
      <rect x="4" y="4" width="312" height="182" rx="14" fill="url(#aboutGrid)" stroke="#E5E5E5" />

      {/* Three intersecting monochrome orbits */}
      <circle cx="128" cy="84" r="52" stroke="#0D0D0D" strokeWidth="1.5" fill="#0D0D0D" fillOpacity="0.03" />
      <circle cx="192" cy="84" r="52" stroke="#0D0D0D" strokeWidth="1.5" fill="#0D0D0D" fillOpacity="0.03" />
      <circle cx="160" cy="126" r="52" stroke="#0D0D0D" strokeWidth="1.5" fill="#0D0D0D" fillOpacity="0.03" />

      {/* Center focus node */}
      <circle cx="160" cy="98" r="10" fill="#0D0D0D" />
      <circle cx="160" cy="98" r="3" fill="#FFFFFF" />

      {/* Crisp minimal labels */}
      <text x="104" y="66" fill="#0D0D0D" fontSize="11" fontWeight="600" textAnchor="middle">
        PCBs
      </text>
      <text x="216" y="66" fill="#0D0D0D" fontSize="11" fontWeight="600" textAnchor="middle">
        SYSTEMS
      </text>
      <text x="160" y="160" fill="#0D0D0D" fontSize="11" fontWeight="600" textAnchor="middle">
        AI &amp; DRONES
      </text>
    </svg>
  );
}
