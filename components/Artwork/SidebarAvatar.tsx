export default function SidebarAvatar({ size = 44 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0 transition-transform duration-200 hover:scale-105"
      aria-hidden="true"
    >
      <rect width="64" height="64" rx="14" fill="#F4F4F4" stroke="#E2E2E2" strokeWidth="1.5" />

      {/* Sprout antenna leaf */}
      <path d="M32 15 V9" stroke="#0D0D0D" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M32 10 C35 6 40 7 39 11 C38 14 33 13 32 10 Z" fill="#0D0D0D" />
      <path d="M32 11 C28 7 23 9 25 13 C26 15 31 14 32 11 Z" fill="#FFFFFF" stroke="#0D0D0D" strokeWidth="1.6" />

      {/* Side IC pins */}
      <path
        d="M11 25 H16 M11 32 H16 M11 39 H16 M48 25 H53 M48 32 H53 M48 39 H53"
        stroke="#0D0D0D"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {/* Bottom stubby pins / feet */}
      <path d="M25 49 V54 M39 49 V54" stroke="#0D0D0D" strokeWidth="2.6" strokeLinecap="round" />

      {/* Cute rounded microcontroller body */}
      <rect x="16" y="16" width="32" height="33" rx="9" fill="#0D0D0D" />
      {/* Inner face bezel */}
      <rect x="20" y="21" width="24" height="21" rx="6" fill="#FFFFFF" />

      {/* Glossy round eyes */}
      <circle cx="27" cy="30.5" r="3" fill="#0D0D0D" />
      <circle cx="37" cy="30.5" r="3" fill="#0D0D0D" />
      <circle cx="28" cy="29.3" r="1" fill="#FFFFFF" />
      <circle cx="38" cy="29.3" r="1" fill="#FFFFFF" />

      {/* Cute tiny smile */}
      <path d="M29.5 35.5 Q32 38 34.5 35.5" stroke="#0D0D0D" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}
