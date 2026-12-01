"use client";

export type BuddyMood = "idle" | "hover" | "thinking";

interface BuddyMascotProps {
  mood: BuddyMood;
  size?: number;
}

export default function BuddyMascot({ mood, size = 86 }: BuddyMascotProps) {
  const isHover = mood === "hover";
  const isThinking = mood === "thinking";

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 128 136"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`select-none transition-transform duration-200 ${
        isHover ? "-translate-y-1" : "buddy-idle-float"
      }`}
      aria-hidden="true"
    >
      {/* Floating ground shadow bar */}
      <rect x="48" y="128" width="32" height="4" rx="2" fill="#0D0D0D" opacity="0.22" />

      <g className={isHover ? "origin-[64px_80px] -rotate-3 transition-transform duration-200" : "transition-transform duration-200"}>
        {/* Tiny legs / feet */}
        <rect x="48" y="109" width="11" height="13" rx="5.5" fill="#141414" stroke="#0D0D0D" strokeWidth="2.2" />
        <rect x="69" y="109" width="11" height="13" rx="5.5" fill="#141414" stroke="#0D0D0D" strokeWidth="2.2" />

        {/* Arms */}
        {isHover ? (
          <>
            <path
              d="M40 94 C31 92 27 84 31 78 C34 74 40 78 42 85"
              fill="#1E1E1E"
              stroke="#0D0D0D"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <g className="buddy-wave-arm origin-[87px_88px]">
              <path
                d="M88 92 C99 84 108 72 103 63 C100 58 93 61 91 69 C89 76 88 83 87 88"
                fill="#1E1E1E"
                stroke="#0D0D0D"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <path d="M110 56 Q115 62 112 69" fill="none" stroke="#0D0D0D" strokeWidth="2" strokeLinecap="round" />
              <path d="M115 58 Q119 63 117 68" fill="none" stroke="#0D0D0D" strokeWidth="1.6" strokeLinecap="round" opacity="0.55" />
            </g>
          </>
        ) : isThinking ? (
          <>
            <rect x="33" y="88" width="9" height="19" rx="4.5" transform="rotate(10 37 94)" fill="#1E1E1E" stroke="#0D0D0D" strokeWidth="2.2" />
            <path d="M86 92 C95 88 99 78 93 74 C88 71 84 78 84 86" fill="#1E1E1E" stroke="#0D0D0D" strokeWidth="2.2" />
          </>
        ) : (
          <>
            <rect x="32" y="88" width="9" height="20" rx="4.5" transform="rotate(12 36 96)" fill="#1E1E1E" stroke="#0D0D0D" strokeWidth="2.2" />
            <rect x="87" y="88" width="9" height="20" rx="4.5" transform="rotate(-12 92 96)" fill="#1E1E1E" stroke="#0D0D0D" strokeWidth="2.2" />
          </>
        )}

        {/* Torso */}
        <rect x="41" y="82" width="46" height="33" rx="14" fill="#1E1E1E" stroke="#0D0D0D" strokeWidth="2.4" />
        {/* Chest >_ badge */}
        <path d="M56 95 L61 98.5 L56 102" fill="none" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="64" y1="102.5" x2="71" y2="102.5" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" />

        {/* Fluffy cloud-puff head */}
        <path
          d="M 34 68 C 22 68 18 53 26 44 C 22 33 32 22 44 26 C 49 14 66 12 75 21 C 85 15 100 22 99 35 C 110 40 110 56 99 63 C 101 73 91 81 80 79 L 48 79 C 39 81 32 75 34 68 Z"
          fill="#141414"
          stroke="#0D0D0D"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path d="M40 29 C46 21 57 18 65 21" fill="none" stroke="#2A2A2A" strokeWidth="3.5" strokeLinecap="round" opacity="0.7" />

        {/* Terminal visor screen */}
        <rect x="37" y="37" width="54" height="39" rx="12" fill="#0D0D0D" stroke="#FFFFFF" strokeWidth="2" />

        {/* Face expression */}
        {isHover ? (
          <>
            <path d="M46 56 Q51 49 56 56" fill="none" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" />
            <path d="M72 56 Q77 49 82 56" fill="none" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" />
            <path d="M58 63 Q64 68 70 63" fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
          </>
        ) : isThinking ? (
          <>
            <circle cx="51" cy="56" r="3" fill="#FFFFFF" className="animate-pulse" />
            <circle cx="64" cy="56" r="3" fill="#FFFFFF" className="animate-pulse" />
            <circle cx="77" cy="56" r="3" fill="#FFFFFF" className="animate-pulse" />
          </>
        ) : (
          <>
            <path d="M47 50 L57 56 L47 62" fill="none" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
            <line x1="63" y1="63" x2="77" y2="63" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" className="buddy-cursor-blink" />
          </>
        )}
      </g>
    </svg>
  );
}
