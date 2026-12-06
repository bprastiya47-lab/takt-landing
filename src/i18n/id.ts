import type { Dictionary } from './types';

export const id: Dictionary = {
  meta: {
    title: 'KLYX Music v7.0 — Musik apa pun. Gratis. Di semua perangkat.',
    description:
      'KLYX Music v7.0 (sebelumnya TAKT) adalah pemutar musik lintas platform dengan DSP 10-band, Volume Booster 400%, KLYX Cam 12 Filter, KLYX Studio, dan Mode Tamu Penuh.',
  },
  skipLink: 'Lompat ke konten utama',
  nav: {
    overview: 'Ringkasan',
    lineup: 'Jajaran',
    ecosystem: 'Ekosistem',
    webApp: 'Web App',
    replayIntro: 'Intro',
    download: 'Unduh',
    menuOpen: 'Buka menu navigasi',
    menuClose: 'Tutup menu navigasi',
  },
  rebrandRibbon: {
    text: 'TAKT kini resmi menjadi KLYX v7.0. Seluruh playlist & lagu offline lamamu tetap aman saat update.',
    cta: 'Pelajari migrasi',
  },
  preloader: {
    caption: 'TAKT → KLYX',
    skipHint: 'Ketuk di mana saja untuk melewati',
  },
  hero: {
    brandTitle: 'KLYX',
    tagline: 'Musik apa pun. Gratis. Di semua perangkat.',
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
        subtitle: 'Pemutar musik titanium dengan DSP 10-band dan dek offline.',
        primaryCta: 'Unduh',
        secondaryCta: 'Buka Web App',
      },
      {
        id: 'desktop',
        device: 'laptop',
        screenVariant: 'desktop',
        backdropWord: 'PRO',
        title: 'KLYX Desktop',
        subtitle: 'Audio presisi di layar lebar untuk Windows tanpa jeda.',
        primaryCta: 'Unduh',
        secondaryCta: 'Buka Web App',
      },
      {
        id: 'cam',
        device: 'phone',
        screenVariant: 'cam',
        backdropWord: 'CAM',
        title: 'KLYX Cam & Studio',
        subtitle: '12 filter film terkalibrasi. Volume Booster hingga 400%.',
        primaryCta: 'Unduh',
        secondaryCta: 'Buka Web App',
      },
    ],
    dragHint: 'Seret perangkat 3D untuk memutar',
    pauseLabel: 'Jeda putar otomatis',
    playLabel: 'Lanjutkan putar otomatis',
    slideAria: 'Tampilkan slide',
    webglFallbackNote: 'Pratinjau perangkat KLYX v7.0',
  },
  download: {
    title: 'Jelajahi jajarannya.',
    subtitle: 'Satu katalog musik. Tiga platform resmi. Gratis tanpa iklan.',
    latestLabel: 'Rilis terbaru',
    recommended: 'Disarankan untuk perangkat Anda',
    loadingSize: 'Memeriksa rilis...',
    versionFallback: 'Rilis v7.0 · GitHub',
    shaShow: 'Cek SHA-256',
    shaHide: 'Tutup SHA-256',
    shaCopy: 'Salin',
    shaCopied: 'Tersalin',
    shaFallback: 'Hash SHA-256 tersedia di halaman rilis GitHub.',
    cards: {
      android: {
        name: 'KLYX Android',
        tagline: 'Instalasi langsung APK dengan pemutaran latar belakang, DSP 10-band, dan KLYX Cam.',
        format: 'APK · Android 8.0+',
        cta: 'Unduh APK',
        meta: ['Update menimpa TAKT otomatis', 'Offline Deck & Mode Tamu'],
      },
      windows: {
        name: 'KLYX Desktop',
        tagline: 'Aplikasi desktop Windows ringan dengan kendali equalizer penuh dan Volume Booster 400%.',
        format: 'Installer .exe · Windows 10/11',
        cta: 'Unduh untuk Windows',
        meta: ['Audio low-latency desktop', 'Sinkronisasi pustaka lokal'],
      },
      web: {
        name: 'KLYX Web App',
        tagline: 'Buka instan di iPhone, iPad, Mac, atau browser apa pun tanpa memasang file.',
        format: 'PWA · klyxmusic.vercel.app',
        cta: 'Buka Web App',
        iosGuideCta: 'Panduan iPhone (Safari)',
        meta: ['Tambahkan ke Layar Utama iOS', 'Tanpa akun wajib'],
      },
    },
    verificationNote:
      'Semua installer dipublikasikan langsung dari GitHub Releases resmi tanpa pengunduh pihak ketiga. Pada Windows SmartScreen atau Android, pilih izinkan instalasi dari sumber terverifikasi setelah mencocokkan SHA-256.',
    releasesLink: 'Lihat semua rilis di GitHub',
    iosModal: {
      eyebrow: 'iPhone & iPad · Safari Web App',
      title: 'Pasang KLYX di Layar Utama.',
      subtext:
        'KLYX Web App berjalan layar penuh seperti aplikasi bawaan di iOS tanpa melalui App Store.',
      close: 'Tutup panduan',
      openWebApp: 'Buka klyxmusic.vercel.app',
      steps: [
        {
          num: '01',
          title: 'Buka di Safari',
          desc: 'Kunjungi klyxmusic.vercel.app menggunakan browser Safari di iPhone atau iPad.',
        },
        {
          num: '02',
          title: 'Ketuk tombol Bagikan',
          desc: 'Pilih ikon kotak dengan panah ke atas di bilah bawah Safari.',
        },
        {
          num: '03',
          title: 'Tambah ke Layar Utama',
          desc: 'Ketuk "Tambah ke Layar Utama" lalu konfirmasi untuk ikon KLYX layar penuh.',
        },
      ],
    },
  },
  ecosystem: {
    title: 'Pasangan sempurna.',
    subtitle: 'Dirancang agar audio, kamera, dan pustaka Anda bekerja sebagai satu kesatuan.',
    items: [
      {
        id: 'mobile-desktop',
        title: 'Mobile & Desktop',
        summary: 'Satu identitas desain gelap presisi dari saku hingga meja kerja.',
        detail:
          'Baik di Android, Windows Desktop, maupun iPhone Web App, KLYX v7.0 menghadirkan kontrol transport instan, antrean tanpa jeda, dan mesin pencarian multi-sumber yang seragam.',
        specs: ['Android APK', 'Windows .exe', 'iOS Web App'],
      },
      {
        id: 'volume-dsp',
        title: 'Volume Booster 400% & DSP 10-Band',
        summary: 'Kendali frekuensi studio dengan limiter dinamis yang tetap jernih.',
        detail:
          'Atur 10 pita frekuensi dari 32 Hz hingga 16 kHz secara presisi. Volume Booster mendorong keluaran hingga 400% untuk rekaman pelan atau speaker laptop sambil menjaga puncak sinyal dari distorsi.',
        specs: ['10-Band Parametric DSP', 'Gain hingga 400%', 'Soft Limiter'],
      },
      {
        id: 'cam-studio',
        title: 'KLYX Cam 12 Filter & KLYX Studio',
        summary: 'Abadikan momen mendengar dengan 12 filter film dan ruang olah audio.',
        detail:
          'KLYX Cam menyertakan 12 profil warna terkalibrasi—dari monokrom kontras hingga film malam—berpadu dengan KLYX Studio untuk memoles dinamika dan profil suara favorit Anda.',
        specs: ['12 Filter Film', 'KLYX Studio', 'Ekspor Instan'],
      },
      {
        id: 'guest-mode',
        title: 'Mode Tamu Penuh',
        summary: 'Putar langsung sejak detik pertama tanpa paksaan login.',
        detail:
          'Tidak ada dinding pendaftaran. Mode Tamu Penuh membuka akses pencarian lagu, playlist lokal, DSP 10-band, dan penyimpanan offline langsung di perangkat Anda.',
        specs: ['Tanpa Daftar Wajib', 'Pustaka Lokal', 'Privasi Terjaga'],
      },
      {
        id: 'takt-migration',
        title: 'Peralihan TAKT → KLYX',
        summary: 'Update langsung menimpa aplikasi lama tanpa menghapus satu lagu pun.',
        detail:
          'KLYX v7.0 mempertahankan ID paket internal yang persis sama dengan TAKT. Cukup pasang installer v7.0 terbaru—seluruh playlist, riwayat putar, preset EQ, dan file offline Anda otomatis terbawa aman.',
        specs: ['ID Paket Identik', 'Playlist Aman', 'Zero Data Loss'],
      },
    ],
    stageCaptions: {
      sync: 'Sinkron di seluruh perangkat KLYX v7.0',
      dsp: 'Kurva DSP 10-Band · Headroom Limiter Aktif',
      cam: 'KLYX Cam · 12 Profil Film Terkalibrasi',
      guest: 'Mode Tamu Penuh · Akses Instan Lokal',
      migration: 'Migrasi In-Place TAKT → KLYX v7.0',
    },
  },
  footer: {
    footnotes: [
      '1. KLYX Music v7.0 adalah evolusi resmi dari TAKT. Pembaruan menggunakan ID paket internal yang identik sehingga playlist dan cache offline lama tidak terhapus.',
      '2. Ukuran file dan hash SHA-256 pada kartu unduhan diambil secara real-time dari repositori rilis resmi GitHub bprastiya47-lab/klyx-music.',
      '3. Untuk pengguna iPhone dan iPad, KLYX tersedia melalui Safari Progressive Web App di klyxmusic.vercel.app.',
    ],
    columns: {
      platform: {
        title: 'Platform',
        android: 'KLYX Android (APK)',
        windows: 'KLYX Desktop (Windows)',
        web: 'KLYX Web App',
        iphoneGuide: 'Panduan iPhone Safari',
      },
      ecosystem: {
        title: 'Ekosistem',
        mobile: 'KLYX Mobile',
        desktop: 'KLYX Desktop',
        cam: 'KLYX Cam 12 Filter',
        studio: 'KLYX Studio & DSP',
      },
      trust: {
        title: 'Rilis & Keamanan',
        releases: 'GitHub Releases',
        migration: 'Peralihan TAKT → KLYX',
        issues: 'Laporkan Masalah',
        source: 'Repositori Resmi',
      },
    },
    copyright: '© 2026 OHTERNYATAPEDIA · KLYX Music',
  },
};
