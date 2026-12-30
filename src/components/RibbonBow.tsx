import { FlavorMode } from '../types';

/**
 * Delicate airy white scalloped eyelet lace trim (broderie anglaise)
 * Adds crisp tactile patisserie luxury along card tops & fridge door edges — zero bows, zero yellow.
 */
export function LaceScallopTrim({
  mode = 'sweet',
  className = '',
}: {
  mode?: FlavorMode;
  className?: string;
}) {
  const edgeTint = mode === 'sweet' ? '#F3C0D5' : '#A6DFDC';
  const eyeletFill = mode === 'sweet' ? '#FCEAF2' : '#E8F7F6';

  return (
    <div
      className={`pointer-events-none w-full overflow-hidden select-none ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 360 16"
        preserveAspectRatio="none"
        className="w-full h-[14px] block"
        fill="none"
      >
        <path
          d="M0 0H360V5C353 5 352 13 345 13C338 13 337 5 330 5C323 5 322 13 315 13C308 13 307 5 300 5C293 5 292 13 285 13C278 13 277 5 270 5C263 5 262 13 255 13C248 13 247 5 240 5C233 5 232 13 225 13C218 13 217 5 210 5C203 5 202 13 195 13C188 13 187 5 180 5C173 5 172 13 165 13C158 13 157 5 150 5C143 5 142 13 135 13C128 13 127 5 120 5C113 5 112 13 105 13C98 13 97 5 90 5C83 5 82 13 75 13C68 13 67 5 60 5C53 5 52 13 45 13C38 13 37 5 30 5C23 5 22 13 15 13C8 13 7 5 0 5Z"
          fill="#FFFFFF"
          fillOpacity="0.95"
        />
        <path
          d="M0 5C7 5 8 13 15 13C22 13 23 5 30 5C37 5 38 13 45 13C52 13 53 5 60 5C67 5 68 13 75 13C82 13 83 5 90 5C97 5 98 13 105 13C112 13 113 5 120 5C127 5 128 13 135 13C142 13 143 5 150 5C157 5 158 13 165 13C172 13 173 5 180 5C187 5 188 13 195 13C202 13 203 5 210 5C217 5 218 13 225 13C232 13 233 5 240 5C247 5 248 13 255 13C262 13 263 5 270 5C277 5 278 13 285 13C292 13 293 5 300 5C307 5 308 13 315 13C322 13 323 5 330 5C337 5 338 13 345 13C352 13 353 5 360 5"
          stroke={edgeTint}
          strokeWidth="1.2"
        />
        {Array.from({ length: 12 }).map((_, i) => (
          <g key={i} transform={`translate(${15 + i * 30}, 8.2)`}>
            <circle r="1.9" fill={eyeletFill} stroke={edgeTint} strokeWidth="0.65" />
            <circle cx="-15" cy="-4.2" r="0.9" fill={edgeTint} opacity="0.65" />
          </g>
        ))}
      </svg>
    </div>
  );
}

/**
 * Delicate circular scalloped lace doily halo resting beneath the revealed oat-ball medallion
 */
export function LaceDoilyRing({
  mode = 'sweet',
  className = '',
}: {
  mode?: FlavorMode;
  className?: string;
}) {
  const strokeColor = mode === 'sweet' ? '#F3C2D6' : '#A9DFDC';
  const eyeletFill = mode === 'sweet' ? '#FDF2F7' : '#EFF9F8';
  const petals = 24;

  return (
    <svg
      viewBox="0 0 220 220"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <circle cx="110" cy="110" r="97" fill="#FFFFFF" fillOpacity="0.92" />
      {Array.from({ length: petals }).map((_, i) => {
        const angle = (i * 360) / petals;
        return (
          <g key={i} transform={`rotate(${angle} 110 110)`}>
            <circle
              cx="110"
              cy="14"
              r="11.5"
              fill="#FFFFFF"
              fillOpacity="0.96"
              stroke={strokeColor}
              strokeWidth="1.1"
            />
            <circle
              cx="110"
              cy="14"
              r="3.2"
              fill={eyeletFill}
              stroke={strokeColor}
              strokeWidth="0.7"
            />
            <circle cx="110" cy="24.5" r="1.2" fill={strokeColor} opacity="0.72" />
          </g>
        );
      })}
      <circle
        cx="110"
        cy="110"
        r="92"
        fill="#FFFFFF"
        stroke={strokeColor}
        strokeWidth="1"
        strokeDasharray="2.5 3"
      />
    </svg>
  );
}

/**
 * Crisp 4-point cool silver-white sparkle star for maximalist sheen accents
 */
export function SilverSparkle({
  size = 16,
  color = '#FFFFFF',
  className = '',
}: {
  size?: number;
  color?: string;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={color}
      className={`select-none pointer-events-none ${className}`}
      aria-hidden="true"
    >
      <path d="M12 1L14.6 9.4L23 12L14.6 14.6L12 23L9.4 14.6L1 12L9.4 9.4L12 1Z" />
    </svg>
  );
}

/**
 * Delicate horizontal pearl-bead garland divider
 */
export function PearlGarland({
  mode = 'sweet',
  className = '',
}: {
  mode?: FlavorMode;
  className?: string;
}) {
  const lineGrad =
    mode === 'sweet'
      ? 'from-transparent via-[#F2B7D0] to-transparent'
      : 'from-transparent via-[#A3DCD9] to-transparent';
  const dotTint =
    mode === 'sweet'
      ? 'border-[#E7BDD0] shadow-[0_1px_3px_rgba(210,120,160,0.28)]'
      : 'border-[#A7DAD7] shadow-[0_1px_3px_rgba(80,174,170,0.28)]';

  return (
    <div
      className={`flex items-center justify-center gap-1.5 ${className}`}
      aria-hidden="true"
    >
      <span className={`h-px flex-1 bg-gradient-to-r ${lineGrad}`} />
      {[4, 5, 7, 5, 4].map((px, i) => (
        <span
          key={i}
          style={{ width: px, height: px }}
          className={`rounded-full bg-gradient-to-br from-white via-[#FBF7FA] to-[#E6EDF4] border ${dotTint} shrink-0`}
        />
      ))}
      <span className={`h-px flex-1 bg-gradient-to-r ${lineGrad}`} />
    </div>
  );
}
