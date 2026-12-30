import { FlavorMode, Ingredient, LayerKey } from '../types';

interface ExplodedStack3DProps {
  mode: FlavorMode;
  outerItem: Ingredient;
  middleItem: Ingredient;
  coreItem: Ingredient;
  oatGrams: number;
  activeLayer?: LayerKey;
  layerVersions?: Record<LayerKey, number>;
  onTapLayer?: (layer: LayerKey) => void;
  compact?: boolean;
  onPlate?: boolean;
}

/**
 * Dimensional 3D hero pieces for the core filling (fruits/egg/ham keep natural plump thickness)
 */
function render3DCore(core: Ingredient) {
  switch (core.id) {
    case 'core_banana':
      return (
        <g transform="translate(160, 74)">
          <g transform="translate(-22, 4) rotate(-18)">
            <ellipse cx="0" cy="7" rx="22" ry="12.5" fill="#D4B07A" stroke="#BA9560" strokeWidth="0.9" />
            <path d="M-22 0V7A22 12.5 0 0 0 22 7V0Z" fill="#DCBB88" />
            <ellipse cx="0" cy="0" rx="22" ry="12.5" fill="#FFF6DC" stroke="#D5B682" strokeWidth="1" />
            <ellipse cx="0" cy="0" rx="15" ry="8" fill="#FFFDF2" opacity="0.68" />
            <circle cx="-4" cy="-1" r="1.1" fill="#A68255" opacity="0.55" />
            <circle cx="4" cy="2" r="1.1" fill="#A68255" opacity="0.5" />
            <circle cx="1" cy="-3" r="0.9" fill="#A68255" opacity="0.45" />
          </g>
          <g transform="translate(16, -6) rotate(14)">
            <ellipse cx="0" cy="7.5" rx="23" ry="13" fill="#CBA66E" stroke="#B28C56" strokeWidth="0.9" />
            <path d="M-23 0V7.5A23 13 0 0 0 23 7.5V0Z" fill="#DFC08E" />
            <ellipse cx="0" cy="0" rx="23" ry="13" fill="#FFF8E2" stroke="#D7B782" strokeWidth="1" />
            <ellipse cx="-2" cy="-1" rx="16" ry="8.5" fill="#FFFFFF" opacity="0.62" />
            <circle cx="-5" cy="-2" r="1.1" fill="#A07C4E" opacity="0.58" />
            <circle cx="5" cy="1" r="1.2" fill="#A07C4E" opacity="0.52" />
            <circle cx="0" cy="4" r="1" fill="#A07C4E" opacity="0.48" />
          </g>
        </g>
      );

    case 'core_chocolate':
      return (
        <g transform="translate(160, 72)">
          {/* Soft glossy molten ganache puddle */}
          <path
            d="M-34 6C-36 -6 -16 -12 2 -9C18 -13 36 -4 34 8C32 20 14 25 -2 22C-20 25 -35 17 -34 6Z"
            fill="#3C1E14"
          />
          <path
            d="M-30 2C-31 -8 -14 -13 2 -10C16 -14 31 -6 30 4C28 14 12 18 -2 16C-18 18 -30 11 -30 2Z"
            fill="#5B3022"
            stroke="#361A11"
            strokeWidth="0.9"
          />
          {/* Rich molten dome sitting on top */}
          <path
            d="M-19 0C-18 -13 -6 -18 4 -15C16 -17 22 -8 20 2C14 10 -12 10 -19 0Z"
            fill="#4A2418"
          />
          <path
            d="M-14 -4C-10 -11 2 -13 11 -8"
            stroke="#B4816E"
            strokeWidth="2.4"
            strokeLinecap="round"
            fill="none"
            opacity="0.72"
          />
          <ellipse cx="-11" cy="4" rx="7.5" ry="2.8" transform="rotate(-10 -11 4)" fill="#E9CFC6" opacity="0.58" />
          <ellipse cx="14" cy="1" rx="4.2" ry="1.8" transform="rotate(14 14 1)" fill="#D9B6AA" opacity="0.52" />
          {/* Little glossy chocolate drip */}
          <ellipse cx="22" cy="14" rx="5.5" ry="3.2" fill="#4A2418" />
          <ellipse cx="20.5" cy="13" rx="2" ry="1" fill="#CFA698" opacity="0.72" />
        </g>
      );

    case 'core_blueberry':
      return (
        <g transform="translate(160, 71)">
          {[
            { x: -24, y: 3, r: 12.2 },
            { x: 18, y: -9, r: 11.4 },
            { x: 24, y: 7, r: 11.8 },
            { x: -7, y: 11, r: 12.6 },
            { x: 2, y: -4, r: 13.2 },
          ].map((b, i) => (
            <g key={i} transform={`translate(${b.x}, ${b.y})`}>
              {/* Soft shaded underside */}
              <ellipse cx="0" cy={b.r * 0.68} rx={b.r * 0.85} ry={b.r * 0.4} fill="rgba(32, 38, 82, 0.28)" />
              <circle cx="0" cy="0" r={b.r} fill="#3E498A" stroke="#283061" strokeWidth="0.9" />
              <circle cx="-1.8" cy="-2" r={b.r * 0.72} fill="#5C6BB8" opacity="0.7" />
              <ellipse cx={-b.r * 0.34} cy={-b.r * 0.38} rx={b.r * 0.32} ry={b.r * 0.18} transform="rotate(-26)" fill="#D7E0FF" opacity="0.8" />
              <ellipse cx="2" cy="1" rx="3.4" ry="2.2" fill="#212650" opacity="0.86" />
              <ellipse cx="2" cy="1" rx="1.6" ry="1" fill="#818ECB" opacity="0.6" />
            </g>
          ))}
        </g>
      );

    case 'core_soft_egg':
      return (
        <g transform="translate(160, 71)">
          <g transform="rotate(-10)">
            <path d="M-33 2C-33 17 -16 24 4 22C23 20 35 11 33 -2Z" fill="#D5DEE6" />
            <ellipse cx="0" cy="-2" rx="33" ry="17" fill="#FFFFFF" stroke="#D8E0E8" strokeWidth="1.2" />
            <ellipse cx="3" cy="-2" rx="17" ry="10.5" fill="#E68A19" />
            <ellipse cx="3" cy="-4.5" rx="15.5" ry="9.5" fill="#FFA92E" />
            <ellipse cx="2" cy="-6" rx="11" ry="6" fill="#FFC95C" opacity="0.72" />
            <ellipse cx="-4" cy="-8" rx="5" ry="2.2" transform="rotate(-18 -4 -8)" fill="#FFFFFF" opacity="0.85" />
          </g>
        </g>
      );

    case 'core_ham_floss':
      return (
        <g transform="translate(160, 72)">
          <g transform="translate(-8, 4) rotate(-8)">
            <path d="M-32 4C-28 -12 14 -15 28 -3C22 10 -12 16 -32 4Z" fill="#D98395" />
            <path d="M-32 0C-28 -16 14 -19 28 -7C24 6 -12 12 -32 0Z" fill="#F6AEC0" stroke="#DE8C9F" strokeWidth="1" />
            <path d="M-18 -6C-8 -11 8 -11 18 -4" stroke="#FFE0E8" strokeWidth="2.2" strokeLinecap="round" opacity="0.7" fill="none" />
          </g>
          <g transform="translate(10, -4)">
            <path
              d="M-19 4C-21 -5 -12 -13 -2 -9C4 -16 17 -13 17 -3C25 0 21 11 11 11C5 16 -10 15 -14 9C-21 9 -23 6 -19 4Z"
              fill="#DEA068"
              stroke="#B8763C"
              strokeWidth="0.9"
            />
            <path d="M-11 -2Q-2 -7 6 -1M-3 6Q6 3 13 7M-8 3Q2 -1 11 3" stroke="#FAE0C0" strokeWidth="1.3" strokeLinecap="round" fill="none" opacity="0.85" />
          </g>
        </g>
      );

    case 'core_salted_yolk_cheese':
      return (
        <g transform="translate(160, 71)">
          <g transform="translate(-10, 6) rotate(-8)">
            <polygon points="-28,-8 22,-12 30,8 -20,12" fill="#E8CF92" />
            <polygon points="-28,-11 22,-15 30,5 -20,9" fill="#FFF7DE" stroke="#E0C88F" strokeWidth="1" />
          </g>
          <g transform="translate(10, -4)">
            <ellipse cx="0" cy="4" rx="19" ry="11.5" fill="#C45C15" />
            <path d="M-19 2A19 18 0 0 1 19 2A19 10.5 0 0 1 -19 2Z" fill="#EE8432" />
            <ellipse cx="-2" cy="-4.5" rx="12" ry="7.5" fill="#FAA44C" opacity="0.8" />
            <circle cx="-6" cy="-6" r="1.4" fill="#FFE6C2" opacity="0.85" />
            <circle cx="6" cy="-2" r="1.3" fill="#B5490B" opacity="0.4" />
          </g>
        </g>
      );

    case 'core_sandwich_mix':
      return (
        <g transform="translate(160, 72)">
          <path
            d="M-36 4C-40 -7 -24 -16 -10 -11C0 -20 18 -16 22 -5C35 -5 37 10 23 13C16 22 -8 22 -18 15C-34 19 -40 11 -36 4Z"
            fill="#80C274"
            stroke="#59964F"
            strokeWidth="1.2"
          />
          <ellipse cx="-10" cy="2" rx="17" ry="9.5" transform="rotate(-12 -10 2)" fill="#F6AAB9" stroke="#D97F91" strokeWidth="1" />
          <g transform="translate(14, -5) rotate(12)">
            <ellipse cx="0" cy="4" rx="14.5" ry="8.5" fill="#D5DEE6" />
            <ellipse cx="0" cy="0" rx="14.5" ry="8.5" fill="#FFFFFF" stroke="#D9E1E8" strokeWidth="1" />
            <ellipse cx="0" cy="-1" rx="7" ry="4.5" fill="#F8AD32" />
          </g>
        </g>
      );

    default:
      return (
        <g transform="translate(160, 72) rotate(-6)">
          <polygon points="0,-15 26,-5 0,5 -26,-5" fill="#FFFFFF" stroke="#E0D5DE" strokeWidth="1.1" />
          <polygon points="-26,-5 0,5 0,18 -26,8" fill="#F1E7EE" stroke="#DDD0DA" strokeWidth="0.8" />
          <polygon points="26,-5 0,5 0,18 26,8" fill="#E6D9E2" stroke="#D4C5D1" strokeWidth="0.8" />
          <polygon points="-6,-10 13,-3 -1,2 -16,-4" fill="#FFF7FA" opacity="0.9" />
        </g>
      );
  }
}

