import { FlavorMode } from '../types';

const ASSETS = {
  roseCorner: '/assets/rococo/rose_corner_tl.png',
  roseCrestTop: '/assets/rococo/rose_crest_top.png',
  roseGarlandWide: '/assets/rococo/rose_garland_wide.png',
} as const;

function getPalette(mode: FlavorMode) {
  const isSweet = mode === 'sweet';
  return {
    isSweet,
    main: isSweet ? '#E39AB9' : '#7BC2BE',
    soft: isSweet ? '#F1C6D8' : '#B5DFDD',
    lineClass: isSweet ? 'border-[#ECC0D3]' : 'border-[#A7DAD7]',
    lineSoftClass: isSweet ? 'border-[#F4D9E5]' : 'border-[#CBEAE8]',
    // Gentle cool blush harmony in savory mode so pink roses pair cleanly with mint
    imgFilter: isSweet
      ? 'saturate(1.06) brightness(0.99)'
      : 'saturate(0.72) brightness(1.02) contrast(0.96)',
  };
}

/**
 * Finalized 360° Rose Vine Rococo card frame built from the user's attached
 * pink rose & cool eucalyptus-mint vine elements.
 */
export function RococoCardFrame({
  mode = 'sweet',
  showSideOrnaments = true,
}: {
  mode?: FlavorMode;
  showSideOrnaments?: boolean;
}) {
  const p = getPalette(mode);
  const cornerDims = 'w-[68px] h-[66px] sm:w-[86px] sm:h-[83px]';

  return (
    <div
      className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
      aria-hidden="true"
    >
      {/* Whisper-thin double porcelain border holding all rose clusters in a cohesive 360° ring */}
      <div
        className={`absolute inset-[9px] rounded-[16px] border ${p.lineClass}`}
      />
      <div
        className={`absolute inset-[13px] rounded-[13px] border ${p.lineSoftClass} opacity-80`}
      />

      {/* 4 Symmetrical pink rose & cool eucalyptus-mint vine corners */}
      <img
        src={ASSETS.roseCorner}
        alt=""
        referrerPolicy="no-referrer"
        className={`absolute top-[4px] left-[4px] ${cornerDims} object-contain opacity-90`}
        style={{ filter: p.imgFilter }}
      />
      <img
        src={ASSETS.roseCorner}
        alt=""
        referrerPolicy="no-referrer"
        className={`absolute top-[4px] right-[4px] ${cornerDims} object-contain opacity-90 scale-x-[-1]`}
        style={{ filter: p.imgFilter }}
      />
      <img
        src={ASSETS.roseCorner}
        alt=""
        referrerPolicy="no-referrer"
        className={`absolute bottom-[4px] left-[4px] ${cornerDims} object-contain opacity-90 scale-y-[-1]`}
        style={{ filter: p.imgFilter }}
      />
      <img
        src={ASSETS.roseCorner}
        alt=""
        referrerPolicy="no-referrer"
        className={`absolute bottom-[4px] right-[4px] ${cornerDims} object-contain opacity-90 scale-x-[-1] scale-y-[-1]`}
        style={{ filter: p.imgFilter }}
      />

      {/* Top & bottom centered rose crest dividers */}
      <img
        src={ASSETS.roseCrestTop}
        alt=""
        referrerPolicy="no-referrer"
        className="absolute top-[1px] left-1/2 -translate-x-1/2 w-[112px] sm:w-[138px] h-auto object-contain opacity-92"
        style={{ filter: p.imgFilter }}
      />
      <img
        src={ASSETS.roseGarlandWide}
        alt=""
        referrerPolicy="no-referrer"
        className="absolute bottom-[1px] left-1/2 -translate-x-1/2 w-[118px] sm:w-[144px] h-auto object-contain opacity-92 scale-y-[-1]"
        style={{ filter: p.imgFilter }}
      />

      {/* Small symmetrical rosebud side accents completing all 4 edges */}
      {showSideOrnaments && (
        <>
          <img
            src={ASSETS.roseCrestTop}
            alt=""
            referrerPolicy="no-referrer"
            className="hidden sm:block absolute left-0 top-1/2 w-[88px] h-auto object-contain opacity-65"
            style={{
              filter: p.imgFilter,
              transform: 'translate(-34%, -50%) rotate(-90deg)',
            }}
          />
          <img
            src={ASSETS.roseCrestTop}
            alt=""
            referrerPolicy="no-referrer"
            className="hidden sm:block absolute right-0 top-1/2 w-[88px] h-auto object-contain opacity-65"
            style={{
              filter: p.imgFilter,
              transform: 'translate(34%, -50%) rotate(90deg)',
            }}
          />
        </>
      )}
    </div>
  );
}

