import type { Dictionary } from './types';

export const en: Dictionary = {
  meta: {
    title: 'ReFourX v12.1 — Any music. Free. On every device.',
    description:
      'ReFourX v12.1 (formerly TAKT & KLYX) is a cross-platform music player with on-device Voice Assistant "X", Audio Vibe Lab, 10-band DSP, 400% Volume Booster, ReFourX Cam & Studio, and Full Guest Mode.',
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
    text: 'TAKT & KLYX are now officially ReFourX v12.1. Your existing playlists, history, & offline tracks stay safe when you update.',
    cta: 'Learn about migration',
  },
  preloader: {
    caption: 'TAKT / KLYX → ReFourX',
    skipHint: 'Tap anywhere to skip',
  },
  hero: {
    brandTitle: 'ReFourX',
    tagline: 'Any music. Free. On every device.',
    strip: [
      { id: 'mobile', label: 'ReFourX Mobile', isNew: true, targetSlide: 'mobile' },
      { id: 'desktop', label: 'ReFourX Desktop', isNew: true, targetSlide: 'desktop' },
      {
        id: 'voice-x',
        label: 'Voice Assistant X',
        isNew: true,
        targetSection: '#ecosystem',
        targetEcosystemIndex: 0,
      },
      { id: 'cam', label: 'ReFourX Cam & Studio', targetSlide: 'cam' },
      {
        id: 'vibe-dsp',
        label: 'Audio Vibe Lab & DSP',
        targetSection: '#ecosystem',
        targetEcosystemIndex: 1,
      },
      { id: 'web', label: 'Web / iPhone', targetSection: '#download' },
    ],
    slides: [
      {
        id: 'mobile',
        device: 'phone',
        screenVariant: 'player',
        backdropWord: 'REFOURX',
        title: 'ReFourX Mobile',
        subtitle:
          'Standalone On-Device APK with screen-off Voice Assistant "X" and Audio Vibe Lab.',
        primaryCta: 'Download v12.1',
        secondaryCta: 'Open Web App',
      },
      {
        id: 'desktop',
        device: 'laptop',
        screenVariant: 'desktop',
        backdropWord: 'V12.1',
        title: 'ReFourX Desktop',
        subtitle:
          'Precision widescreen Windows audio with 10-band DSP, Vibe Lab, and 400% Volume Booster.',
        primaryCta: 'Download v12.1',
        secondaryCta: 'Open Web App',
      },
      {
        id: 'cam',
        device: 'phone',
        screenVariant: 'cam',
        backdropWord: 'STUDIO',
        title: 'ReFourX Cam & Studio',
        subtitle: '12 calibrated film filters, lyric video studio, and Lyric Quote Card creator.',
        primaryCta: 'Download v12.1',
        secondaryCta: 'Open Web App',
      },
    ],
    dragHint: 'Drag 3D hardware to rotate',
    pauseLabel: 'Pause slideshow',
    playLabel: 'Resume slideshow',
    slideAria: 'Show slide',
    webglFallbackNote: 'ReFourX v12.1 Hardware Preview',
  },
  download: {
    title: 'Explore the lineup.',
    subtitle: 'One music catalog. Three official platforms. Free without ads.',
    latestLabel: 'Latest release',
    recommended: 'Recommended for your device',
    loadingSize: 'Checking release...',
    versionFallback: 'Release v12.1 · GitHub',
    shaShow: 'Verify SHA-256',
    shaHide: 'Hide SHA-256',
    shaCopy: 'Copy',
    shaCopied: 'Copied',
    shaFallback: 'SHA-256 checksums are published on the GitHub Release page.',
    shaOpenRelease: 'Open release notes',
    cards: {
      android: {
        name: 'ReFourX Android',
        tagline:
          'Standalone On-Device APK: direct on-device search & lyrics, Native Google Sign-In without leaving to Chrome, and screen-off Voice Assistant "X".',
        format: 'APK · Android 8.0+',
        cta: 'Download APK',
        meta: [
          'Standalone On-Device APK (direct search & lyrics)',
          'Native Google Sign-In without switching to Chrome',
          'Screen-off standby Voice Assistant "X"',
          'Upgrades TAKT / KLYX in-place automatically',
        ],
      },
      windows: {
        name: 'ReFourX Desktop',
        tagline:
          'Lightweight .exe installer with auto-update, full 10-Band DSP, real-time Audio Vibe Lab, and 400% Volume Booster.',
        format: 'Installer .exe · Windows 10/11',
        cta: 'Download for Windows',
        meta: [
          'Lightweight .exe installer with auto-update',
          '10-Band DSP & real-time Audio Vibe Lab',
          '400% Volume Booster with soft limiter',
        ],
      },
      web: {
        name: 'ReFourX Web App',
        tagline:
          'Launch instantly on iPhone, iPad, Mac, or any browser at refourx.vercel.app with Full Guest Mode and zero mandatory sign-up.',
        format: 'PWA · refourx.vercel.app',
        cta: 'Open Web App',
        iosGuideCta: 'iPhone Guide (Safari)',
        meta: [
          'Add to iOS Safari Home Screen',
          'Full Guest Mode with no mandatory account',
          'Instant playback in any modern browser',
        ],
      },
    },
    verificationNote:
      'All installers are published directly from official GitHub Releases with zero third-party wrappers. On Windows SmartScreen or Android, verify the SHA-256 checksum before allowing installation.',
    releasesLink: 'View all releases on GitHub',
    iosModal: {
      eyebrow: 'iPhone & iPad · Safari Web App',
      title: 'Add ReFourX to your Home Screen.',
      subtext:
        'ReFourX Web App runs full-screen like a native app on iOS with Full Guest Mode—no App Store and no mandatory sign-up.',
      close: 'Close guide',
      openWebApp: 'Open refourx.vercel.app',
      steps: [
        {
          num: '01',
          title: 'Open in Safari',
          desc: 'Visit refourx.vercel.app using Safari on your iPhone or iPad.',
        },
        {
          num: '02',
          title: 'Tap the Share button',
          desc: 'Select the square icon with an upward arrow in the Safari bottom bar.',
        },
        {
          num: '03',
          title: 'Add to Home Screen',
          desc: 'Tap "Add to Home Screen" and confirm to install the full-screen ReFourX icon.',
        },
      ],
    },
  },
  ecosystem: {
    title: 'Engineered as one instrument.',
    subtitle:
      'Hands-free voice, real-time sound shaping, visual studio tools, and seamless migration in v12.1.',
    items: [
      {
        id: 'voice-x',
        title: 'Voice Assistant "X" (Hands-Free & Screen-Off)',
        summary: 'Voice-controlled playback and a 100% on-device conversational companion.',
        detail:
          'Say "Hai X" or "Hello X" even while your screen is locked to play tracks, control transport, switch vibes, or have a casual conversation—running 100% on-device with zero cloud dependency.',
        specs: ['"Hai X" / "Hello X" Wake Word', 'Screen-Off Standby', '100% On-Device'],
      },
      {
        id: 'vibe-dsp',
        title: 'Audio Vibe Lab, A-B Loop & 10-Band DSP',
        summary: 'Real-time vibe presets, precision speed control, and 400% Volume Booster.',
        detail:
          'Transform any song live with Slowed + Reverb, Nightcore, or 8D Spatial presets, dial in exact playback speed, lock favorite sections with A-B Loop, sculpt 10 parametric bands (32 Hz–16 kHz), and boost output up to 400% safely.',
        specs: ['Slowed + Reverb · Nightcore · 8D', 'A-B Loop & Speed', '10-Band DSP · 400% Boost'],
      },
      {
        id: 'cam-studio',
        title: 'ReFourX Cam, Studio & Lyric Cards',
        summary: '12 calibrated film filters, lyric video studio, and share-ready posters.',
        detail:
          'Capture moments through ReFourX Cam with 12 calibrated film profiles, compose kinetic lyric videos inside ReFourX Studio, and generate crisp Lyric Quote Card posters ready to share in a single tap.',
        specs: ['12 Film Filters', 'Lyric Video Studio', 'Lyric Quote Card Generator'],
      },
      {
        id: 'festive-guest',
        title: 'Live Festive Themes & Full Guest Mode',
        summary: 'Automatic seasonal animations paired with zero login walls.',
        detail:
          'ReFourX adapts to seasonal moments with interactive festive themes—Christmas, New Year, Ramadan, Lunar New Year, and more—alongside Full Guest Mode so you can press play immediately with no account required.',
        specs: ['Christmas · New Year · Ramadan · Lunar', 'Full Guest Mode', 'No Login Wall'],
      },
      {
        id: 'migration',
        title: 'TAKT / KLYX → ReFourX Transition',
        summary: 'Seamless in-place upgrade without losing a single track.',
        detail:
          'ReFourX v12.1 preserves the identical internal package ID (id.my.ohternyatapedia.takt). Simply install the v12.1 release—every playlist, listening history, EQ preset, and offline track from TAKT or KLYX migrates automatically with zero data loss.',
        specs: ['id.my.ohternyatapedia.takt', 'Auto Local Data Migration', 'Zero Data Loss'],
      },
    ],
    stageCaptions: {
      voice: 'Voice Assistant "X" · Screen-Off Standby & 100% On-Device',
      dsp: 'Audio Vibe Lab · A-B Loop · 10-Band DSP · 400% Boost',
      cam: 'ReFourX Cam & Studio · 12 Film Filters · Lyric Quote Card',
      guest: 'Live Festive Themes & Full Guest Mode',
      migration: 'In-Place Migration TAKT / KLYX → ReFourX v12.1',
    },
  },
  footer: {
    footnotes: [
      '1. ReFourX v12.1 is the official evolution of TAKT and KLYX. Updates preserve the identical internal package ID (id.my.ohternyatapedia.takt) so existing playlists, history, and offline caches remain untouched.',
      '2. APK/Windows download URLs, file sizes, and SHA-256 digests are fetched automatically from official GitHub Releases at bprastiya47-lab/klyx-music.',
      '3. For iPhone, iPad, and desktop browsers, ReFourX runs as a full-screen Progressive Web App at refourx.vercel.app.',
    ],
    columns: {
      platform: {
        title: 'Platforms',
        android: 'ReFourX Android (APK)',
        windows: 'ReFourX Desktop (Windows)',
        web: 'ReFourX Web App',
        iphoneGuide: 'iPhone Safari Guide',
      },
      ecosystem: {
        title: 'v12.1 Ecosystem',
        voice: 'Voice Assistant "X"',
        vibeLab: 'Audio Vibe Lab & DSP',
        cam: 'ReFourX Cam & Studio',
        festive: 'Festive Themes & Guest Mode',
      },
      trust: {
        title: 'Releases & Trust',
        releases: 'GitHub Releases',
        migration: 'TAKT / KLYX → ReFourX',
        issues: 'Report an Issue',
        source: 'Official Repository',
      },
    },
    copyright: '© 2026 OHTERNYATAPEDIA · ReFourX',
  },
};
