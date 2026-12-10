import type { Dictionary } from './types';

export const id: Dictionary = {
  meta: {
    title: 'ReFourX v12.1 — Musik apa pun. Gratis. Di semua perangkat.',
    description:
      'ReFourX v12.1 (sebelumnya TAKT & KLYX) adalah pemutar musik lintas platform dengan Asisten Suara "X" on-device, Audio Vibe Lab, DSP 10-band, Volume Booster 400%, ReFourX Cam & Studio, dan Mode Tamu Penuh.',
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
    text: 'TAKT & KLYX kini resmi menjadi ReFourX v12.1. Playlist, riwayat, & lagu offline lamamu tetap aman saat update.',
    cta: 'Pelajari migrasi',
  },
  preloader: {
    caption: 'TAKT / KLYX → ReFourX',
    skipHint: 'Ketuk di mana saja untuk melewati',
  },
  hero: {
    brandTitle: 'ReFourX',
    tagline: 'Musik apa pun. Gratis. Di semua perangkat.',
    strip: [
      { id: 'mobile', label: 'ReFourX Mobile', isNew: true, targetSlide: 'mobile' },
      { id: 'desktop', label: 'ReFourX Desktop', isNew: true, targetSlide: 'desktop' },
      {
        id: 'voice-x',
        label: 'Asisten Suara X',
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
          'APK Mandiri On-Device dengan Asisten Suara "X" siaga layar mati dan Audio Vibe Lab.',
        primaryCta: 'Unduh v12.1',
        secondaryCta: 'Buka Web App',
      },
      {
        id: 'desktop',
        device: 'laptop',
        screenVariant: 'desktop',
        backdropWord: 'V12.1',
        title: 'ReFourX Desktop',
        subtitle:
          'Audio presisi di layar lebar Windows dengan DSP 10-band, Vibe Lab, dan Volume Booster 400%.',
        primaryCta: 'Unduh v12.1',
        secondaryCta: 'Buka Web App',
      },
      {
        id: 'cam',
        device: 'phone',
        screenVariant: 'cam',
        backdropWord: 'STUDIO',
        title: 'ReFourX Cam & Studio',
        subtitle: '12 filter film terkalibrasi, studio video lirik, dan generator Kartu Lirik.',
        primaryCta: 'Unduh v12.1',
        secondaryCta: 'Buka Web App',
      },
    ],
    dragHint: 'Seret perangkat 3D untuk memutar',
    pauseLabel: 'Jeda putar otomatis',
    playLabel: 'Lanjutkan putar otomatis',
    slideAria: 'Tampilkan slide',
    webglFallbackNote: 'Pratinjau perangkat ReFourX v12.1',
  },
  download: {
    title: 'Jelajahi jajarannya.',
    subtitle: 'Satu katalog musik. Tiga platform resmi. Gratis tanpa iklan.',
    latestLabel: 'Rilis terbaru',
    recommended: 'Disarankan untuk perangkat Anda',
    loadingSize: 'Memeriksa rilis...',
    versionFallback: 'Rilis v12.1 · GitHub',
    shaShow: 'Cek SHA-256',
    shaHide: 'Tutup SHA-256',
    shaCopy: 'Salin',
    shaCopied: 'Tersalin',
    shaFallback: 'Hash SHA-256 dapat dilihat langsung di catatan rilis GitHub.',
    shaOpenRelease: 'Buka catatan rilis',
    cards: {
      android: {
        name: 'ReFourX Android',
        tagline:
          'APK Mandiri On-Device: pencarian & lirik langsung dari perangkat, Login Google Native tanpa pindah ke Chrome, dan Asisten Suara "X" siaga layar mati.',
        format: 'APK · Android 8.0+',
        cta: 'Unduh APK',
        meta: [
          'APK Mandiri On-Device (pencarian & lirik lokal)',
          'Login Google Native tanpa pindah ke Chrome',
          'Asisten Suara "X" Siaga Layar Mati',
          'Update otomatis menimpa TAKT / KLYX',
        ],
      },
      windows: {
        name: 'ReFourX Desktop',
        tagline:
          'Installer .exe ringan dengan auto-update, kendali penuh DSP 10-Band, Audio Vibe Lab real-time, dan Volume Booster 400%.',
        format: 'Installer .exe · Windows 10/11',
        cta: 'Unduh untuk Windows',
        meta: [
          'Installer .exe ringan dengan auto-update',
          'DSP 10-Band & Audio Vibe Lab real-time',
          'Volume Booster hingga 400% dengan soft limiter',
        ],
      },
      web: {
        name: 'ReFourX Web App',
        tagline:
          'Buka instan di iPhone, iPad, Mac, atau browser apa pun lewat refourx.vercel.app dengan Mode Tamu Penuh tanpa wajib akun.',
        format: 'PWA · refourx.vercel.app',
        cta: 'Buka Web App',
        iosGuideCta: 'Panduan iPhone (Safari)',
        meta: [
          'Tambahkan ke Layar Utama Safari iOS',
          'Mode Tamu Penuh tanpa wajib akun',
          'Akses instan dari browser mana pun',
        ],
      },
    },
    verificationNote:
      'Semua installer dipublikasikan langsung dari GitHub Releases resmi tanpa pengunduh pihak ketiga. Pada Windows SmartScreen atau Android, izinkan instalasi dari sumber terverifikasi setelah mencocokkan SHA-256.',
    releasesLink: 'Lihat semua rilis di GitHub',
    iosModal: {
      eyebrow: 'iPhone & iPad · Safari Web App',
      title: 'Pasang ReFourX di Layar Utama.',
      subtext:
        'ReFourX Web App berjalan layar penuh seperti aplikasi bawaan di iOS dengan Mode Tamu Penuh—tanpa App Store dan tanpa wajib login.',
      close: 'Tutup panduan',
      openWebApp: 'Buka refourx.vercel.app',
      steps: [
        {
          num: '01',
          title: 'Buka di Safari',
          desc: 'Kunjungi refourx.vercel.app menggunakan browser Safari di iPhone atau iPad.',
        },
        {
          num: '02',
          title: 'Ketuk tombol Bagikan',
          desc: 'Pilih ikon kotak dengan panah ke atas di bilah bawah Safari.',
        },
        {
          num: '03',
          title: 'Tambah ke Layar Utama',
          desc: 'Ketuk "Tambah ke Layar Utama" lalu konfirmasi untuk ikon ReFourX layar penuh.',
        },
      ],
    },
  },
  ecosystem: {
    title: 'Dirancang sebagai satu instrumen.',
    subtitle:
      'Suara hands-free, olah akustik real-time, studio visual, dan migrasi mulus dalam satu rilis v12.1.',
    items: [
      {
        id: 'voice-x',
        title: 'Asisten Suara "X" (Hands-Free & Layar Mati)',
        summary: 'Kendali musik dan teman ngobrol 100% on-device cukup lewat suara.',
        detail:
          'Panggil "Hai X" atau "Hello X" bahkan saat layar ponsel mati untuk memutar lagu, mengatur volume, mengganti preset, hingga menjadi teman ngobrol & curhat 100% langsung di perangkat tanpa bergantung pada server cloud.',
        specs: ['Wake Word "Hai X" / "Hello X"', 'Siaga Layar Mati', '100% On-Device'],
      },
      {
        id: 'vibe-dsp',
        title: 'Audio Vibe Lab, A-B Loop & DSP 10-Band',
        summary: 'Preset real-time, kontrol tempo presisi, dan Volume Booster 400%.',
        detail:
          'Ubah atmosfer trek secara instan dengan preset real-time (Slowed + Reverb, Nightcore, 8D Spatial), atur kecepatan presisi, ulangi bagian favorit dengan A-B Loop, bentuk 10 pita EQ (32 Hz–16 kHz), dan dorong keluaran hingga 400% dengan soft limiter jernih.',
        specs: ['Slowed + Reverb · Nightcore · 8D', 'A-B Loop & Speed', 'DSP 10-Band · Boost 400%'],
      },
      {
        id: 'cam-studio',
        title: 'ReFourX Cam, Studio & Kartu Lirik',
        summary: '12 filter film terkalibrasi, studio video lirik, dan poster kutipan.',
        detail:
          'Abadikan momen mendengar lewat ReFourX Cam dengan 12 filter film terkalibrasi, rangkai klip video lirik sinematik di ReFourX Studio, serta buat poster Lyric Quote Card tajam siap bagikan dalam sekali ketuk.',
        specs: ['12 Filter Film', 'Studio Video Lirik', 'Generator Lyric Quote Card'],
      },
      {
        id: 'festive-guest',
        title: 'Tema Perayaan Hidup & Mode Tamu',
        summary: 'Atmosfer hari raya interaktif dan akses penuh tanpa dinding login.',
        detail:
          'Antarmuka ReFourX hidup mengikuti momen kalender dengan tema perayaan otomatis—mulai dari animasi Natal, Tahun Baru, Ramadan, hingga Imlek—dipadukan dengan Mode Tamu Penuh agar Anda langsung memutar musik tanpa paksaan akun.',
        specs: ['Natal · Tahun Baru · Ramadan · Imlek', 'Mode Tamu Penuh', 'Tanpa Dinding Login'],
      },
      {
        id: 'migration',
        title: 'Peralihan TAKT / KLYX → ReFourX',
        summary: 'Update langsung menimpa aplikasi lama tanpa kehilangan satu lagu pun.',
        detail:
          'ReFourX v12.1 tetap memakai ID paket internal yang identik (id.my.ohternyatapedia.takt). Cukup pasang installer v12.1 terbaru—seluruh playlist, riwayat putar, preset EQ, dan lagu offline Anda dari TAKT maupun KLYX bermigrasi otomatis dengan zero data loss.',
        specs: ['id.my.ohternyatapedia.takt', 'Migrasi Data Lokal Otomatis', 'Zero Data Loss'],
      },
    ],
    stageCaptions: {
      voice: 'Asisten Suara "X" · Siaga Layar Mati & 100% On-Device',
      dsp: 'Audio Vibe Lab · A-B Loop · DSP 10-Band · Boost 400%',
      cam: 'ReFourX Cam & Studio · 12 Filter Film · Lyric Quote Card',
      guest: 'Tema Perayaan Otomatis & Mode Tamu Penuh',
      migration: 'Migrasi In-Place TAKT / KLYX → ReFourX v12.1',
    },
  },
  footer: {
    footnotes: [
      '1. ReFourX v12.1 adalah evolusi resmi dari TAKT dan KLYX. Pembaruan memakai ID paket internal identik (id.my.ohternyatapedia.takt) sehingga seluruh playlist, riwayat, dan lagu offline tetap aman.',
      '2. Tautan unduhan APK/Windows, ukuran file, dan hash SHA-256 pada halaman ini diambil secara otomatis dari repositori rilis resmi GitHub bprastiya47-lab/klyx-music.',
      '3. Untuk pengguna iPhone, iPad, dan browser desktop, ReFourX tersedia langsung sebagai Progressive Web App di refourx.vercel.app.',
    ],
    columns: {
      platform: {
        title: 'Platform',
        android: 'ReFourX Android (APK)',
        windows: 'ReFourX Desktop (Windows)',
        web: 'ReFourX Web App',
        iphoneGuide: 'Panduan iPhone Safari',
      },
      ecosystem: {
        title: 'Ekosistem v12.1',
        voice: 'Asisten Suara "X"',
        vibeLab: 'Audio Vibe Lab & DSP',
        cam: 'ReFourX Cam & Studio',
        festive: 'Tema Perayaan & Mode Tamu',
      },
      trust: {
        title: 'Rilis & Keamanan',
        releases: 'GitHub Releases',
        migration: 'Peralihan TAKT / KLYX → ReFourX',
        issues: 'Laporkan Masalah',
        source: 'Repositori Resmi',
      },
    },
    copyright: '© 2026 OHTERNYATAPEDIA · ReFourX',
  },
};
