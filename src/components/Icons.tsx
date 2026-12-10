import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement>;

const baseProps: IconProps = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
};

/**
 * Official ReFourX Brand Tile Mark:
 * Matte Obsidian (#0B0F0C) tile with sharp two-tone geometric X (#F4F7F4 + #C4F135) and #0B0F0C intersection cutout
 */
export function RefourxLogoMark({ className = 'h-7 w-7', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true" {...props}>
      <rect width="64" height="64" rx="15" fill="#0B0F0C" />
      <rect
        x="1.25"
        y="1.25"
        width="61.5"
        height="61.5"
        rx="13.75"
        stroke="#F4F7F4"
        strokeOpacity="0.14"
        strokeWidth="1.5"
      />
      <polygon points="15,14 24.5,14 49,50 39.5,50" fill="#F4F7F4" />
      <polygon points="41.5,14 52,14 22.5,50 12,50" fill="#0B0F0C" />
      <polygon points="39.5,14 49,14 24.5,50 15,50" fill="#C4F135" />
    </svg>
  );
}

/**
 * Standalone Sharp Two-Tone Geometric X Glyph (#F4F7F4 + #C4F135 with #0B0F0C intersection cutout)
 */
export function RefourxXGlyph({ className = 'h-10 w-10', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true" {...props}>
      <polygon points="4.5,4 13.5,4 35.5,36 26.5,36" fill="#F4F7F4" />
      <polygon points="28.5,4 38.2,4 11.5,36 1.8,36" fill="#0B0F0C" />
      <polygon points="26.5,4 35.5,4 13.5,36 4.5,36" fill="#C4F135" />
    </svg>
  );
}

/**
 * Official ReFourX Inline Wordmark: Crisp ReFour + signature two-tone geometric X
 */
export function RefourxWordmark({
  className = '',
  size = 'md',
}: {
  className?: string;
  size?: 'sm' | 'md';
}) {
  const isSmall = size === 'sm';
  return (
    <span
      className={`inline-flex items-center select-none whitespace-nowrap ${
        isSmall ? 'gap-[1px]' : 'gap-[2px]'
      } ${className}`}
    >
      <span
        className={`font-extrabold leading-none tracking-[-0.045em] text-[#F4F7F4] ${
          isSmall ? 'text-[16px]' : 'text-[19px] sm:text-[20px]'
        }`}
      >
        ReFour
      </span>
      <RefourxXGlyph
        className={isSmall ? 'h-[15px] w-[15px] translate-y-[0.5px]' : 'h-[18px] w-[18px] translate-y-[0.5px] sm:h-[19px] sm:w-[19px]'}
      />
    </span>
  );
}

export function IconDownload(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...baseProps} {...props}>
      <path d="M12 4v11" />
      <path d="m7.5 11.5 4.5 4.5 4.5-4.5" />
      <path d="M5 19.5h14" />
    </svg>
  );
}

export function IconPlay(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M7.5 5.25 18.75 12 7.5 18.75V5.25Z" />
    </svg>
  );
}

export function IconPause(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <rect x="6.5" y="5.5" width="3.75" height="13" rx="1" />
      <rect x="13.75" y="5.5" width="3.75" height="13" rx="1" />
    </svg>
  );
}

export function IconArrowUpRight(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...baseProps} {...props}>
      <path d="M7 17 17 7" />
      <path d="M8.5 7H17v8.5" />
    </svg>
  );
}

export function IconChevronDown(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...baseProps} {...props}>
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export function IconChevronRight(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...baseProps} {...props}>
      <path d="m9 6 6 6-6 6" />
    </svg>
  );
}

export function IconMenu(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...baseProps} {...props}>
      <path d="M4 8.5h16" />
      <path d="M4 15.5h16" />
    </svg>
  );
}

export function IconClose(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...baseProps} {...props}>
      <path d="M6 6l12 12" />
      <path d="M18 6 6 18" />
    </svg>
  );
}

export function IconPlus(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...baseProps} {...props}>
      <path d="M12 5v14" />
      <path d="M5 12h14" />
    </svg>
  );
}

