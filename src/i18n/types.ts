export type Locale = 'id' | 'en';

export interface TrackItem {
  number: string;
  code: string;
  title: string;
  accentWord: string;
  description: string;
  proof: string;
  shotPath: string;
}

export interface WorldStation {
  id: string;
  name: string;
  region: string;
  freq: string;
  seed: number;
  note: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface Dictionary {
  meta: {
    title: string;
    description: string;
  };
  skipLink: string;
  nav: {
    about: string;
    features: string;
    download: string;
    faq: string;
    cta: string;
    menuOpen: string;
    menuClose: string;
    switchLang: string;
  };
  cursor: {
    download: string;
    play: string;
    stop: string;
    explore: string;
    open: string;
  };
  hero: {
    eyebrow: string;
    line1: string;
    line2Accent: string;
    line2Rest: string;
    subtext: string;
    primaryCta: string;
    secondaryCta: string;
    signalLabel: string;
    signalTitle: string;
    signalPlay: string;
    signalStop: string;
    signalPlaying: string;
    platforms: string;
    scrollLabel: string;
  };
  manifesto: {
    eyebrow: string;
    statement: string;
    metrics: Array<{
      value: number;
      suffix: string;
      label: string;
      detail: string;
    }>;
  };
  tracks: {
    eyebrow: string;
    headingLead: string;
    headingAccent: string;
    headingEnd: string;
    items: TrackItem[];
  };
  world: {
    eyebrow: string;
    headingLead: string;
    headingAccent: string;
    headingEnd: string;
    subtext: string;
    marqueeItems: string[];
    stations: WorldStation[];
  };
  demo: {
    eyebrow: string;
    headingLead: string;
    headingAccent: string;
    subtext: string;
    startBtn: string;
    stopBtn: string;
    resetBtn: string;
    statusIdle: string;
    statusActive: string;
    presetsLabel: string;
    presets: {
      flat: string;
      warm: string;
      vocal: string;
      night: string;
    };
    bands: Array<{ freq: string; label: string }>;
    note: string;
  };
  download: {
    eyebrow: string;
    headingLead: string;
    headingAccent: string;
    subtext: string;
    detectedPrefix: string;
    versionLabel: string;
    sizeLabel: string;
    dateLabel: string;
    checksumLabel: string;
    fallbackLabel: string;
    loadingRelease: string;
    primaryLabels: {
      android: string;
      windows: string;
      ios: string;
      other: string;
    };
    cards: {
      android: {
        title: string;
        badge: string;
        desc: string;
        cta: string;
        guideTitle: string;
        guideSteps: string[];
        warning: string;
      };
      windows: {
        title: string;
        badge: string;
        desc: string;
        cta: string;
        noteTitle: string;
        noteBody: string;
      };
      ios: {
        title: string;
        badge: string;
        desc: string;
        ctaIos: string;
        ctaBrowser: string;
        guideBtn: string;
      };
    };
    iosModal: {
      eyebrow: string;
      title: string;
      subtext: string;
      steps: Array<{ num: string; title: string; desc: string }>;
      openWebApp: string;
      close: string;
    };
  };
  faq: {
    eyebrow: string;
    headingLead: string;
    headingAccent: string;
    items: FaqItem[];
  };
  footer: {
    tagline: string;
    links: {
      github: string;
      webapp: string;
      releases: string;
      issues: string;
    };
    legal: string;
    backToTop: string;
  };
}
