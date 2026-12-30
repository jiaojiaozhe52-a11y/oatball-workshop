import { FlavorMode, Ingredient } from '../types';

interface HalvedCrossSectionSVGProps {
  mode: FlavorMode;
  outerItem: Ingredient;
  middleItem: Ingredient;
  coreItem: Ingredient;
}

const RIM_FLAKES: { a: number; r: number; rot: number; s: number }[] = [
  { a: -90, r: 44, rot: 4, s: 1 },
  { a: -70, r: 44, rot: 22, s: 0.92 },
  { a: -50, r: 43, rot: 44, s: 1.05 },
  { a: -30, r: 42, rot: 65, s: 0.96 },
  { a: -10, r: 41, rot: 82, s: 1.02 },
  { a: 10, r: 41, rot: -82, s: 0.95 },
  { a: 30, r: 42, rot: -64, s: 1.04 },
  { a: 50, r: 43, rot: -42, s: 0.94 },
  { a: 70, r: 44, rot: -20, s: 1 },
  { a: 90, r: 44, rot: 2, s: 0.96 },
  { a: 110, r: 44, rot: 24, s: 1.02 },
  { a: 130, r: 43, rot: 46, s: 0.9 },
  { a: 150, r: 42, rot: 68, s: 1.05 },
  { a: 170, r: 41, rot: 86, s: 0.96 },
  { a: 190, r: 41, rot: -84, s: 1.02 },
  { a: 210, r: 42, rot: -62, s: 0.95 },
  { a: 230, r: 43, rot: -40, s: 1.04 },
  { a: 250, r: 44, rot: -18, s: 0.94 },
];

