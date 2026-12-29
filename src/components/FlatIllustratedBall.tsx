import { Ingredient, LayerKey } from '../types';

interface FlatIllustratedBallProps {
  outerItem: Ingredient;
  middleItem: Ingredient;
  coreItem: Ingredient;
  activeLayer: LayerKey;
  layerVersions: Record<LayerKey, number>;
  onTapLayer: (layer: LayerKey) => void;
}

const OAT_FLAKES: { x: number; y: number; r: number; rot: number }[] = [
  { x: 52, y: 42, r: 1, rot: 22 },
  { x: 78, y: 28, r: 0.9, rot: -15 },
  { x: 112, y: 24, r: 1.05, rot: 38 },
  { x: 146, y: 34, r: 0.95, rot: -32 },
  { x: 168, y: 62, r: 1, rot: 14 },
  { x: 175, y: 98, r: 1.1, rot: -52 },
  { x: 170, y: 132, r: 0.95, rot: 28 },
  { x: 148, y: 162, r: 1, rot: -18 },
  { x: 118, y: 175, r: 1.05, rot: 6 },
  { x: 82, y: 172, r: 0.9, rot: 45 },
  { x: 48, y: 158, r: 1, rot: -36 },
  { x: 30, y: 128, r: 0.95, rot: 19 },
  { x: 25, y: 92, r: 1.05, rot: -25 },
  { x: 36, y: 60, r: 0.9, rot: 55 },
  { x: 64, y: 142, r: 0.85, rot: 32 },
  { x: 138, y: 54, r: 0.85, rot: -44 },
  { x: 144, y: 138, r: 0.9, rot: 12 },
  { x: 60, y: 68, r: 0.85, rot: -8 },
];

const SEEDS: { x: number; y: number; rot: number }[] = [
  { x: 40, y: 102, rot: 15 },
  { x: 46, y: 78, rot: -30 },
  { x: 66, y: 40, rot: 40 },
  { x: 96, y: 30, rot: -10 },
  { x: 130, y: 38, rot: 22 },
  { x: 158, y: 72, rot: -42 },
  { x: 162, y: 114, rot: 16 },
  { x: 136, y: 154, rot: -18 },
  { x: 100, y: 166, rot: 28 },
  { x: 66, y: 156, rot: -35 },
  { x: 42, y: 132, rot: 8 },
  { x: 150, y: 92, rot: 52 },
];