export function IconPhone(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...baseProps} {...props}>
      <rect x="6.5" y="2.75" width="11" height="18.5" rx="2.5" />
      <path d="M10.5 5.75h3" />
    </svg>
  );
}

export function IconLaptop(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...baseProps} {...props}>
      <rect x="4" y="4.5" width="16" height="11" rx="1.75" />
      <path d="M2.25 18.5h19.5" />
    </svg>
  );
}

export function IconVoiceWave(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...baseProps} {...props}>
      <path d="M4 10v4" />
      <path d="M8 7v10" />
      <path d="M12 4.5v15" />
      <path d="M16 7.5v9" />
      <path d="M20 10.5v3" />
    </svg>
  );
}

export function IconCamera(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...baseProps} {...props}>
      <path d="M4.5 8.5A2 2 0 0 1 6.5 6.5h2l1.2-1.8a1.5 1.5 0 0 1 1.25-.7h2.1a1.5 1.5 0 0 1 1.25.7l1.2 1.8h2a2 2 0 0 1 2 2v8.5a2 2 0 0 1-2 2h-11a2 2 0 0 1-2-2V8.5Z" />
      <circle cx="12" cy="12.75" r="3" />
    </svg>
  );
}

export function IconVolumeBoost(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...baseProps} {...props}>
      <path d="M4.5 10v4h3.25L12 17.75V6.25L7.75 10H4.5Z" />
      <path d="M15.5 9.25a4 4 0 0 1 0 5.5" />
      <path d="M18.25 6.75a7.5 7.5 0 0 1 0 10.5" />
    </svg>
  );
}

export function IconSliders(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...baseProps} {...props}>
      <path d="M5 19V5" />
      <path d="M12 19V5" />
      <path d="M19 19V5" />
      <circle cx="5" cy="13" r="2" fill="#0B0F0C" />
      <circle cx="12" cy="9" r="2" fill="#0B0F0C" />
      <circle cx="19" cy="15" r="2" fill="#0B0F0C" />
    </svg>
  );
}

export function IconGlobe(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...baseProps} {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M3.75 12h16.5" />
      <path d="M12 3.5a13 13 0 0 1 0 17" />
      <path d="M12 3.5a13 13 0 0 0 0 17" />
    </svg>
  );
}

export function IconAndroid(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...baseProps} {...props}>
      <path d="M5 14a7 7 0 0 1 14 0v2.5a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 16.5V14Z" />
      <path d="M8.5 7.5 6.8 5" />
      <path d="M15.5 7.5 17.2 5" />
      <circle cx="9.5" cy="12.5" r="0.6" fill="currentColor" />
      <circle cx="14.5" cy="12.5" r="0.6" fill="currentColor" />
    </svg>
  );
}

export function IconWindows(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...baseProps} {...props}>
      <rect x="4" y="4.5" width="7" height="7" rx="1" />
      <rect x="13" y="4.5" width="7" height="7" rx="1" />
      <rect x="4" y="13.5" width="7" height="7" rx="1" />
      <rect x="13" y="13.5" width="7" height="7" rx="1" />
    </svg>
  );
}

export function IconShareIos(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...baseProps} {...props}>
      <path d="M12 4v10" />
      <path d="m8.5 7.5 3.5-3.5 3.5 3.5" />
      <path d="M6 12v6.5A1.5 1.5 0 0 0 7.5 20h9a1.5 1.5 0 0 0 1.5-1.5V12" />
    </svg>
  );
}

export function IconCopy(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...baseProps} {...props}>
      <rect x="9" y="9" width="10.5" height="10.5" rx="2" />
      <path d="M5.5 15H5a1.5 1.5 0 0 1-1.5-1.5V5A1.5 1.5 0 0 1 5 3.5h8.5A1.5 1.5 0 0 1 15 5v.5" />
    </svg>
  );
}

export function IconCheck(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...baseProps} {...props}>
      <path d="m5.5 12.5 4.25 4.25 8.75-9.25" />
    </svg>
  );
}