function renderHalfCore(core: Ingredient, mirror: boolean) {
  const sx = mirror ? -1 : 1;
  switch (core.id) {
    case 'core_chocolate':
      return (
        <g transform={`scale(${sx}, 1)`}>
          <path
            d="M2 -16C12 -18 22 -10 21 0C22 11 12 18 2 15C-2 10 -2 -10 2 -16Z"
            fill="#4B251A"
            stroke="#2B130D"
            strokeWidth="1"
          />
          <path
            d="M5 -10C12 -11 17 -6 16 1C15 8 10 11 5 9"
            stroke="#A56F5D"
            strokeWidth="1.6"
            strokeLinecap="round"
            fill="none"
            opacity="0.72"
          />
          <ellipse cx="9" cy="-7" rx="3.5" ry="1.6" fill="#E8CFC6" opacity="0.65" />
          <path d="M-2 -3C1 -3 2 3 -2 4Z" fill="#4B251A" />
        </g>
      );

    case 'core_blueberry':
      return (
        <g transform={`scale(${sx}, 1)`}>
          {[
            { cx: 10, cy: -16, r: 7.4, cut: false },
            { cx: -6, cy: -6, r: 8.2, cut: true },
            { cx: 12, cy: 2, r: 7.6, cut: false },
            { cx: -5, cy: 13, r: 7.4, cut: true },
            { cx: 9, cy: 20, r: 6.8, cut: false },
          ].map((b, idx) => (
            <g key={idx} transform={`translate(${b.cx}, ${b.cy})`}>
              {b.cut ? (
                <>
                  <circle r={b.r} fill="#444C8C" stroke="#282E5E" strokeWidth="0.9" />
                  <circle r={b.r * 0.72} fill="#8E86B2" />
                  <circle r={b.r * 0.36} fill="#5C5286" opacity="0.7" />
                  <ellipse cx="-2" cy="-2.2" rx="2.4" ry="1.2" fill="#EDEAF8" opacity="0.75" />
                </>
              ) : (
                <>
                  <circle r={b.r} fill="#3E498A" stroke="#272F5F" strokeWidth="0.9" />
                  <circle cx="-1.5" cy="-1.5" r={b.r * 0.65} fill="#5C6BB8" opacity="0.7" />
                  <ellipse cx="-2.2" cy="-2.5" rx="2.3" ry="1.2" transform="rotate(-24)" fill="#DCE4FF" opacity="0.78" />
                  <circle cx="1.8" cy="1.8" r="1.8" fill="#212650" opacity="0.82" />
                </>
              )}
            </g>
          ))}
        </g>
      );

    case 'core_banana':
      return (
        <g transform={`scale(${sx}, 1)`}>
          <ellipse cx="4" cy="-9" rx="14" ry="11.5" fill="#F0D8A6" stroke="#CDAE76" strokeWidth="1" />
          <ellipse cx="4" cy="-9" rx="11.5" ry="9.2" fill="#FFF7DF" />
          <circle cx="2" cy="-10" r="0.9" fill="#A68255" opacity="0.55" />
          <circle cx="7" cy="-7" r="0.9" fill="#A68255" opacity="0.55" />
          <ellipse cx="3" cy="11" rx="14.5" ry="12" fill="#EBD09B" stroke="#CDAE76" strokeWidth="1" />
          <ellipse cx="3" cy="11" rx="11.8" ry="9.6" fill="#FFF9E6" />
          <path d="M1 10Q4 13 7 10" stroke="#C8A26A" strokeWidth="0.9" fill="none" opacity="0.55" />
        </g>
      );

    case 'core_cream_cheese':
      return (
        <g transform={`scale(${sx}, 1)`}>
          <rect x="-11" y="-13" width="24" height="26" rx="8" fill="#FFFFFF" stroke="#DCD2DA" strokeWidth="1.2" />
          <rect x="-6" y="-8" width="12" height="8" rx="4" fill="#FFF5F9" opacity="0.8" />
        </g>
      );

    case 'core_soft_egg':
      return (
        <g transform={`scale(${sx}, 1)`}>
          <ellipse cx="2" cy="0" rx="18" ry="23" fill="#FFFFFF" stroke="#D5DFE8" strokeWidth="1.2" />
          <ellipse cx="1" cy="1" rx="10.5" ry="13.5" fill="#F4A226" />
          <ellipse cx="0" cy="0" rx="8" ry="10.5" fill="#FFC046" />
          <ellipse cx="-2.5" cy="-4.5" rx="3" ry="1.8" transform="rotate(-24 -2.5 -4.5)" fill="#FFFFFF" opacity="0.82" />
        </g>
      );

    case 'core_ham_floss':
      return (
        <g transform={`scale(${sx}, 1)`}>
          <path
            d="M-8 -18C4 -20 14 -6 10 8C8 18 -2 22 -8 18C-2 10 2 -6 -8 -18Z"
            fill="#F3A6B6"
            stroke="#D67E92"
            strokeWidth="1.1"
          />
          <path
            d="M-10 -8C-2 -14 6 -4 2 6C6 12 -4 16 -10 10Z"
            fill="#DF9E63"
            stroke="#B9763C"
            strokeWidth="0.9"
          />
          <path d="M-6 -2Q-1 -5 3 1M-6 7Q0 5 3 9" stroke="#FAE2C3" strokeWidth="1.1" strokeLinecap="round" fill="none" />
        </g>
      );

    case 'core_salted_yolk_cheese':
      return (
        <g transform={`scale(${sx}, 1)`}>
          <rect x="-12" y="-17" width="22" height="34" rx="5" fill="#FFF7DF" stroke="#E0C78E" strokeWidth="1" />
          <ellipse cx="2" cy="1" rx="12" ry="14" fill="#EB802C" stroke="#BE5914" strokeWidth="0.9" />
          <ellipse cx="1" cy="0" rx="8.5" ry="10" fill="#F9A147" />
          <circle cx="-2" cy="-3" r="1.2" fill="#FFE2BC" opacity="0.85" />
        </g>
      );

    default:
      // core_sandwich_mix
      return (
        <g transform={`scale(${sx}, 1)`}>
          <path
            d="M-11 -20C4 -24 18 -14 16 -2C20 10 10 22 -6 20C-14 14 -14 -10 -11 -20Z"
            fill="#84C578"
            stroke="#59974E"
            strokeWidth="1.1"
          />
          <ellipse cx="0" cy="-6" rx="10" ry="8" fill="#F6AAB9" stroke="#D77E91" strokeWidth="0.9" />
          <circle cx="2" cy="9" r="9.5" fill="#FFFFFF" stroke="#D8E0E8" strokeWidth="0.9" />
          <circle cx="2" cy="9" r="4.8" fill="#F7AF32" />
        </g>
      );
  }
}

