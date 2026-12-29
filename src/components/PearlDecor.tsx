import {FlavorMode} from '../types'
export function PastelStar({
  color,
  size = 18,
  className = '',
}: {
  color: string;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={color}
      className={className}
      aria-hidden="true"
    >
      <path d="M12 1.8L14.9 8.6L22.2 9.2L16.6 14L18.3 21.2L12 17.3L5.7 21.2L7.4 14L1.8 9.2L9.1 8.6L12 1.8Z" />
    </svg>
  );
}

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
