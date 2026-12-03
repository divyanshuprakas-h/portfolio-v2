export default function HeroMakerScene() {
  return (
    <a
      href="/Divyanshu_Prakash_Resume.pdf"
      download="Divyanshu_Prakash_Resume.pdf"
      aria-label="Download Divyanshu Prakash Resume (PDF)"
      className="group relative flex h-[178px] w-full cursor-pointer items-center justify-center overflow-hidden rounded-2xl border border-[#E5E5E5] bg-[#FAFAFA] transition-colors hover:border-[#0D0D0D] sm:w-[310px]"
    >
      <span className="pointer-events-none absolute top-2.5 left-2.5 z-10 inline-flex items-center gap-1.5 rounded-full border border-[#D4D4D4] bg-white/95 px-2.5 py-1 text-[11px] font-medium tracking-[-0.01em] text-[#0D0D0D] transition-colors group-hover:border-[#0D0D0D] group-hover:bg-[#0D0D0D] group-hover:text-white">
        <svg
          width="11"
          height="11"
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M8 2.5V10.5M8 10.5L4.75 7.25M8 10.5L11.25 7.25M3 13.5H13"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span>Download Resume</span>
      </span>

      <svg
        viewBox="0 0 320 184"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <pattern id="heroWorkshopGrid" width="18" height="18" patternUnits="userSpaceOnUse">
            <circle cx="9" cy="9" r="0.7" fill="#0D0D0D" fillOpacity="0.12" />
          </pattern>
        </defs>
        <rect width="320" height="184" fill="url(#heroWorkshopGrid)" />

        {/* Decorative minimal sparkles */}
        <path
          d="M52 38 L54 43 L59 45 L54 47 L52 52 L50 47 L45 45 L50 43 Z"
          fill="#0D0D0D"
          fillOpacity="0.75"
        />
        <circle cx="274" cy="116" r="2.2" fill="#0D0D0D" fillOpacity="0.28" />
        <circle cx="32" cy="78" r="1.8" fill="#0D0D0D" fillOpacity="0.25" />

        {/* Cute winged Firefly Quadcopter hovering top-right */}
        <g className="buddy-idle-float">
          {/* Propeller spin discs */}
          <ellipse cx="204" cy="34" rx="16" ry="3.2" fill="#FFFFFF" stroke="#0D0D0D" strokeWidth="1.6" />
          <ellipse cx="268" cy="34" rx="16" ry="3.2" fill="#FFFFFF" stroke="#0D0D0D" strokeWidth="1.6" />
          <path d="M204 34 V43 H268 V34" stroke="#0D0D0D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

          {/* Round expressive drone pod */}
          <rect x="219" y="34" width="34" height="20" rx="10" fill="#0D0D0D" />
          <circle cx="230" cy="43.5" r="2.6" fill="#FFFFFF" />
          <circle cx="242" cy="43.5" r="2.6" fill="#FFFFFF" />
          {/* Tiny landing skids */}
          <path d="M225 54 L222 61 M247 54 L250 61 M218 61 H226 M246 61 H254" stroke="#0D0D0D" strokeWidth="1.6" strokeLinecap="round" />
          {/* Sonar pulse */}
          <path d="M230 68 Q236 73 242 68" stroke="#0D0D0D" strokeWidth="1.4" strokeLinecap="round" strokeOpacity="0.45" />
          <path d="M225 74 Q236 81 247 74" stroke="#0D0D0D" strokeWidth="1.2" strokeLinecap="round" strokeOpacity="0.22" />
        </g>

        {/* Tiny oscilloscope & sine curve doodle on left */}
        <g transform="translate(26, 98)">
          <rect x="0" y="0" width="54" height="38" rx="7" fill="#FFFFFF" stroke="#0D0D0D" strokeWidth="1.8" />
          <rect x="6" y="6" width="42" height="22" rx="3.5" fill="#0D0D0D" />
          <path
            d="M9 17 C13 9 17 25 22 17 C26 9 31 25 36 17 C39 12 42 15 45 17"
            stroke="#FFFFFF"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <circle cx="14" cy="33" r="1.8" fill="#0D0D0D" />
          <circle cx="22" cy="33" r="1.8" fill="#0D0D0D" />
          <rect x="33" y="31.5" width="12" height="3" rx="1.5" fill="#0D0D0D" />
        </g>

        {/* Centerpiece: Cute original Chibi Wheeled Rover-Bot with Bunny-Ear Antennas */}
        <g transform="translate(106, 56)">
          {/* Two expressive spring antennas */}
          <path d="M36 18 C32 7 25 4 23 8" stroke="#0D0D0D" strokeWidth="2" strokeLinecap="round" />
          <circle cx="22" cy="9" r="3.2" fill="#FFFFFF" stroke="#0D0D0D" strokeWidth="1.8" />
          <path d="M62 18 C66 7 73 4 75 8" stroke="#0D0D0D" strokeWidth="2" strokeLinecap="round" />
          <circle cx="76" cy="9" r="3.2" fill="#0D0D0D" />

          {/* Domed capsule head */}
          <rect x="19" y="18" width="60" height="44" rx="20" fill="#0D0D0D" />
          <rect x="25" y="24" width="48" height="31" rx="14" fill="#FFFFFF" />

          {/* Cute wide-eyed expression looking slightly up-right toward drone */}
          <circle cx="39" cy="38" r="4.8" fill="#0D0D0D" />
          <circle cx="59" cy="38" r="4.8" fill="#0D0D0D" />
          <circle cx="40.6" cy="36.2" r="1.7" fill="#FFFFFF" />
          <circle cx="60.6" cy="36.2" r="1.7" fill="#FFFFFF" />

          {/* Tiny happy cat/bot mouth */}
          <path d="M45 45.5 Q49 49 53 45.5" stroke="#0D0D0D" strokeWidth="1.8" strokeLinecap="round" />

          {/* Compact chassis + tiny arm waving hello */}
          <rect x="27" y="62" width="44" height="16" rx="6" fill="#0D0D0D" />
          <circle cx="49" cy="70" r="2.2" fill="#FFFFFF" />
          {/* Tiny articulated arm holding wrench-dot */}
          <path d="M71 67 C82 65 88 57 86 50" stroke="#0D0D0D" strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="85.5" cy="48.5" r="3.5" fill="#FFFFFF" stroke="#0D0D0D" strokeWidth="1.8" />

          {/* Two tracked wheels */}
          <circle cx="35" cy="81" r="8.5" fill="#FFFFFF" stroke="#0D0D0D" strokeWidth="2.4" />
          <circle cx="35" cy="81" r="2.6" fill="#0D0D0D" />
          <circle cx="63" cy="81" r="8.5" fill="#FFFFFF" stroke="#0D0D0D" strokeWidth="2.4" />
          <circle cx="63" cy="81" r="2.6" fill="#0D0D0D" />
        </g>

        {/* Tiny folded paper crane / signal origami on desk right */}
        <g transform="translate(232, 122)">
          <path
            d="M4 22 L18 6 L34 18 L24 22 Z"
            fill="#FFFFFF"
            stroke="#0D0D0D"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path d="M18 6 L24 22 L38 14 Z" fill="#0D0D0D" />
        </g>

        {/* Minimal bench baseline */}
        <line x1="20" y1="146" x2="300" y2="146" stroke="#0D0D0D" strokeWidth="2" strokeLinecap="round" />
        <line x1="64" y1="156" x2="256" y2="156" stroke="#DCDCDC" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    </a>
  );
}