function renderCoreIllustration(core: Ingredient) {
  switch (core.id) {
    case 'core_banana':
      return (
        <g transform="translate(100, 100)">
          <ellipse cx="-11" cy="5" rx="18" ry="16" fill="#EBD09E" stroke="#C9A874" strokeWidth="1.2" />
          <ellipse cx="-11" cy="5" rx="14.5" ry="12.5" fill="#FFF7DF" />
          <circle cx="-14" cy="3" r="1.2" fill="#A68255" opacity="0.6" />
          <circle cx="-8" cy="7" r="1.1" fill="#A68255" opacity="0.6" />
          <circle cx="-10" cy="1" r="1" fill="#A68255" opacity="0.5" />

          <ellipse cx="9" cy="-4" rx="19" ry="17" fill="#E8CA94" stroke="#C9A874" strokeWidth="1.2" />
          <ellipse cx="9" cy="-4" rx="15.5" ry="13.5" fill="#FFF9E6" />
          <path d="M5 -5C8 -2 12 -2 14 -6" stroke="#C9A26B" strokeWidth="1" strokeLinecap="round" opacity="0.55" />
          <circle cx="6" cy="-7" r="1.1" fill="#A68255" opacity="0.6" />
          <circle cx="12" cy="-1" r="1.2" fill="#A68255" opacity="0.55" />
          <ellipse cx="4" cy="-10" rx="5" ry="2.6" fill="#FFFFFF" opacity="0.65" />
        </g>
      );

    case 'core_chocolate':
      return (
        <g transform="translate(100, 100)">
          {/* Glossy molten dark chocolate ganache pool */}
          <path
            d="M-24 -2C-26 -16 -10 -22 2 -16C14 -23 26 -12 24 2C26 14 14 23 2 18C-10 24 -25 14 -24 -2Z"
            fill="#4B261B"
            stroke="#2D150E"
            strokeWidth="1"
          />
          <path
            d="M-16 -4C-17 -12 -6 -16 2 -11C10 -15 18 -8 16 1C15 10 6 14 -2 12C-10 14 -17 6 -16 -4Z"
            fill="#663728"
          />
          {/* Molten cocoa ribbon sheen */}
          <path
            d="M-14 -4Q-4 -12 6 -6M-8 6Q4 12 13 4"
            stroke="#A87462"
            strokeWidth="2.1"
            strokeLinecap="round"
            fill="none"
            opacity="0.7"
          />
          <ellipse cx="-8" cy="-8" rx="5.5" ry="2.4" transform="rotate(-24 -8 -8)" fill="#E7CEC4" opacity="0.68" />
          <circle cx="11" cy="-2" r="2.2" fill="#D5B2A5" opacity="0.55" />
          {/* Tiny oozing side drop */}
          <ellipse cx="18" cy="14" rx="4.5" ry="3.2" transform="rotate(20 18 14)" fill="#4B261B" />
          <ellipse cx="17" cy="13" rx="1.6" ry="0.9" fill="#C9A091" opacity="0.7" />
        </g>
      );

    case 'core_blueberry':
      return (
        <g transform="translate(100, 100)">
          {[
            { cx: -12, cy: -8, r: 10.5 },
            { cx: 10, cy: -10, r: 10 },
            { cx: 14, cy: 6, r: 10.5 },
            { cx: -11, cy: 10, r: 9.8 },
            { cx: 1, cy: 1, r: 11.2 },
          ].map((b, i) => (
            <g key={i} transform={`translate(${b.cx}, ${b.cy})`}>
              <circle cx="0" cy="0" r={b.r} fill="#465294" stroke="#2B3263" strokeWidth="0.9" />
              <circle cx="-1.5" cy="-1.5" r={b.r * 0.72} fill="#5C6BB5" opacity="0.65" />
              <ellipse cx={-b.r * 0.34} cy={-b.r * 0.36} rx={b.r * 0.3} ry={b.r * 0.17} transform="rotate(-28)" fill="#CDD6FA" opacity="0.72" />
              <circle cx="1.8" cy="1.8" r="2.6" fill="#232852" opacity="0.82" />
              <circle cx="1.8" cy="1.8" r="1.2" fill="#7D88C4" opacity="0.55" />
            </g>
          ))}
        </g>
      );

    case 'core_soft_egg':
      return (
        <g transform="translate(100, 100)">
          <ellipse cx="0" cy="1" rx="28" ry="23" fill="#EEF2F5" stroke="#D2DAE2" strokeWidth="1.3" />
          <ellipse cx="0" cy="0" rx="25.5" ry="20.5" fill="#FFFFFF" />
          <circle cx="1" cy="0" r="14.5" fill="#F5A62B" />
          <circle cx="1" cy="-0.5" r="11.5" fill="#FFBE46" />
          <ellipse cx="-3.5" cy="-5" rx="4.8" ry="2.6" transform="rotate(-24 -3.5 -5)" fill="#FFFFFF" opacity="0.78" />
        </g>
      );

    case 'core_ham_floss':
      return (
        <g transform="translate(100, 100)">
          {/* Soft pink ham slice */}
          <ellipse cx="-4" cy="2" rx="24" ry="18" transform="rotate(-12 -4 2)" fill="#F3A6B5" stroke="#D47E90" strokeWidth="1.2" />
          <ellipse cx="-4" cy="2" rx="19" ry="13" transform="rotate(-12 -4 2)" fill="#F9C6D0" opacity="0.65" />
          {/* Fluffy pork floss curls */}
          <path
            d="M-14 -8C-6 -14 4 -6 10 -12C18 -16 20 -4 14 2C20 8 10 16 2 10C-6 14 -14 6 -8 0Z"
            fill="#E0A56E"
            fillOpacity="0.9"
            stroke="#B97B44"
            strokeWidth="0.9"
          />
          <path d="M-4 -4Q4 -8 10 -2M-2 5Q6 2 12 7" stroke="#F8DFBF" strokeWidth="1.2" strokeLinecap="round" opacity="0.8" />
        </g>
      );

    case 'core_salted_yolk_cheese':
      return (
        <g transform="translate(100, 100)">
          <rect x="-24" y="-12" width="38" height="28" rx="6" transform="rotate(-12 -5 2)" fill="#FFF5DC" stroke="#DFC896" strokeWidth="1.2" />
          <circle cx="6" cy="2" r="16" fill="#E87D2F" stroke="#BD5A16" strokeWidth="1" />
          <circle cx="5" cy="1" r="12" fill="#F69B42" />
          <circle cx="2" cy="-3" r="1.4" fill="#FFE0B5" opacity="0.8" />
          <circle cx="10" cy="4" r="1.3" fill="#B84B0E" opacity="0.35" />
          <circle cx="1" cy="7" r="1.2" fill="#B84B0E" opacity="0.3" />
        </g>
      );

    case 'core_sandwich_mix':
      return (
        <g transform="translate(100, 100)">
          {/* Crisp green lettuce ruffles */}
          <path
            d="M-24 -6C-28 -16 -14 -24 -4 -18C4 -25 18 -20 18 -8C28 -4 26 12 16 14C14 24 -2 24 -10 18C-22 22 -28 8 -24 -6Z"
            fill="#88C67C"
            stroke="#5D9A52"
            strokeWidth="1.2"
          />
          {/* Ham peek */}
          <ellipse cx="-6" cy="2" rx="14" ry="11" fill="#F5A8B7" stroke="#D47E90" strokeWidth="1" />
          {/* Egg slice peek */}
          <circle cx="9" cy="-3" r="11" fill="#FFFFFF" stroke="#DCE2E8" strokeWidth="1" />
          <circle cx="9" cy="-3" r="5.5" fill="#F6B03B" />
        </g>
      );

    default:
      // Cream cheese / soft milk cube
      return (
        <g transform="translate(100, 100)">
          <rect x="-20" y="-16" width="40" height="32" rx="11" transform="rotate(-6)" fill="#FFFFFF" stroke="#DFD5DC" strokeWidth="1.3" />
          <rect x="-15" y="-11" width="20" height="10" rx="5" transform="rotate(-6)" fill="#FFF3F8" opacity="0.8" />
        </g>
      );
  }
}

