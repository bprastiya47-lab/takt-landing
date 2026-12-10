export type Locale = 'id' | 'en';

export type HeroSlideId = 'mobile' | 'desktop' | 'cam';

export interface HeroSlideCopy {
  id: HeroSlideId;
  device: 'phone' | 'laptop';
  screenVariant: 'player' | 'desktop' | 'cam';
  backdropWord: string;
  title: string;
  subtitle: string;
  primaryCta: string;
  secondaryCta: string;
}

export interface StripItemCopy {
  id: string;
  label: string;
  isNew?: boolean;
  targetSlide?: HeroSlideId;
  targetSection?: string;
  targetEcosystemIndex?: number;
}

export interface EcosystemItemCopy {
  id: string;
  title: string;
  summary: string;
  detail: string;
  specs: string[];
}

export interface Dictionary {
  meta: {
    title: string;
    description: string;
  };
  skipLink: string;
  nav: {
    overview: string;
    lineup: string;
    ecosystem: string;
    webApp: string;
    replayIntro: string;
    download: string;
    menuOpen: string;
    menuClose: string;
  };
  rebrandRibbon: {
    text: string;
    cta: string;
  };
  preloader: {
    caption: string;
    skipHint: string;
  };
  hero: {
    brandTitle: string;
    tagline: string;
    strip: StripItemCopy[];
    slides: HeroSlideCopy[];
    dragHint: string;
    pauseLabel: string;
    playLabel: string;
    slideAria: string;
    webglFallbackNote: string;
  };
  download: {
    title: string;
    subtitle: string;
    latestLabel: string;
    recommended: string;
    loadingSize: string;
    versionFallback: string;
    shaShow: string;
    shaHide: string;
    shaCopy: string;
    shaCopied: string;
    shaFallback: string;
    shaOpenRelease: string;
    cards: {
      android: {
        name: string;
        tagline: string;
        format: string;
        cta: string;
        meta: string[];
      };
      windows: {
        name: string;
        tagline: string;
        format: string;
        cta: string;
        meta: string[];
      };
      web: {
        name: string;
        tagline: string;
        format: string;
        cta: string;
        iosGuideCta: string;
        meta: string[];
      };
    };
    verificationNote: string;
    releasesLink: string;
    iosModal: {
      eyebrow: string;
      title: string;
      subtext: string;
      close: string;
      openWebApp: string;
      steps: {
        num: string;
        title: string;
        desc: string;
      }[];
    };
  };
  ecosystem: {
    title: string;
    subtitle: string;
    items: EcosystemItemCopy[];
    stageCaptions: {
      voice: string;
      dsp: string;
      cam: string;
      guest: string;
      migration: string;
    };
  };
  footer: {
    footnotes: string[];
    columns: {
      platform: {
        title: string;
        android: string;
        windows: string;
        web: string;
        iphoneGuide: string;
      };
      ecosystem: {
        title: string;
        voice: string;
        vibeLab: string;
        cam: string;
        festive: string;
      };
      trust: {
        title: string;
        releases: string;
        migration: string;
        issues: string;
        source: string;
      };
    };
    copyright: string;
  };
}
