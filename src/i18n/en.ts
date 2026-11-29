import type { Dictionary } from './types';

export const en: Dictionary = {
  meta: {
    title: 'TAKT — Every song in the world, without waiting.',
    description:
      'Multi-source music player with instant pre-loading, TAKT Listen, 5-band Equalizer, Offline Deck, and Music Psychology Engine for Android, Windows, and Web App.',
  },
  skipLink: 'Skip to main content',
  nav: {
    about: 'About',
    features: 'Features',
    download: 'Download',
    faq: 'FAQ',
    cta: 'Download',
    menuOpen: 'Open navigation menu',
    menuClose: 'Close navigation menu',
    switchLang: 'Switch language to Indonesian',
  },
  cursor: {
    download: 'Get',
    play: 'Play',
    stop: 'Stop',
    explore: 'Drag',
    open: 'Open',
  },
  hero: {
    eyebrow: 'AUDIO CONTROL ROOM · MULTI-SOURCE',
    line1: 'Every song on earth,',
    line2Accent: 'without',
    line2Rest: 'waiting.',
    subtext:
      'A multi-source music player — from studio releases to covers, remixes, and live recordings — built for instant playback on Android, Windows, and the web.',
    primaryCta: 'Download TAKT',
    secondaryCta: 'See how it works',
    signalLabel: 'SIGNAL TEST · 10 SEC',
    signalTitle: 'Hear a 10-second test',
    signalPlay: 'Play 10-second audio test',
    signalStop: 'Stop audio test',
    signalPlaying: 'Signal live · 440 Hz harmony',
    platforms: 'Available: Android · Windows · iPhone (Web App)',
    scrollLabel: 'Scroll',
  },
  manifesto: {
    eyebrow: '01 / MANIFESTO',
    statement:
      'Too many recordings people care about are missing from standard streaming catalogs — late-night live sets, regional songs across generations, bedroom acoustic covers, overnight remixes, and fan uploads. TAKT brings those recordings back into one quiet, responsive listening room shaped by your own ears: complete with frequency control, local offline storage, and playback that starts the moment you tap.',
    metrics: [
      {
        value: 5,
        suffix: ' bands',
        label: 'Precision equalizer',
        detail: '60 Hz · 230 Hz · 910 Hz · 3.6 kHz · 14 kHz',
      },
      {
        value: 0,
        suffix: ' KB',
        label: 'Data on offline playback',
        detail: 'Stored locally inside Offline Deck',
      },
      {
        value: 3,
        suffix: ' platforms',
        label: 'One listening system',
        detail: 'Android · Windows · Web App (iPhone & browsers)',
      },
    ],
  },
  tracks: {
    eyebrow: '02 / FEATURE ARCHITECTURE',
    headingLead: 'Six tracks,',
    headingAccent: 'one',
    headingEnd: 'listening room.',
    items: [
      {
        number: 'TRACK 01',
        code: 'SRC / MULTI',
        title: 'Global',
        accentWord: 'Catalog',
        description:
          'Searches across multiple audio sources at once. Official releases sit beside acoustic covers, remixes, live sessions, and fan uploads missing from standard catalogs.',
        proof: 'Multi-source · Official + Covers + Remixes + Live',
        shotPath: '/shots/track-01.png',
      },
      {
        number: 'TRACK 02',
        code: 'BUF / PRELOAD',
        title: 'Instant',
        accentWord: 'Start',
        description:
          'Pre-loads upcoming tracks before the current one ends to cut dead air. Paired with Data Saver Mode, queue controls, sleep timer, and duration media notifications.',
        proof: 'Next-track pre-load · Data Saver Mode',
        shotPath: '/shots/track-02.png',
      },
      {
        number: 'TRACK 03',
        code: 'MIC / LISTEN',
        title: 'TAKT',
        accentWord: 'Listen',
        description:
          'Hear an unfamiliar track in a room or café and identify it straight through your microphone. Once matched, synchronized lyrics follow every bar.',
        proof: 'Microphone recognition + synced lyrics',
        shotPath: '/shots/track-03.png',
      },
      {
        number: 'TRACK 04',
        code: 'DSP / 5-BAND',
        title: '5-Band',
        accentWord: 'Equalizer',
        description:
          'Shape low-end weight, vocal presence, and top-end clarity for your headphones or speakers. Five frequency bands respond immediately as you tune.',
        proof: '5 active bands · 60 Hz to 14 kHz',
        shotPath: '/shots/track-04.png',
      },
      {
        number: 'TRACK 05',
        code: 'LOCAL / DECK',
        title: 'Offline',
        accentWord: 'Deck',
        description:
          'Save tracks straight to your device for flights, commutes, or weak reception. Your playlists and queue stay intact with zero mobile data used.',
        proof: 'Local storage · 0 KB data during playback',
        shotPath: '/shots/track-05.png',
      },
      {
        number: 'TRACK 06',
        code: 'PSY / RHYTHM',
        title: 'Mood &',
        accentWord: 'Rhythm',
        description:
          'The Music Psychology Engine follows your daily tempo and listening mood — from morning focus to late-night wind-down — and surfaces tracks that fit the hour.',
        proof: 'Mood & daily rhythm recommendations',
        shotPath: '/shots/track-06.png',
      },
    ],
  },
  world: {
    eyebrow: '03 / WORLD GALLERY',
    headingLead: 'Fifteen frequencies,',
    headingAccent: 'no',
    headingEnd: 'borders.',
    subtext:
      'Glide across sound stations from Indonesia to global stages — all reachable from the same search bar.',
    marqueeItems: [
      'INDONESIAN POP',
      'DANGDUT',
      'K-POP',
      'J-POP',
      'LATIN',
      'AFROBEATS',
      'BOLLYWOOD',
      'ARABIC',
      'ROCK / METAL',
      'HIP-HOP',
      'JAZZ',
      'LO-FI',
      'ACOUSTIC COVERS',
      'VIRAL REMIXES',
      'LIVE SESSIONS',
    ],
    stations: [
      { id: 'pop-id', name: 'Indonesian Pop', region: 'ARCHIPELAGO · 01', freq: '92.4 MHz', seed: 11, note: 'Urban ballads & local releases' },
      { id: 'dangdut', name: 'Dangdut', region: 'ARCHIPELAGO · 02', freq: '94.1 MHz', seed: 23, note: 'Kendang rhythms, koplo, & classics' },
      { id: 'k-pop', name: 'K-Pop', region: 'SEOUL · 03', freq: '96.8 MHz', seed: 37, note: 'Tight studio craft & B-sides' },
      { id: 'j-pop', name: 'J-Pop', region: 'TOKYO · 04', freq: '98.2 MHz', seed: 41, note: 'City pop, anime OSTs, & indie' },
      { id: 'latin', name: 'Latin', region: 'LATIN AMERICA · 05', freq: '100.5 MHz', seed: 53, note: 'Reggaeton, salsa, & warm acoustics' },
      { id: 'afrobeats', name: 'Afrobeats', region: 'LAGOS · 06', freq: '101.9 MHz', seed: 67, note: 'Syncopated percussion & groove' },
      { id: 'bollywood', name: 'Bollywood', region: 'MUMBAI · 07', freq: '103.2 MHz', seed: 73, note: 'Cinema strings & melodic vocals' },
      { id: 'arab', name: 'Arabic', region: 'MIDDLE EAST · 08', freq: '104.6 MHz', seed: 89, note: 'Oud, classical maqam, & modern pop' },
      { id: 'rock-metal', name: 'Rock / Metal', region: 'DISTORTION · 09', freq: '106.0 MHz', seed: 97, note: 'Heavy guitars & stage recordings' },
      { id: 'hip-hop', name: 'Hip-Hop', region: 'BEAT · 10', freq: '107.4 MHz', seed: 103, note: 'Boom-bap, trap, & freestyles' },
      { id: 'jazz', name: 'Jazz', region: 'LATE NIGHT · 11', freq: '108.8 MHz', seed: 113, note: 'Small-room improvisation & brass' },
      { id: 'lofi', name: 'Lo-Fi', region: 'FOCUS · 12', freq: '110.1 MHz', seed: 127, note: 'Soft tape warmth for deep work' },
      { id: 'cover-akustik', name: 'Acoustic Covers', region: 'COMMUNITY · 13', freq: '111.5 MHz', seed: 139, note: 'Stripped-back guitar & vocal takes' },
      { id: 'remix-viral', name: 'Viral Remixes', region: 'UPLOADS · 14', freq: '112.9 MHz', seed: 151, note: 'DJ edits, slowed & sped-up cuts' },
      { id: 'live-session', name: 'Live Sessions', region: 'ON STAGE · 15', freq: '114.3 MHz', seed: 163, note: 'Unpolished crowd & stage energy' },
    ],
  },
  demo: {
    eyebrow: '04 / LIVE SIGNAL DEMO',
    headingLead: 'Test the',
    headingAccent: 'Equalizer',
    subtext:
      'Start the built-in WebAudio harmonic synth below, then move all five frequency faders to hear and see the live spectrum respond.',
    startBtn: 'Start audio signal',
    stopBtn: 'Stop signal',
    resetBtn: 'Reset 0 dB',
    statusIdle: 'STANDBY · CLICK START TO ENABLE WEBAUDIO',
    statusActive: 'LIVE · REAL-TIME ANALYSER NODE',
    presetsLabel: 'Quick presets:',
    presets: {
      flat: 'Flat',
      warm: 'Warm Bass',
      vocal: 'Clear Vocal',
      night: 'Late Night',
    },
    bands: [
      { freq: '60 Hz', label: 'Sub' },
      { freq: '230 Hz', label: 'Warmth' },
      { freq: '910 Hz', label: 'Vocal' },
      { freq: '3.6 kHz', label: 'Detail' },
      { freq: '14 kHz', label: 'Air' },
    ],
    note: 'Sound is synthesized locally in your browser via WebAudio API — zero external audio files loaded.',
  },
  download: {
    eyebrow: '05 / DOWNLOAD TAKT',
    headingLead: 'Take TAKT',
    headingAccent: 'everywhere.',
    subtext:
      'One click matched to your device. Official builds are pulled directly from TAKT GitHub Releases.',
    detectedPrefix: 'Detected device:',
    versionLabel: 'Version',
    sizeLabel: 'Size',
    dateLabel: 'Released',
    checksumLabel: 'SHA-256',
    fallbackLabel: 'View all releases',
    loadingRelease: 'Checking latest release...',
    primaryLabels: {
      android: 'Download for Android (.apk)',
      windows: 'Download for Windows (.exe)',
      ios: 'Open on iPhone (Web App)',
      other: 'Open Web App in Browser',
    },
    cards: {
      android: {
        title: 'Android',
        badge: 'DIRECT APK',
        desc: 'Full Android package with duration media notifications, Offline Deck, and 5-band EQ.',
        cta: 'Download APK',
        guideTitle: 'How to install APK',
        guideSteps: [
          'Open the downloaded .apk file from your notifications or Files app.',
          'When prompted, enable "Allow installs from this source" in Android settings.',
          'Tap Install and launch TAKT from your home screen.',
        ],
        warning:
          'Honest note: this APK is installed manually outside Google Play Store and distributed directly via official TAKT GitHub Releases.',
      },
      windows: {
        title: 'Windows',
        badge: 'DESKTOP .EXE',
        desc: 'Desktop installer for Windows 10 & 11 with instant queue, 5-band EQ, and media controls.',
        cta: 'Download for Windows',
        noteTitle: 'Windows SmartScreen note',
        noteBody:
          'Windows may show a SmartScreen warning because the publisher certificate is not commercially signed. Choose "More info" → "Run anyway".',
      },
      ios: {
        title: 'iPhone & Browser',
        badge: 'WEB APP (PWA)',
        desc: 'Runs directly in iPhone/iPad Safari and any modern browser with no separate package required.',
        ctaIos: 'iPhone Setup Guide',
        ctaBrowser: 'Use in browser',
        guideBtn: 'See 3 Safari steps',
      },
    },
    iosModal: {
      eyebrow: 'IPHONE / IPAD GUIDE',
      title: 'Add TAKT via Safari in 3 steps.',
      subtext:
        'TAKT runs on iPhone as a full-screen Web App pinned directly to your Home Screen.',
      steps: [
        {
          num: '01',
          title: 'Open in Safari',
          desc: 'Visit takt-music.vercel.app using Safari on your iPhone or iPad.',
        },
        {
          num: '02',
          title: 'Tap Share',
          desc: 'Tap the Share icon (square with an upward arrow) in Safari’s bottom toolbar.',
        },
        {
          num: '03',
          title: 'Add to Home Screen',
          desc: 'Scroll down, choose "Add to Home Screen", then tap "Add".',
        },
      ],
      openWebApp: 'Open Web App now',
      close: 'Close guide',
    },
  },
  faq: {
    eyebrow: '06 / FAQ',
    headingLead: 'Direct',
    headingAccent: 'answers.',
    items: [
      {
        q: 'Is TAKT free?',
        a: 'Yes. TAKT is free to download and use on Android, Windows, and via the Web App with no subscription.',
      },
      {
        q: 'Where do the songs come from?',
        a: 'TAKT streams audio from public third-party sources (such as YouTube and Audius), bringing official tracks, covers, remixes, live sets, and fan uploads into one search.',
      },
      {
        q: 'Why is TAKT not on the App Store or Play Store?',
        a: 'TAKT is an independent project distributed directly via GitHub Releases for Android/Windows and Web App for iPhone so updates ship quickly without store fees or delays.',
      },
      {
        q: 'Is it safe to install on Android and Windows?',
        a: 'Every installer is built and published directly from the official TAKT GitHub repository (bprastiya47-lab/takt-music). Because it does not use a paid signing certificate, Android asks for unknown-source permission and Windows may show a SmartScreen prompt.',
      },
      {
        q: 'Can I listen offline?',
        a: 'Yes. Use Offline Deck to save tracks to your device storage. Saved songs play without an internet connection and use 0 KB of mobile data.',
      },
      {
        q: 'Why does iPhone use the Web App?',
        a: 'iOS restricts sideloading outside the App Store. Installing the Web App through Safari ("Add to Home Screen") is the clean, supported path that always stays up to date.',
      },
      {
        q: 'How do I report an issue?',
        a: 'Open GitHub Issues from the footer link and include your device and steps to reproduce so we can investigate.',
      },
    ],
  },
  footer: {
    tagline: 'Every song on earth, without waiting.',
    links: {
      github: 'GitHub',
      webapp: 'Web App',
      releases: 'Releases',
      issues: 'Report an issue',
    },
    legal:
      'TAKT plays content from third-party sources (e.g., YouTube, Audius). Availability depends on each provider and copyright holders. TAKT is not affiliated with YouTube or Google.',
    backToTop: 'Back to top',
  },
};