export function FlatIllustratedBall({
  outerItem,
  middleItem,
  coreItem,
  activeLayer,
  layerVersions,
  onTapLayer,
}: FlatIllustratedBallProps) {
  const isDarkOuter =
    outerItem.id === 'oat_sesame_skin' || outerItem.id === 'oat_cocoa_skin';
  const flakeFill = isDarkOuter ? '#EAE4E0' : outerItem.accentColor;
  const seedFill =
    outerItem.id === 'oat_seaweed_skin'
      ? '#2F4633'
      : outerItem.id === 'oat_cocoa_skin'
      ? '#2F2625'
      : outerItem.id === 'oat_sesame_skin'
      ? '#F7F3EE'
      : outerItem.id === 'oat_tomato_floss_skin'
      ? '#C24D3A'
      : '#8F7B6C';

  return (
    <svg
      viewBox="0 0 200 200"
      className="w-full h-full select-none"
      role="img"
      aria-label={`盘中三层摊平：${outerItem.shortName}、${middleItem.shortName}、${coreItem.shortName}`}
    >
      <defs>
        {/* Soft Japanese bakery gouache paper noise */}
        <filter id="gouacheSoft" x="-8%" y="-8%" width="116%" height="116%">
          <feTurbulence type="fractalNoise" baseFrequency="0.065" numOctaves="2" seed="7" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.2" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <radialGradient id="outerDoughGrad" cx="38%" cy="32%" r="72%">
          <stop offset="0%" stopColor={outerItem.accentColor} />
          <stop offset="68%" stopColor={outerItem.color} />
          <stop offset="100%" stopColor={outerItem.secondaryColor} />
        </radialGradient>
        <radialGradient id="middleSpreadGrad" cx="35%" cy="30%" r="72%">
          <stop offset="0%" stopColor={middleItem.accentColor} />
          <stop offset="66%" stopColor={middleItem.color} />
          <stop offset="100%" stopColor={middleItem.secondaryColor} />
        </radialGradient>
      </defs>

      {/* LAYER 1: Hand-patted flat oat disc */}
      <g
        key={`outer-${outerItem.id}-${layerVersions.outer}`}
        onClick={() => onTapLayer('outer')}
        className="cursor-pointer origin-center animate-layer-bloom"
      >
        <ellipse cx="100" cy="105" rx="88" ry="85" fill="rgba(85, 58, 72, 0.14)" />
        <path
          d="M100 13C144 12 184 44 187 98C190 148 152 187 100 187C48 187 11 149 13 98C15 48 56 14 100 13Z"
          fill="url(#outerDoughGrad)"
          stroke={activeLayer === 'outer' ? '#FFFFFF' : outerItem.secondaryColor}
          strokeWidth={activeLayer === 'outer' ? 3 : 1.3}
          filter="url(#gouacheSoft)"
        />
        {/* Gouache rim crumb highlights */}
        {OAT_FLAKES.map((f, i) => (
          <ellipse
            key={i}
            cx={f.x}
            cy={f.y}
            rx={6.8 * f.r}
            ry={3.1 * f.r}
            transform={`rotate(${f.rot} ${f.x} ${f.y})`}
            fill={flakeFill}
            fillOpacity="0.62"
            stroke={outerItem.secondaryColor}
            strokeOpacity="0.28"
            strokeWidth="0.6"
          />
        ))}
        {/* Flavor-authentic speckles (sesame / chia / nori / cocoa dusting) */}
        {SEEDS.map((s, i) => (
          <ellipse
            key={i}
            cx={s.x}
            cy={s.y}
            rx={outerItem.id === 'oat_seaweed_skin' ? 3.2 : 1.8}
            ry={outerItem.id === 'oat_seaweed_skin' ? 1.8 : 1.2}
            transform={`rotate(${s.rot} ${s.x} ${s.y})`}
            fill={seedFill}
            fillOpacity="0.58"
          />
        ))}
      </g>

      {/* LAYER 2: Swirled creamy middle spread */}
      <g
        key={`mid-${middleItem.id}-${layerVersions.middle}`}
        onClick={() => onTapLayer('middle')}
        className="cursor-pointer origin-center animate-layer-bloom"
      >
        <ellipse cx="100" cy="103" rx="60" ry="56" fill="rgba(65, 42, 54, 0.14)" />
        <path
          d="M100 44C131 41 158 64 159 98C160 131 134 156 101 156C69 156 41 133 42 99C43 66 69 47 100 44Z"
          fill="url(#middleSpreadGrad)"
          stroke={activeLayer === 'middle' ? '#FFFFFF' : `${middleItem.secondaryColor}88`}
          strokeWidth={activeLayer === 'middle' ? 2.6 : 1.1}
          filter="url(#gouacheSoft)"
        />
        {/* Hand-brushed creamy swirl stroke highlights */}
        <path
          d="M60 88C72 62 114 54 138 76M66 122C84 142 126 140 142 114"
          stroke={middleItem.accentColor}
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeOpacity="0.72"
          fill="none"
        />
        {middleItem.id === 'mid_pork_floss_bed' && (
          <path
            d="M58 95Q72 80 86 96T116 92T142 104M66 116Q82 102 100 118T134 114"
            stroke="#9A612B"
            strokeWidth="1.6"
            strokeLinecap="round"
            fill="none"
            opacity="0.55"
          />
        )}
      </g>

      {/* LAYER 3: Custom semi-realistic illustrated core filling */}
      <g
        key={`core-${coreItem.id}-${layerVersions.core}`}
        onClick={() => onTapLayer('core')}
        className="cursor-pointer origin-center animate-layer-bloom"
      >
        <ellipse cx="100" cy="105" rx="29" ry="22" fill="rgba(55, 34, 46, 0.16)" />
        {renderCoreIllustration(coreItem)}
        {activeLayer === 'core' && (
          <circle
            cx="100"
            cy="100"
            r="35"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.2"
            strokeDasharray="4 4"
            opacity="0.92"
          />
        )}
      </g>
    </svg>
  );
}

