/**
 * Faithful illustrated SVG inspired by the user's preferred bottom knife:
 * - Sculpted metallic silver angel-wing handle with engraved heart at bolster
 * - Baby-pink blade with delicate white floral lace pattern
 * - Deep crimson rose emblem near bolster
 * - Gleaming silver honed cutting edge
 */
export function AngelRoseKnife({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 360 88"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="wingHandleGrad" x1="0" y1="0" x2="0" y2="88" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F5F7FA" />
          <stop offset="32%" stopColor="#C8CFD8" />
          <stop offset="68%" stopColor="#8F98A5" />
          <stop offset="100%" stopColor="#DFE4EA" />
        </linearGradient>
        <linearGradient id="pinkBladeGrad" x1="145" y1="18" x2="346" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F7D5E4" />
          <stop offset="48%" stopColor="#F2BEDA" />
          <stop offset="100%" stopColor="#F8DCE9" />
        </linearGradient>
        <linearGradient id="steelEdgeGrad" x1="145" y1="54" x2="348" y2="66" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#AEB6C2" />
          <stop offset="45%" stopColor="#FFFFFF" />
          <stop offset="78%" stopColor="#BCC4CF" />
          <stop offset="100%" stopColor="#EEF2F6" />
        </linearGradient>
      </defs>

      {/* Soft drop shadow for realistic floating depth */}
      <g filter="drop-shadow(0 6px 10px rgba(105,62,84,0.28))">
        {/* Angel-Wing Sculpted Silver Handle (left side, pointing right like reference bottom knife) */}
        <path
          d="M142 26C122 28 96 34 72 30C46 25 22 14 10 18C2 21 8 36 22 44C32 50 44 58 64 60C82 62 96 58 112 52C124 47 135 45 144 46Z"
          fill="url(#wingHandleGrad)"
          stroke="#7E8794"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        {/* Sculpted feather scallops along bottom edge of wing */}
        <path
          d="M20 35C36 42 54 44 74 42M34 45C50 52 70 54 88 50M50 53C64 58 80 57 96 53"
          stroke="#6F7987"
          strokeWidth="1.15"
          strokeLinecap="round"
          strokeOpacity="0.72"
        />
        {/* Upper wing highlight curve */}
        <path
          d="M16 21C34 21 56 31 84 34C102 36 118 33 134 30"
          stroke="#FFFFFF"
          strokeOpacity="0.85"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        {/* Engraved little heart at bolster */}
        <path
          d="M126 35C124 32 120 32.5 120 35.5C120 38.5 126 42 126 42C126 42 132 38.5 132 35.5C132 32.5 128 32 126 35Z"
          stroke="#707A88"
          strokeWidth="1"
          fill="none"
          strokeOpacity="0.75"
        />

        {/* Baby-Pink Decorative Blade Body */}
        <path
          d="M144 25H306C325 25 341 36 350 54L144 55Z"
          fill="url(#pinkBladeGrad)"
          stroke="#DFA5BF"
          strokeWidth="1"
          strokeLinejoin="round"
        />

        {/* Delicate white lace floral silhouettes across blade */}
        <g fill="#FFFFFF" fillOpacity="0.72">
          <circle cx="242" cy="36" r="4" />
          <circle cx="248" cy="33" r="3" />
          <circle cx="237" cy="32" r="2.8" />
          <circle cx="268" cy="39" r="5" />
          <circle cx="276" cy="36" r="3.6" />
          <circle cx="261" cy="43" r="3.2" />
          <circle cx="294" cy="35" r="4.5" />
          <circle cx="301" cy="40" r="3.4" />
          <circle cx="316" cy="41" r="4.2" />
          <circle cx="326" cy="46" r="3" />
          <path d="M222 44Q230 37 238 44Q230 49 222 44Z" fillOpacity="0.52" />
          <path d="M281 47Q289 41 296 47Q289 51 281 47Z" fillOpacity="0.52" />
        </g>

        {/* Deep Crimson Rose Blossom Emblem near bolster */}
        <g transform="translate(173, 40)">
          <path d="M-9 -6C-13 -2 -12 5 -7 7" stroke="#53685A" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M9 -5C13 -1 12 6 7 8" stroke="#53685A" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="0" cy="0" r="8.5" fill="#9E2D49" />
          <circle cx="-1" cy="-0.5" r="6" fill="#C43E5E" />
          <path
            d="M-3.5 -1C-3.5 -3.8 1.5 -4.8 3.2 -2C4.6 0.4 2.5 3.6 -0.2 3.4C-2.4 3.2 -2.8 1.2 -1 0.2"
            stroke="#FFE5EC"
            strokeWidth="1.1"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx="0" cy="0" r="1.4" fill="#6E1830" />
        </g>

        {/* Tiny graceful serif mark reminiscent of boutique cutlery */}
        <path d="M206 33C212 31 218 32 224 33" stroke="#85445E" strokeWidth="0.9" strokeLinecap="round" strokeOpacity="0.65" />
        <path d="M208 36H222" stroke="#85445E" strokeWidth="0.7" strokeLinecap="round" strokeOpacity="0.45" />

        {/* Silver Honed Cutting Edge */}
        <path
          d="M144 54L350 54L352 57C324 67 216 68 144 65Z"
          fill="url(#steelEdgeGrad)"
          stroke="#98A2B0"
          strokeWidth="0.9"
          strokeLinejoin="round"
        />
        {/* Crisp edge light reflection */}
        <path
          d="M150 58.5C216 62 304 61 344 55.5"
          stroke="#FFFFFF"
          strokeWidth="1.3"
          strokeLinecap="round"
          strokeOpacity="0.9"
        />
      </g>
    </svg>
  );
}
