import type { Dictionary } from './types';

export const en: Dictionary = {
  meta: {
    title: 'KLYX Music v7.0 — Any music. Free. On every device.',
    description:
      'KLYX Music v7.0 (formerly TAKT) is a cross-platform music player featuring a 10-band DSP, 400% Volume Booster, KLYX Cam 12 Filters, KLYX Studio, and Full Guest Mode.',
  },
  skipLink: 'Skip to main content',
  nav: {
    overview: 'Overview',
    lineup: 'Lineup',
    ecosystem: 'Ecosystem',
    webApp: 'Web App',
    replayIntro: 'Intro',
    download: 'Download',
    menuOpen: 'Open navigation menu',
    menuClose: 'Close navigation menu',
  },
  rebrandRibbon: {
    text: 'TAKT is now officially KLYX v7.0. All your existing playlists and offline tracks stay safe when you update.',
    cta: 'Learn about migration',
  },
  preloader: {
    caption: 'TAKT → KLYX',
    skipHint: 'Tap anywhere to skip',
  },
  hero: {
    brandTitle: 'KLYX',
    tagline: 'Any music. Free. On every device.',
    strip: [
      { id: 'mobile', label: 'KLYX Mobile', isNew: true, targetSlide: 'mobile' },
      { id: 'desktop', label: 'KLYX Desktop', isNew: true, targetSlide: 'desktop' },
      { id: 'cam', label: 'KLYX Cam', targetSlide: 'cam' },
      { id: 'booster', label: 'Volume Booster', targetSection: '#ecosystem', targetEcosystemIndex: 1 },
      { id: 'studio', label: 'KLYX Studio', targetSection: '#ecosystem', targetEcosystemIndex: 2 },
      { id: 'web', label: 'Web / iPhone', targetSection: '#download' },
    ],
    slides: [
      {
        id: 'mobile',
        device: 'phone',
        screenVariant: 'player',
        backdropWord: 'KLYX',
        title: 'KLYX Mobile',
        subtitle: 'Titanium-grade music player with 10-band DSP and offline deck.',
        primaryCta: 'Download',
        secondaryCta: 'Open Web App',
      },
      {
        id: 'desktop',
        device: 'laptop',
        screenVariant: 'desktop',
        backdropWord: 'PRO',
        title: 'KLYX Desktop',
        subtitle: 'Precision widescreen audio for Windows without latency.',
        primaryCta: 'Download',
        secondaryCta: 'Open Web App',
      },
      {
        id: 'cam',
        device: 'phone',
        screenVariant: 'cam',
        backdropWord: 'CAM',
        title: 'KLYX Cam & Studio',
        subtitle: '12 calibrated film filters. Up to 400% Volume Booster.',
        primaryCta: 'Download',
        secondaryCta: 'Open Web App',
      },
    ],
    dragHint: 'Drag 3D hardware to rotate',
    pauseLabel: 'Pause slideshow',
    playLabel: 'Resume slideshow',
    slideAria: 'Show slide',
    webglFallbackNote: 'KLYX v7.0 Hardware Preview',
  },
  download: {
    title: 'Explore the lineup.',
    subtitle: 'One music catalog. Three official platforms. Free without ads.',
    latestLabel: 'Latest release',
    recommended: 'Recommended for your device',
    loadingSize: 'Checking release...',
    versionFallback: 'Release v7.0 · GitHub',
    shaShow: 'Verify SHA-256',
    shaHide: 'Hide SHA-256',
    shaCopy: 'Copy',
    shaCopied: 'Copied',
    shaFallback: 'SHA-256 checksums are listed on GitHub Releases.',
    cards: {
      android: {
        name: 'KLYX Android',
        tagline: 'Direct APK install with background playback, 10-band DSP, and KLYX Cam.',
        format: 'APK · Android 8.0+',
        cta: 'Download APK',
        meta: ['Upgrades TAKT in-place automatically', 'Offline Deck & Guest Mode'],
      },
      windows: {
        name: 'KLYX Desktop',
        tagline: 'Lightweight Windows desktop app with full equalizer controls and 400% Volume Booster.',
        format: 'Installer .exe · Windows 10/11',
        cta: 'Download for Windows',
        meta: ['Low-latency desktop audio', 'Local library sync'],
      },
      web: {
        name: 'KLYX Web App',
        tagline: 'Launch instantly on iPhone, iPad, Mac, or any browser with zero installation.',
        format: 'PWA · klyxmusic.vercel.app',
        cta: 'Open Web App',
        iosGuideCta: 'iPhone Guide (Safari)',
        meta: ['Add to iOS Home Screen', 'No mandatory account'],
      },
    },
    verificationNote:
      'All installers are published directly from official GitHub Releases with zero third-party wrappers. On Windows SmartScreen or Android, verify the SHA-256 checksum before allowing installation.',
    releasesLink: 'View all releases on GitHub',
    iosModal: {
      eyebrow: 'iPhone & iPad · Safari Web App',
      title: 'Add KLYX to your Home Screen.',
      subtext:
        'KLYX Web App runs full-screen like a native app on iOS with no App Store required.',
      close: 'Close guide',
      openWebApp: 'Open klyxmusic.vercel.app',
      steps: [
        {
          num: '01',
          title: 'Open in Safari',
          desc: 'Visit klyxmusic.vercel.app using Safari on your iPhone or iPad.',
        },
        {
          num: '02',
          title: 'Tap the Share button',
          desc: 'Select the square icon with an upward arrow in the Safari bottom bar.',
        },
        {
          num: '03',
          title: 'Add to Home Screen',
          desc: 'Tap "Add to Home Screen" and confirm to install the full-screen KLYX icon.',
        },
      ],
    },
  },
  ecosystem: {
    title: 'Significant others.',
    subtitle: 'Engineered so your audio, camera, and library move as one.',
    items: [
      {
        id: 'mobile-desktop',
        title: 'Mobile & Desktop',
        summary: 'One precision dark interface from your pocket to your desk.',
        detail:
          'Across Android, Windows Desktop, and the iPhone Web App, KLYX v7.0 delivers instant transport controls, gapless queues, and unified multi-source discovery.',
        specs: ['Android APK', 'Windows .exe', 'iOS Web App'],
      },
      {
        id: 'volume-dsp',
        title: '400% Volume Booster & 10-Band DSP',
        summary: 'Studio frequency shaping with a clean dynamic headroom limiter.',
        detail:
          'Sculpt 10 bands from 32 Hz to 16 kHz with surgical precision. Volume Booster pushes output up to 400% for quiet recordings or laptop speakers while protecting peaks from clipping.',
        specs: ['10-Band Parametric DSP', 'Up to 400% Gain', 'Soft Limiter'],
      },
      {
        id: 'cam-studio',
        title: 'KLYX Cam 12 Filters & KLYX Studio',
        summary: 'Capture listening moments with 12 film profiles and an acoustic suite.',
        detail:
          'KLYX Cam brings 12 calibrated color profiles—from crisp monochrome to nocturnal cinema—paired with KLYX Studio to refine sound dynamics and personal presets.',
        specs: ['12 Film Filters', 'KLYX Studio', 'Instant Export'],
      },
      {
        id: 'guest-mode',
        title: 'Full Guest Mode',
        summary: 'Press play from the very first second with no login wall.',
        detail:
          'Zero mandatory sign-ups. Full Guest Mode unlocks search, local playlists, the 10-band DSP, and offline storage directly on your device.',
        specs: ['No Login Wall', 'Local Library', 'Private by Default'],
      },
      {
        id: 'takt-migration',
        title: 'TAKT → KLYX Transition',
        summary: 'Seamless in-place update without losing a single track.',
        detail:
          'KLYX v7.0 keeps the exact same internal package ID as TAKT. Simply install the v7.0 release—every playlist, listening history, EQ preset, and offline track carries over intact.',
        specs: ['Identical Package ID', 'Playlists Intact', 'Zero Data Loss'],
      },
    ],
    stageCaptions: {
      sync: 'Unified across every KLYX v7.0 surface',
      dsp: '10-Band DSP Curve · Dynamic Limiter Active',
      cam: 'KLYX Cam · 12 Calibrated Film Profiles',
      guest: 'Full Guest Mode · Instant Local Playback',
      migration: 'In-Place Migration TAKT → KLYX v7.0',
    },
  },
  footer: {
    footnotes: [
      '1. KLYX Music v7.0 is the official evolution of TAKT. Updates preserve the identical internal package ID so existing playlists and offline caches remain untouched.',
      '2. File sizes and SHA-256 digests on download cards are fetched directly from official GitHub Releases at bprastiya47-lab/klyx-music.',
      '3. For iPhone and iPad users, KLYX runs as a full-screen Safari Progressive Web App at klyxmusic.vercel.app.',
    ],
    columns: {
      platform: {
        title: 'Platforms',
        android: 'KLYX Android (APK)',
        windows: 'KLYX Desktop (Windows)',
        web: 'KLYX Web App',
        iphoneGuide: 'iPhone Safari Guide',
      },
      ecosystem: {
        title: 'Ecosystem',
        mobile: 'KLYX Mobile',
        desktop: 'KLYX Desktop',
        cam: 'KLYX Cam 12 Filters',
        studio: 'KLYX Studio & DSP',
      },
      trust: {
        title: 'Releases & Trust',
        releases: 'GitHub Releases',
        migration: 'TAKT → KLYX Migration',
        issues: 'Report an Issue',
        source: 'Official Repository',
      },
    },
    copyright: '© 2026 OHTERNYATAPEDIA · KLYX Music',
  },
};