/**
 * Matching miniature 360° rose-vine rim for the 12 individual recipe cards in MenuView.
 */
export function RococoTileFrame({ mode = 'sweet' }: { mode?: FlavorMode }) {
  const p = getPalette(mode);
  const imgFilter = p.isSweet
    ? 'saturate(1.04) brightness(0.99)'
    : 'saturate(0.72) brightness(1.02)';

  return (
    <div
      className="pointer-events-none absolute inset-0 z-10 overflow-hidden rounded-[22px]"
      aria-hidden="true"
    >
      <div className={`absolute inset-[6px] rounded-[16px] border ${p.lineClass}`} />
      <img
        src={ASSETS.roseCorner}
        alt=""
        referrerPolicy="no-referrer"
        className="absolute top-[2px] left-[2px] w-11 h-11 object-contain opacity-85"
        style={{ filter: imgFilter }}
      />
      <img
        src={ASSETS.roseCorner}
        alt=""
        referrerPolicy="no-referrer"
        className="absolute top-[2px] right-[2px] w-11 h-11 object-contain opacity-85 scale-x-[-1]"
        style={{ filter: imgFilter }}
      />
      <img
        src={ASSETS.roseCorner}
        alt=""
        referrerPolicy="no-referrer"
        className="absolute bottom-[2px] left-[2px] w-11 h-11 object-contain opacity-85 scale-y-[-1]"
        style={{ filter: imgFilter }}
      />
      <img
        src={ASSETS.roseCorner}
        alt=""
        referrerPolicy="no-referrer"
        className="absolute bottom-[2px] right-[2px] w-11 h-11 object-contain opacity-85 scale-x-[-1] scale-y-[-1]"
        style={{ filter: imgFilter }}
      />
    </div>
  );
}

/**
 * Circular double hairline porcelain plate halo crowned with top & bottom rose crests.
 */
export function RococoPlateHalo({
  mode = 'sweet',
  className = '',
}: {
  mode?: FlavorMode;
  className?: string;
}) {
  const p = getPalette(mode);
  const imgFilter = p.isSweet
    ? 'saturate(1.06) brightness(0.99)'
    : 'saturate(0.72) brightness(1.02)';

  return (
    <div
      className={`pointer-events-none select-none flex items-center justify-center ${className}`}
      aria-hidden="true"
    >
      <div
        className="absolute inset-[7%] rounded-full border bg-white/70 shadow-[0_8px_22px_rgba(176,112,140,0.14)]"
        style={{ borderColor: p.soft }}
      />
      <div
        className="absolute inset-[4%] rounded-full border-[1.25px]"
        style={{ borderColor: p.main }}
      />
      <img
        src={ASSETS.roseCrestTop}
        alt=""
        referrerPolicy="no-referrer"
        className="absolute -top-2 left-1/2 -translate-x-1/2 w-[92px] h-auto object-contain opacity-92"
        style={{ filter: imgFilter }}
      />
      <img
        src={ASSETS.roseCrestTop}
        alt=""
        referrerPolicy="no-referrer"
        className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-[92px] h-auto object-contain opacity-92 scale-y-[-1]"
        style={{ filter: imgFilter }}
      />
    </div>
  );
}
