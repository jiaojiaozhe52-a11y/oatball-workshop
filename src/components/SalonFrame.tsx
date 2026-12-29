import { ReactNode } from 'react';
import { FlavorMode } from '../types';
import { AngelRoseKnife } from './AngelRoseKnife';
import { RococoCardFrame, RococoPlateHalo } from './RococoReliefFrame';

/**
 * Airy frosted pastel porcelain card wrapped in a finalized 360° rose-vine Rococo frame.
 */
export function SalonCard({
  children,
  tone = 'sweet',
  lace = true,
  className = '',
  innerClassName = 'p-5 sm:p-7',
}: {
  children: ReactNode;
  tone?: FlavorMode;
  lace?: boolean;
  className?: string;
  innerClassName?: string;
}) {
  const outerBorder = tone === 'sweet' ? 'border-[#F2C9DA]' : 'border-[#B2E0DD]';
  const shadow =
    tone === 'sweet'
      ? 'shadow-[0_14px_38px_rgba(206,122,160,0.16)]'
      : 'shadow-[0_14px_38px_rgba(88,176,172,0.16)]';

  return (
    <div className={`relative ${className}`}>
      <div
        className={`relative h-full rounded-[24px] bg-white/92 backdrop-blur-[8px] border ${outerBorder} ${shadow} overflow-hidden`}
      >
        {/* Full 360° pink rose & cool eucalyptus-mint vine frame */}
        {lace && <RococoCardFrame mode={tone} />}
        <div className={`relative z-20 h-full flex flex-col ${innerClassName}`}>{children}</div>
      </div>
    </div>
  );
}

/**
 * Crisp snow-white & iridescent pearl-beaded circular photo medallion with optional 360° Rococo porcelain halo
 */
export function CameoFrame({
  children,
  size = 'lg',
  tone = 'sweet',
  slicing = false,
  className = '',
}: {
  children: ReactNode;
  size?: 'lg' | 'md' | 'sm';
  tone?: FlavorMode;
  slicing?: boolean;
  className?: string;
}) {
  const dims =
    size === 'lg'
      ? 'w-[228px] sm:w-[248px] h-[228px] sm:h-[248px]'
      : size === 'md'
      ? 'w-[80px] h-[80px]'
      : 'w-[48px] h-[48px]';

  const pearlRing =
    size === 'sm'
      ? tone === 'sweet'
        ? 'border-[#F5C5D9] border-2 shadow-[0_4px_12px_rgba(216,116,158,0.18)]'
        : 'border-[#AEE2DF] border-2 shadow-[0_4px_12px_rgba(78,176,172,0.18)]'
      : tone === 'sweet'
      ? 'pearl-ring-sweet p-[5px]'
      : 'pearl-ring-savory p-[5px]';

  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      {size === 'lg' && (
        <RococoPlateHalo
          mode={tone}
          className="absolute -inset-5 w-[calc(100%+2.5rem)] h-[calc(100%+2.5rem)] opacity-95"
        />
      )}
      <div
        className={`${dims} relative rounded-full bg-white ${
          size === 'sm' ? 'p-[3px]' : ''
        } ${pearlRing} shrink-0`}
      >
        <div className="relative w-full h-full rounded-full overflow-hidden bg-[#FFF7FA]">
          {children}

          {slicing && (
            <div
              className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center"
              aria-hidden="true"
            >
              <div className="w-[145%] h-[4px] bg-gradient-to-r from-transparent via-white to-transparent shadow-[0_0_16px_5px_rgba(255,255,255,0.95)] animate-seam-flash" />
            </div>
          )}
        </div>

        {slicing && (
          <div
            className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center overflow-visible"
            aria-hidden="true"
          >
            <div className="w-[240px] sm:w-[270px] animate-knife-ceremony">
              <AngelRoseKnife className="w-full h-auto" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function CameoPhoto({
  src,
  alt,
  size = 'lg',
  tone = 'sweet',
  slicing = false,
  imgClassName = '',
  className = '',
}: {
  src: string;
  alt: string;
  size?: 'lg' | 'md' | 'sm';
  tone?: FlavorMode;
  slicing?: boolean;
  imgClassName?: string;
  className?: string;
}) {
  return (
    <CameoFrame size={size} tone={tone} slicing={slicing} className={className}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        className={`w-full h-full object-cover ${imgClassName}`}
      />
    </CameoFrame>
  );
}
