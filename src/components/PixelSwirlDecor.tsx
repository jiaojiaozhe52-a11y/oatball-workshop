import { FlavorMode } from '../types';

/**
 * Pixel-art spiral curl borrowed faithfully from user's pink/mint striped wallpapers.
 * Floats slightly above card edges (pointer-events-none) so the background art leaps into the UI.
 */
export function PixelSwirl({
  color,
  className = '',
}: {
  color: string;
  className?: string;
}) {
  // 14x10 pixel spiral matrix evoking the dreamy pixel curl motif
  const pixels: [number, number][] = [
    [1, 1], [2, 1], [3, 1], [4, 1],
    [0, 2], [5, 2],
    [0, 3], [5, 3], [6, 3], [7, 3],
    [1, 4], [2, 4], [3, 4], [7, 4], [8, 4], [9, 4],
    [3, 5], [10, 5], [11, 5],
    [8, 6], [9, 6], [12, 6],
    [7, 7], [10, 7], [12, 7],
    [7, 8], [11, 8],
    [8, 9], [9, 9], [10, 9],
  ];

  return (
    <svg
      width="56"
      height="42"
      viewBox="0 0 14 11"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {pixels.map(([x, y], i) => (
        <rect
          key={i}
          x={x}
          y={y}
          width="0.86"
          height="0.86"
          rx="0.14"
          fill={color}
        />
      ))}
    </svg>
  );
}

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

/**
 * Floating decorative pixel swirls & stars meant to sit overlapping card borders
 */
export function CardCornerDecor({
  mode,
  variant = 'left',
}: {
  mode: FlavorMode;
  variant?: 'left' | 'right';
}) {
  const swirlColor = mode === 'sweet' ? '#95DCD8' : '#F4B0CD';
  const starMain = mode === 'sweet' ? '#F6B1CE' : '#F5ABC9';
  const starSub = mode === 'sweet' ? '#9AE0DC' : '#96DDD9';

  if (variant === 'left') {
    return (
      <>
        <PixelSwirl
          color={swirlColor}
          className="pointer-events-none absolute -top-3.5 -left-3 z-20 opacity-95 rotate-[-8deg] animate-swirl-drift"
        />
        <PastelStar
          color={starMain}
          size={20}
          className="pointer-events-none absolute -bottom-2.5 left-4 z-20 rotate-[-12deg]"
        />
        <PastelStar
          color={starSub}
          size={11}
          className="pointer-events-none absolute top-4 -right-2 z-20"
        />
      </>
    );
  }

  return (
    <>
      <PixelSwirl
        color={swirlColor}
        className="pointer-events-none absolute -bottom-3 -right-2.5 z-20 opacity-95 scale-x-[-1] rotate-[10deg] animate-swirl-drift"
      />
      <PastelStar
        color={starMain}
        size={18}
        className="pointer-events-none absolute -top-2.5 right-6 z-20 rotate-[14deg]"
      />
      <PastelStar
        color={starSub}
        size={12}
        className="pointer-events-none absolute bottom-10 -left-2 z-20"
      />
    </>
  );
}
