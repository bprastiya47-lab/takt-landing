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
 * Official KLYX Brand Mark:
 * 4 sharp #B8F21D equalizer columns forming the letter K + two-tone X (#FFFFFF + #B8F21D)
 */
export function KlyxLogoMark({ className = 'h-7 w-7', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true" {...props}>
      <rect width="64" height="64" rx="14" fill="#060606" />
      <rect x="1.25" y="1.25" width="61.5" height="61.5" rx="12.75" stroke="#FFFFFF" strokeOpacity="0.12" strokeWidth="1.5" />
      {/* 4 sharp K-equalizer columns */}
      <rect x="12" y="17" width="4.4" height="30" rx="0.8" fill="#B8F21D" />
      <rect x="19" y="27.5" width="4.4" height="9" rx="0.8" fill="#B8F21D" />
      <rect x="25.6" y="22" width="4.4" height="7.5" rx="0.8" fill="#B8F21D" />
      <rect x="25.6" y="34.5" width="4.4" height="7.5" rx="0.8" fill="#B8F21D" />
      <rect x="32.2" y="17" width="4.4" height="7" rx="0.8" fill="#B8F21D" />
      <rect x="32.2" y="40" width="4.4" height="7" rx="0.8" fill="#B8F21D" />
      {/* Two-tone X glyph (#FFFFFF + #B8F21D) */}
      <path d="M40.8 18L53 46" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="square" />
      <path d="M53 18L40.8 46" stroke="#B8F21D" strokeWidth="3.5" strokeLinecap="square" />
    </svg>
  );
}

/**
 * Official KLYX Inline Wordmark: 4 K-equalizer bars + crisp K L Y + two-tone X
 */
export function KlyxWordmark({ className = 'h-5 w-auto', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 132 32" fill="none" className={className} aria-hidden="true" {...props}>
      {/* 4 sharp K-equalizer columns */}
      <rect x="0" y="5" width="3.5" height="22" rx="0.6" fill="#B8F21D" />
      <rect x="5.5" y="12.5" width="3.5" height="7" rx="0.6" fill="#B8F21D" />
      <rect x="11" y="8.5" width="3.5" height="5.5" rx="0.6" fill="#B8F21D" />
      <rect x="11" y="18" width="3.5" height="5.5" rx="0.6" fill="#B8F21D" />
      <rect x="16.5" y="5" width="3.5" height="5" rx="0.6" fill="#B8F21D" />
      <rect x="16.5" y="22" width="3.5" height="5" rx="0.6" fill="#B8F21D" />

      {/* Crisp geometric K */}
      <path d="M31 6V26M44.5 6L33.5 16L45 26" stroke="#F5F5F7" strokeWidth="2.8" strokeLinecap="square" strokeLinejoin="miter" />
      {/* Crisp geometric L */}
      <path d="M54 6V26H66.5" stroke="#F5F5F7" strokeWidth="2.8" strokeLinecap="square" strokeLinejoin="miter" />
      {/* Crisp geometric Y */}
      <path d="M74 6L82.5 16.8L91 6M82.5 16.8V26" stroke="#F5F5F7" strokeWidth="2.8" strokeLinecap="square" strokeLinejoin="miter" />
      {/* Two-tone X (#FFFFFF + #B8F21D) */}
      <path d="M101.5 6.5L118.5 25.5" stroke="#FFFFFF" strokeWidth="3.1" strokeLinecap="square" />
      <path d="M118.5 6.5L101.5 25.5" stroke="#B8F21D" strokeWidth="3.1" strokeLinecap="square" />
    </svg>
  );
}

/**
 * Standalone Two-tone X Glyph for Intro Phase 1 & 2
 */
export function KlyxXGlyph({ className = 'h-12 w-12', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true" {...props}>
      <path d="M7 7L33 33" stroke="#FFFFFF" strokeWidth="4.6" strokeLinecap="square" />
      <path d="M33 7L7 33" stroke="#B8F21D" strokeWidth="4.6" strokeLinecap="square" />
    </svg>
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
      <circle cx="5" cy="13" r="2" fill="#000000" />
      <circle cx="12" cy="9" r="2" fill="#000000" />
      <circle cx="19" cy="15" r="2" fill="#000000" />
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
