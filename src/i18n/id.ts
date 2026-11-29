import type { Dictionary } from './types';

export const id: Dictionary = {
  meta: {
    title: 'TAKT — Semua lagu dunia, tanpa menunggu.',
    description:
      'Pemutar musik multi-sumber dengan pra-muat instan, TAKT Listen, Equalizer 5-band, Offline Deck, dan Mesin Psikologi Musik untuk Android, Windows, dan Web App.',
  },
  skipLink: 'Langsung ke konten utama',
  nav: {
    about: 'Tentang',
    features: 'Fitur',
    download: 'Unduh',
    faq: 'FAQ',
    cta: 'Unduh',
    menuOpen: 'Buka menu navigasi',
    menuClose: 'Tutup menu navigasi',
    switchLang: 'Ganti bahasa ke Inggris',
  },
  cursor: {
    download: 'Unduh',
    play: 'Putar',
    stop: 'Henti',
    explore: 'Geser',
    open: 'Buka',
  },
  hero: {
    eyebrow: 'RUANG KENDALI AUDIO · MULTI-SUMBER',
    line1: 'Semua lagu dunia,',
    line2Accent: 'tanpa',
    line2Rest: 'menunggu.',
    subtext:
      'Pemutar musik lintas sumber — dari rilisan studio hingga cover, remix, dan rekaman langsung — dengan pra-muat cepat di Android, Windows, dan browser.',
    primaryCta: 'Unduh TAKT',
    secondaryCta: 'Lihat cara kerjanya',
    signalLabel: 'UJI SINYAL · 10 DTK',
    signalTitle: 'Dengar contoh 10 detik',
    signalPlay: 'Putar uji audio 10 detik',
    signalStop: 'Hentikan uji audio',
    signalPlaying: 'Sinyal aktif · 440 Hz harmoni',
    platforms: 'Tersedia: Android · Windows · iPhone (Web App)',
    scrollLabel: 'Scroll',
  },
  manifesto: {
    eyebrow: '01 / MANIFESTO',
    statement:
      'Terlalu banyak lagu yang kita cari justru hilang dari katalog layanan biasa — rekaman panggung tengah malam, lagu daerah lintas generasi, cover akustik dari kamar kos, remix yang lahir semalam, dan arsip unggahan penggemar. TAKT dibangun agar semua rekaman itu kembali berada dalam satu ruang dengar yang cepat, rapi, dan tunduk pada telinga Anda sendiri: lengkap dengan kontrol frekuensi, simpan luring, serta pemutaran yang langsung jalan begitu disentuh.',
    metrics: [
      {
        value: 5,
        suffix: ' band',
        label: 'Equalizer presisi',
        detail: '60 Hz · 230 Hz · 910 Hz · 3.6 kHz · 14 kHz',
      },
      {
        value: 0,
        suffix: ' KB',
        label: 'Kuota saat putar luring',
        detail: 'Tersimpan lokal lewat Offline Deck',
      },
      {
        value: 3,
        suffix: ' platform',
        label: 'Satu ekosistem dengar',
        detail: 'Android · Windows · Web App (iPhone & browser)',
      },
    ],
  },
  tracks: {
    eyebrow: '02 / ARSITEKTUR FITUR',
    headingLead: 'Enam jalur,',
    headingAccent: 'satu',
    headingEnd: 'ruang dengar.',
    items: [
      {
        number: 'TRACK 01',
        code: 'SRC / MULTI',
        title: 'Katalog',
        accentWord: 'Dunia',
        description:
          'Menghimpun katalog dari berbagai sumber dalam satu pencarian. Dari lagu resmi, cover akustik, remix, sesi live, sampai unggahan penggemar yang sulit ditemukan di tempat lain.',
        proof: 'Multi-sumber · Resmi + Cover + Remix + Live',
        shotPath: '/shots/track-01.png',
      },
      {
        number: 'TRACK 02',
        code: 'BUF / PRELOAD',
        title: 'Mulai',
        accentWord: 'Instan',
        description:
          'Pemutaran dirancang dengan pra-muat jalur berikutnya sebelum lagu sekarang selesai. Dilengkapi Mode Hemat Data, antrean fleksibel, sleep timer, dan notifikasi media berdurasi.',
        proof: 'Pra-muat jalur berikut · Mode Hemat Data',
        shotPath: '/shots/track-02.png',
      },
      {
        number: 'TRACK 03',
        code: 'MIC / LISTEN',
        title: 'TAKT',
        accentWord: 'Listen',
        description:
          'Dengar potongan lagu di kafe atau ruang tunggu, lalu kenali judulnya langsung lewat mikrofon perangkat. Begitu ketemu, lirik tersinkron tampil rapi mengikuti ketukan.',
        proof: 'Pengenal mikrofon + lirik tersinkron',
        shotPath: '/shots/track-03.png',
      },
      {
        number: 'TRACK 04',
        code: 'DSP / 5-BAND',
        title: 'Equalizer',
        accentWord: '5-Band',
        description:
          'Sesuaikan karakter bass, vokal, dan kilau frekuensi tinggi sesuai earphone atau ruang dengar Anda. Lima pita frekuensi merespons langsung tanpa jeda.',
        proof: '5 pita aktif · 60 Hz sampai 14 kHz',
        shotPath: '/shots/track-04.png',
      },
      {
        number: 'TRACK 05',
        code: 'LOCAL / DECK',
        title: 'Offline',
        accentWord: 'Deck',
        description:
          'Simpan lagu pilihan langsung ke penyimpanan perangkat untuk perjalanan tanpa sinyal. Tetap rapi di dalam antrean dan playlist meski koneksi terputus total.',
        proof: 'Simpan lokal · 0 KB kuota saat diputar',
        shotPath: '/shots/track-05.png',
      },
      {
        number: 'TRACK 06',
        code: 'PSY / RHYTHM',
        title: 'Mood &',
        accentWord: 'Ritme',
        description:
          'Mesin Psikologi Musik membaca kecenderungan tempo dan suasana harian Anda — dari fokus pagi hingga penenang larut malam — lalu menyusun saran yang selaras.',
        proof: 'Rekomendasi berbasis mood & ritme harian',
        shotPath: '/shots/track-06.png',
      },
    ],
  },
  world: {
    eyebrow: '03 / GALERI DUNIA',
    headingLead: 'Lima belas frekuensi,',
    headingAccent: 'tanpa',
    headingEnd: 'batas.',
    subtext:
      'Geser melintasi stasiun bunyi dari Nusantara hingga panggung global. Semua hadir dalam katalog pencarian yang sama.',
    marqueeItems: [
      'POP INDONESIA',
      'DANGDUT',
      'K-POP',
      'J-POP',
      'LATIN',
      'AFROBEATS',
      'BOLLYWOOD',
      'ARAB',
      'ROCK / METAL',
      'HIP-HOP',
      'JAZZ',
      'LO-FI',
      'COVER AKUSTIK',
      'REMIX VIRAL',
      'LIVE SESSION',
    ],
    stations: [
      { id: 'pop-id', name: 'Pop Indonesia', region: 'NUSANTARA · 01', freq: '92.4 MHz', seed: 11, note: 'Balada urban & rilisan lokal' },
      { id: 'dangdut', name: 'Dangdut', region: 'NUSANTARA · 02', freq: '94.1 MHz', seed: 23, note: 'Kendang, koplo, hingga klasik' },
      { id: 'k-pop', name: 'K-Pop', region: 'SEOUL · 03', freq: '96.8 MHz', seed: 37, note: 'Produksi presisi & rilisan B-side' },
      { id: 'j-pop', name: 'J-Pop', region: 'TOKYO · 04', freq: '98.2 MHz', seed: 41, note: 'City pop, anime OST, dan indie' },
      { id: 'latin', name: 'Latin', region: 'AMERIKA LATIN · 05', freq: '100.5 MHz', seed: 53, note: 'Reggaeton, salsa, & akustik hangat' },
      { id: 'afrobeats', name: 'Afrobeats', region: 'LAGOS · 06', freq: '101.9 MHz', seed: 67, note: 'Perkusi ritmis & alur lantai' },
      { id: 'bollywood', name: 'Bollywood', region: 'MUMBAI · 07', freq: '103.2 MHz', seed: 73, note: 'Orkestra layar lebar & vokal melodius' },
      { id: 'arab', name: 'Arab', region: 'TIMUR TENGAH · 08', freq: '104.6 MHz', seed: 89, note: 'Oud, maqam klasik, & pop modern' },
      { id: 'rock-metal', name: 'Rock / Metal', region: 'DISTORSI · 09', freq: '106.0 MHz', seed: 97, note: 'Gitar berenergi & rekaman panggung' },
      { id: 'hip-hop', name: 'Hip-Hop', region: 'BEAT · 10', freq: '107.4 MHz', seed: 103, note: 'Boom-bap, trap, hingga freestyle' },
      { id: 'jazz', name: 'Jazz', region: 'LARUT MALAM · 11', freq: '108.8 MHz', seed: 113, note: 'Improvisasi ruang kecil & brass' },
      { id: 'lofi', name: 'Lo-Fi', region: 'FOKUS · 12', freq: '110.1 MHz', seed: 127, note: 'Pita kaset lembut untuk bekerja' },
      { id: 'cover-akustik', name: 'Cover Akustik', region: 'KOMUNITAS · 13', freq: '111.5 MHz', seed: 139, note: 'Aransemen ulang gitar & vokal intim' },
      { id: 'remix-viral', name: 'Remix Viral', region: 'UNGGAHAN · 14', freq: '112.9 MHz', seed: 151, note: 'Editan DJ & versi speed-up/slowed' },
      { id: 'live-session', name: 'Live Session', region: 'PANGGUNG · 15', freq: '114.3 MHz', seed: 163, note: 'Rekaman langsung tanpa polesan studio' },
    ],
  },
  demo: {
    eyebrow: '04 / DEMO SINYAL LANGSUNG',
    headingLead: 'Uji',
    headingAccent: 'Equalizer',
    subtext:
      'Nyalakan osilator harmoni buatan sendiri di bawah ini, lalu geser kelima pita frekuensi untuk mendengar perubahan spektrum secara nyata.',
    startBtn: 'Mulai sinyal audio',
    stopBtn: 'Hentikan sinyal',
    resetBtn: 'Reset 0 dB',
    statusIdle: 'SIAGA · KLIK MULAI UNTUK AKTIFKAN WEBAUDIO',
    statusActive: 'AKTIF · ANALYSER NODE REAL-TIME',
    presetsLabel: 'Preset cepat:',
    presets: {
      flat: 'Datar',
      warm: 'Bass Hangat',
      vocal: 'Vokal Jelas',
      night: 'Larut Malam',
    },
    bands: [
      { freq: '60 Hz', label: 'Sub' },
      { freq: '230 Hz', label: 'Hangat' },
      { freq: '910 Hz', label: 'Vokal' },
      { freq: '3.6 kHz', label: 'Detail' },
      { freq: '14 kHz', label: 'Udara' },
    ],
    note: 'Nada disintesis langsung oleh browser Anda via WebAudio API — tanpa mengunduh berkas audio eksternal.',
  },
  download: {
    eyebrow: '05 / UNDUH TAKT',
    headingLead: 'Bawa TAKT',
    headingAccent: 'ke mana saja.',
    subtext:
      'Satu klik sesuai perangkat Anda. Rilis resmi diambil langsung dari repositori GitHub TAKT.',
    detectedPrefix: 'Perangkat terdeteksi:',
    versionLabel: 'Versi',
    sizeLabel: 'Ukuran',
    dateLabel: 'Rilis',
    checksumLabel: 'SHA-256',
    fallbackLabel: 'Lihat semua rilis',
    loadingRelease: 'Memeriksa rilis terbaru...',
    primaryLabels: {
      android: 'Unduh untuk Android (.apk)',
      windows: 'Unduh untuk Windows (.exe)',
      ios: 'Buka di iPhone (Web App)',
      other: 'Buka Web App di Browser',
    },
    cards: {
      android: {
        title: 'Android',
        badge: 'APK LANGSUNG',
        desc: 'Paket pemasangan penuh untuk ponsel Android dengan notifikasi media, Offline Deck, dan EQ 5-band.',
        cta: 'Unduh APK',
        guideTitle: 'Cara pasang APK',
        guideSteps: [
          'Buka berkas .apk setelah selesai diunduh.',
          'Jika diminta, aktifkan "Izinkan pemasangan dari sumber ini" di pengaturan Android.',
          'Ketuk Pasang lalu buka TAKT dari layar utama.',
        ],
        warning:
          'Catatan jujur: APK ini dipasang manual di luar Google Play Store dan didistribusikan langsung lewat GitHub Releases resmi TAKT.',
      },
      windows: {
        title: 'Windows',
        badge: 'DESKTOP .EXE',
        desc: 'Aplikasi desktop untuk Windows 10 & 11 dengan antrean cepat, EQ 5-band, dan kontrol media sistem.',
        cta: 'Unduh untuk Windows',
        noteTitle: 'Catatan Windows SmartScreen',
        noteBody:
          'Windows mungkin menampilkan peringatan SmartScreen karena penerbit belum terdaftar sertifikat berbayar. Pilih "Info lebih lanjut" → "Tetap jalankan".',
      },
      ios: {
        title: 'iPhone & Browser',
        badge: 'WEB APP (PWA)',
        desc: 'Berjalan langsung di Safari iPhone/iPad serta semua browser modern tanpa perlu memasang berkas terpisah.',
        ctaIos: 'Panduan Pasang iPhone',
        ctaBrowser: 'Pakai di browser',
        guideBtn: 'Lihat 3 langkah Safari',
      },
    },
    iosModal: {
      eyebrow: 'PANDUAN IPHONE / IPAD',
      title: 'Pasang TAKT lewat Safari dalam 3 langkah.',
      subtext:
        'TAKT hadir di iPhone sebagai Web App yang terpasang langsung di Layar Utama dengan tampilan layar penuh.',
      steps: [
        {
          num: '01',
          title: 'Buka di Safari',
          desc: 'Kunjungi takt-music.vercel.app menggunakan browser Safari bawaan iPhone atau iPad.',
        },
        {
          num: '02',
          title: 'Ketuk ikon Bagikan',
          desc: 'Tekan tombol Bagikan (kotak dengan panah ke atas) di bilah bawah layar Safari.',
        },
        {
          num: '03',
          title: 'Tambah ke Layar Utama',
          desc: 'Gulir menu ke bawah, pilih "Tambah ke Layar Utama", lalu ketuk "Tambah".',
        },
      ],
      openWebApp: 'Buka Web App sekarang',
      close: 'Tutup panduan',
    },
  },
  faq: {
    eyebrow: '06 / PERTANYAAN UMUM',
    headingLead: 'Jawaban',
    headingAccent: 'ringkas.',
    items: [
      {
        q: 'Apakah TAKT gratis?',
        a: 'Ya. TAKT dapat diunduh dan digunakan gratis di Android, Windows, maupun lewat Web App tanpa langganan.',
      },
      {
        q: 'Dari mana lagu-lagu di TAKT berasal?',
        a: 'TAKT memutar audio dari sumber pihak ketiga publik (seperti YouTube dan Audius), sehingga lagu resmi, cover, remix, rekaman live, hingga unggahan penggemar dapat dicari dalam satu tempat.',
      },
      {
        q: 'Kenapa TAKT tidak ada di App Store atau Play Store?',
        a: 'TAKT adalah proyek independen yang didistribusikan langsung melalui GitHub Releases untuk Android/Windows dan Web App untuk iPhone, agar pembaruan bisa dirilis cepat tanpa hambatan biaya atau kebijakan toko aplikasi.',
      },
      {
        q: 'Apakah aman dipasang di Android dan Windows?',
        a: 'Semua berkas pemasangan dibangun dan dirilis langsung dari repositori GitHub resmi TAKT (bprastiya47-lab/takt-music). Karena belum memakai sertifikat penandatanganan berbayar, Android meminta izin sumber tidak dikenal dan Windows dapat menampilkan peringatan SmartScreen.',
      },
      {
        q: 'Apakah bisa memutar lagu secara luring (offline)?',
        a: 'Ya. Gunakan fitur Offline Deck untuk menyimpan lagu ke perangkat Anda. Lagu yang tersimpan dapat diputar tanpa koneksi internet dan menggunakan 0 KB kuota data.',
      },
      {
        q: 'Kenapa iPhone memakai Web App?',
        a: 'Pada iOS, distribusi di luar App Store dibatasi ketat oleh Apple. Web App melalui Safari ("Tambah ke Layar Utama") adalah jalur resmi yang aman, ringan, dan selalu mendapat pembaruan otomatis.',
      },
      {
        q: 'Bagaimana cara melaporkan bug atau masalah?',
        a: 'Buka halaman GitHub Issues melalui tautan di footer, sertakan perangkat yang digunakan serta langkah kejadiannya agar bisa segera diperiksa.',
      },
    ],
  },
  footer: {
    tagline: 'Semua lagu dunia, tanpa menunggu.',
    links: {
      github: 'GitHub',
      webapp: 'Web App',
      releases: 'Rilis',
      issues: 'Laporkan masalah',
    },
    legal:
      'TAKT memutar konten dari sumber pihak ketiga (mis. YouTube, Audius). Ketersediaan bergantung pada penyedia dan hak cipta pemilik. TAKT tidak berafiliasi dengan YouTube atau Google.',
    backToTop: 'Kembali ke atas',
  },
};