/**
 * Wafer-thin realistic layered 3D oat ball infographic:
 * - Outer oat sheet is VERY THIN (~4–5px edge) with organic bumpy hand-pressed crepe silhouette
 * - Middle sauce/yogurt layer is a THIN hand-smeared scoop (~5px soft edge, matte textured streaks)
 * - Core filling floats above with natural 3D fruit/egg/ham volume
 * Designed to hover gracefully above the tilted 3D pink lace plate & fork/knife backdrop.
 */
export function ExplodedStack3D({
  mode,
  outerItem,
  middleItem,
  coreItem,
  oatGrams,
  activeLayer,
  layerVersions = { outer: 0, middle: 0, core: 0 },
  onTapLayer,
  compact = false,
  onPlate = false,
}: ExplodedStack3DProps) {
  const isSweet = mode === 'sweet';
  const lineColor = isSweet ? '#DE95B6' : '#7BC6C2';
  const labelColor = isSweet ? '#723652' : '#2D6E6B';
  const subColor = isSweet ? '#8F6A7B' : '#588280';

  const midGrams = Math.round(oatGrams * 0.45);
  const coreGrams = Math.round(oatGrams * 0.65);

  const isDarkOuter =
    outerItem.id === 'oat_sesame_skin' || outerItem.id === 'oat_cocoa_skin';
  const flakeColor = isDarkOuter ? '#ECE6E1' : outerItem.accentColor;
  const seedColor =
    outerItem.id === 'oat_seaweed_skin'
      ? '#2F4834'
      : outerItem.id === 'oat_cocoa_skin'
      ? '#2B2220'
      : outerItem.id === 'oat_sesame_skin'
      ? '#F7F4F0'
      : outerItem.id === 'oat_tomato_floss_skin'
      ? '#C94D38'
      : '#8F7A6B';

  return (
    <svg
      viewBox="0 0 320 248"
      className={`w-full h-full select-none ${compact ? 'max-h-[200px]' : ''}`}
      role="img"
      aria-label={`3D薄层侧视：${outerItem.shortName}、${middleItem.shortName}、${coreItem.shortName}`}
    >
      <defs>
        <filter id="oatCrepeOrganic" x="-6%" y="-6%" width="112%" height="112%">
          <feTurbulence type="fractalNoise" baseFrequency="0.09" numOctaves="2" seed="11" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.8" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <radialGradient id="thinOuterTop" cx="42%" cy="34%" r="72%">
          <stop offset="0%" stopColor={outerItem.accentColor} />
          <stop offset="70%" stopColor={outerItem.color} />
          <stop offset="100%" stopColor={outerItem.secondaryColor} />
        </radialGradient>
        <radialGradient id="thinMidTop" cx="38%" cy="32%" r="72%">
          <stop offset="0%" stopColor={middleItem.accentColor} />
          <stop offset="68%" stopColor={middleItem.color} />
          <stop offset="100%" stopColor={middleItem.secondaryColor} />
        </radialGradient>
      </defs>

      {/* Soft ground shadow onto the tilted lace plate below */}
      <ellipse
        cx="160"
        cy={onPlate ? '210' : '220'}
        rx={onPlate ? '72' : '64'}
        ry={onPlate ? '17' : '12'}
        fill={isSweet ? 'rgba(130, 74, 102, 0.16)' : 'rgba(62, 128, 126, 0.16)'}
      />

      {/* ====== LAYER 1: WAFER-THIN HAND-PRESSED OAT SHEET (~4.5px edge!) ====== */}
      <g
        key={`3d-outer-${outerItem.id}-${layerVersions.outer}`}
        onClick={() => onTapLayer?.('outer')}
        className={onTapLayer ? 'cursor-pointer animate-layer-bloom' : ''}
      >
        {/* Ultra-thin crinkled pressed oat edge (NOT a thick cake block!) */}
        <path
          d="M80 183C80 201 116 214 160 214C204 214 240 201 240 183V188C240 206 204 219 160 219C116 219 80 206 80 188Z"
          fill={outerItem.secondaryColor}
          filter="url(#oatCrepeOrganic)"
        />
        {/* Organic bumpy hand-flattened thin oat disc top */}
        <ellipse
          cx="160"
          cy="183"
          rx="80"
          ry="28"
          fill="url(#thinOuterTop)"
          stroke={activeLayer === 'outer' ? '#FFFFFF' : outerItem.secondaryColor}
          strokeWidth={activeLayer === 'outer' ? 2.4 : 0.9}
          filter="url(#oatCrepeOrganic)"
        />
        {/* Pressed oat-grain fiber ridges */}
        <path
          d="M100 184C116 170 148 164 180 166M116 196C142 204 182 203 206 194M144 176C166 172 194 176 212 184"
          stroke={outerItem.secondaryColor}
          strokeOpacity="0.26"
          strokeWidth="1.2"
          strokeLinecap="round"
          fill="none"
        />
        {/* Individually pressed toasted oat flakes */}
        {[
          [98, 181, -18], [116, 170, 14], [140, 162, -6], [174, 161, 12],
          [204, 168, 24], [224, 182, -16], [208, 195, 10], [180, 203, -8],
          [144, 203, 18], [112, 196, -22], [128, 182, 8], [190, 186, -14],
        ].map(([fx, fy, fr], idx) => (
          <ellipse
            key={idx}
            cx={fx}
            cy={fy}
            rx="6"
            ry="2.2"
            transform={`rotate(${fr} ${fx} ${fy})`}
            fill={flakeColor}
            fillOpacity="0.58"
            stroke={outerItem.secondaryColor}
            strokeOpacity="0.22"
            strokeWidth="0.5"
          />
        ))}
        {/* Seed / powder texture flecks */}
        {[
          [106, 188], [130, 166], [164, 164], [196, 170],
          [216, 188], [192, 198], [156, 200], [122, 194],
        ].map(([sx, sy], idx) => (
          <circle key={idx} cx={sx} cy={sy} r="1.4" fill={seedColor} opacity="0.6" />
        ))}
        {/* Soft cast shadow from smeared layer hovering above */}
        <ellipse cx="160" cy="183" rx="46" ry="14" fill="rgba(55, 34, 48, 0.14)" />
      </g>

      {/* ====== LAYER 2: THIN HAND-SMEARED SAUCE / YOGURT (~5px wavy edge!) ====== */}
      <g
        key={`3d-mid-${middleItem.id}-${layerVersions.middle}`}
        onClick={() => onTapLayer?.('middle')}
        className={`animate-swirl-drift ${onTapLayer ? 'cursor-pointer' : ''}`}
      >
        {/* Ultra-thin organic spooned rim */}
        <path
          d="M104 131C104 143 129 152 160 152C191 152 216 143 216 131V136C216 148 191 157 160 157C129 157 104 148 104 136Z"
          fill={middleItem.secondaryColor}
          fillOpacity="0.88"
          filter="url(#oatCrepeOrganic)"
        />
        {/* Irregular spoon-smeared soft cream/sauce sheet */}
        <path
          d="M106 130C114 114 148 109 178 113C206 116 218 128 212 138C202 152 166 155 134 150C108 146 101 139 106 130Z"
          fill="url(#thinMidTop)"
          stroke={activeLayer === 'middle' ? '#FFFFFF' : `${middleItem.secondaryColor}77`}
          strokeWidth={activeLayer === 'middle' ? 2.2 : 0.8}
          filter="url(#oatCrepeOrganic)"
        />
        {/* Realistic spoon/spatula streak ridges (no stiff cupcake piping!) */}
        <path
          d="M118 131C136 118 178 117 198 128M124 139C144 146 176 146 196 137"
          stroke={middleItem.accentColor}
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeOpacity="0.72"
          fill="none"
        />
        <path
          d="M132 126C146 122 168 123 184 128"
          stroke={middleItem.secondaryColor}
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeOpacity="0.24"
          fill="none"
        />
        {middleItem.id === 'mid_pork_floss_bed' && (
          <path
            d="M116 132Q132 120 148 131T180 128T204 134M126 141Q144 134 162 142T194 139"
            stroke="#9C602A"
            strokeWidth="1.4"
            strokeLinecap="round"
            fill="none"
            opacity="0.62"
          />
        )}
        {/* Soft ambient shadow from floating core filling */}
        <ellipse cx="160" cy="133" rx="28" ry="8" fill="rgba(55, 34, 48, 0.1)" />
      </g>

      {/* ====== LAYER 3: 3D FLOATING HERO CORE FILLING ====== */}
      <g
        key={`3d-core-${coreItem.id}-${layerVersions.core}`}
        onClick={() => onTapLayer?.('core')}
        className={onTapLayer ? 'cursor-pointer animate-layer-bloom' : ''}
      >
        {render3DCore(coreItem)}
        {activeLayer === 'core' && (
          <ellipse
            cx="160"
            cy="72"
            rx="44"
            ry="27"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.8"
            strokeDasharray="4 4"
            opacity="0.92"
          />
        )}
      </g>

      {/* ====== CRISP INFOGRAPHIC CALLOUT LEADERS WITH TINY WHITE BACKPLATE ====== */}
      <g className="pointer-events-none core-hint">
        <line x1="74" y1="62" x2="116" y2="62" stroke={lineColor} strokeWidth="1.2" />
        <circle cx="116" cy="62" r="2.2" fill={lineColor} />
        <rect x="6" y="45" width="70" height="32" rx="8" fill="rgba(255,255,255,0.82)" />
        <text x="12" y="59" fill={labelColor} fontSize="11" fontWeight="700">
          {coreItem.shortName}
        </text>
        <text x="12" y="71" fill={subColor} fontSize="9" fontWeight="600">
          03 · 约{coreGrams}g
        </text>
      </g>

      <g className="pointer-events-none">
        <line x1="216" y1="132" x2="244" y2="132" stroke={lineColor} strokeWidth="1.2" />
        <circle cx="216" cy="132" r="2.2" fill={lineColor} />
        <rect x="242" y="116" width="72" height="32" rx="8" fill="rgba(255,255,255,0.82)" />
        <text x="248" y="130" fill={labelColor} fontSize="11" fontWeight="700">
          {middleItem.shortName}
        </text>
        <text x="248" y="142" fill={subColor} fontSize="9" fontWeight="600">
          02 · 约{midGrams}g
        </text>
      </g>

      <g className="pointer-events-none">
        <line x1="74" y1="186" x2="90" y2="186" stroke={lineColor} strokeWidth="1.2" />
        <circle cx="90" cy="186" r="2.2" fill={lineColor} />
        <rect x="6" y="170" width="70" height="32" rx="8" fill="rgba(255,255,255,0.86)" />
        <text x="12" y="184" fill={labelColor} fontSize="11" fontWeight="700">
          {outerItem.shortName}
        </text>
        <text x="12" y="196" fill={subColor} fontSize="9" fontWeight="600">
          01 · 约{oatGrams}g
        </text>
      </g>
    </svg>
  );
}