function CutHalf({
  cx,
  outerItem,
  middleItem,
  coreItem,
  mirror,
}: {
  cx: number;
  outerItem: Ingredient;
  middleItem: Ingredient;
  coreItem: Ingredient;
  mirror: boolean;
}) {
  const isDarkOuter =
    outerItem.id === 'oat_sesame_skin' || outerItem.id === 'oat_cocoa_skin';
  const flakeFill = isDarkOuter ? '#DDD6CF' : outerItem.accentColor;

  return (
    <g transform={`translate(${cx}, 110)`}>
      {/* Drop shadow on ceramic plate */}
      <ellipse cx="0" cy="4" rx="44" ry="56" fill="rgba(90, 58, 72, 0.14)" />

      {/* Outer thin (~5mm) hand-pressed oat crust silhouette */}
      <ellipse
        cx="0"
        cy="0"
        rx="44"
        ry="55"
        fill={outerItem.color}
        stroke={outerItem.secondaryColor}
        strokeWidth="1.4"
      />

      {/* Individual pressed oat flakes along the thin crust ring */}
      {RIM_FLAKES.map((f, i) => {
        const rad = (f.a * Math.PI) / 180;
        const x = Math.cos(rad) * (f.r - 4.5);
        const y = Math.sin(rad) * (f.r + 6.5);
        return (
          <ellipse
            key={i}
            cx={x}
            cy={y}
            rx={5.2 * f.s}
            ry={2.3 * f.s}
            transform={`rotate(${f.rot} ${x} ${y})`}
            fill={flakeFill}
            fillOpacity="0.78"
            stroke={outerItem.secondaryColor}
            strokeOpacity="0.4"
            strokeWidth="0.55"
          />
        );
      })}

      {/* Generous middle sauce / puree / yogurt layer (exact chosen color!) */}
      <ellipse
        cx="0"
        cy="0"
        rx="34.5"
        ry="45.5"
        fill={middleItem.color}
        stroke={middleItem.secondaryColor}
        strokeWidth="0.9"
      />
      <path
        d="M-18 -24C-6 -36 14 -34 22 -20M-20 18C-8 32 12 34 22 20"
        stroke={middleItem.accentColor}
        strokeWidth="3.2"
        strokeLinecap="round"
        fill="none"
        opacity="0.55"
      />
      {middleItem.id === 'mid_pork_floss_bed' && (
        <path
          d="M-20 -12Q-8 -20 4 -10T22 -14M-22 10Q-8 2 6 12T22 8"
          stroke="#985E29"
          strokeWidth="1.6"
          strokeLinecap="round"
          fill="none"
          opacity="0.58"
        />
      )}

      {/* Exact chosen core filling */}
      {renderHalfCore(coreItem, mirror)}

      {/* Soft glossy cut-face sheen */}
      <ellipse
        cx="-10"
        cy="-24"
        rx="12"
        ry="6"
        transform="rotate(-28 -10 -24)"
        fill="#FFFFFF"
        opacity="0.22"
      />
    </g>
  );
}

/**
 * Symmetrical side-by-side halved oat-ball cross-section illustration
 * matching ALL 128 possible 3-layer combinations with 100% accurate colors & fillings.
 */
export function HalvedCrossSectionSVG({
  mode,
  outerItem,
  middleItem,
  coreItem,
}: HalvedCrossSectionSVGProps) {
  const isSweet = mode === 'sweet';
  return (
    <svg
      viewBox="0 0 220 220"
      className="w-full h-full select-none"
      role="img"
      aria-label={`精确配色切面：${outerItem.shortName}、${middleItem.shortName}、${coreItem.shortName}`}
    >
      {/* Clean blush-white / mint-white ceramic plate backdrop matching studio photos */}
      <rect width="220" height="220" fill={isSweet ? '#FDF4F8' : '#F1FAF9'} />
      <circle cx="110" cy="110" r="99" fill="rgba(110, 72, 92, 0.08)" />
      <circle
        cx="110"
        cy="108"
        r="95"
        fill="#FFFFFF"
        stroke={isSweet ? '#F3D8E4' : '#CFE9E7'}
        strokeWidth="2"
      />
      <circle
        cx="110"
        cy="108"
        r="86"
        fill={isSweet ? '#FFF9FC' : '#F7FCFB'}
        stroke={isSweet ? '#F8E7EF' : '#E2F2F1'}
        strokeWidth="1"
      />

      {/* Symmetrical left & right cut halves */}
      <CutHalf
        cx={64}
        outerItem={outerItem}
        middleItem={middleItem}
        coreItem={coreItem}
        mirror
      />
      <CutHalf
        cx={156}
        outerItem={outerItem}
        middleItem={middleItem}
        coreItem={coreItem}
        mirror={false}
      />

      {/* Subtle center seam sparkle */}
      <line
        x1="110"
        y1="52"
        x2="110"
        y2="168"
        stroke={isSweet ? 'rgba(220,170,194,0.35)' : 'rgba(130,198,195,0.35)'}
        strokeWidth="1"
        strokeDasharray="2 3"
      />
    </svg>
  );
}