/**
 * Compact gouache swatch medallion for ingredient picker tiles
 */
export function MiniIngredientArt({ item }: { item: Ingredient }) {
  return (
    <svg viewBox="0 0 44 44" className="w-10 h-10 shrink-0" aria-hidden="true">
      <circle cx="22" cy="23.5" r="17.5" fill="rgba(120,78,98,0.12)" />
      <path
        d="M22 4C31.5 3.8 39.5 11.4 39.8 22C40 31.8 32 39.6 22 39.6C12 39.6 4.2 31.8 4.4 22C4.6 12 12.6 4.2 22 4Z"
        fill={item.color}
        stroke={item.secondaryColor}
        strokeWidth="1.1"
        strokeOpacity="0.65"
      />
      <ellipse cx="16" cy="13" rx="6" ry="3.2" transform="rotate(-24 16 13)" fill={item.accentColor} opacity="0.72" />
      <ellipse cx="27" cy="28" rx="4.5" ry="2.2" transform="rotate(18 27 28)" fill={item.accentColor} opacity="0.45" />
      <circle cx="28" cy="16" r="1.4" fill={item.secondaryColor} opacity="0.45" />
      <circle cx="14" cy="27" r="1.3" fill={item.secondaryColor} opacity="0.42" />
    </svg>
  );
}
