/**
 * SEMUA ISI SITUS PORTOFOLIO ABDULLAH AL-HAKIM.
 */
import devsweepLive from "../assets/rilis/previews/devsweep-live.png";
import portguardLive from "../assets/rilis/previews/portguard-live.png";
import quintilumLive from "../assets/rilis/previews/quintilum-live.png";
import sniperLive from "../assets/rilis/previews/sniper-live.png";
import sonataDesktop from "../assets/rilis/sonata/desktop.png";

export const profil = {
  nama: "Abdullah Al-Hakim",
  panggilan: "Hakim",
  peran: "Full-stack developer & perancang web interaktif",
  kota: "Banjarmasin, Indonesia",
  status: "Siswa XII RPL SMKN 4 · Terbuka untuk kolaborasi",
  email: "abdullahalhakim555@gmail.com",
  sosial: [
    { label: "GitHub", url: "https://github.com/AbdullahAl-Hakim" },
  ],
};

export type Karya = {
  id: string;
  rilisId?: string;
  judul: string;
  tahun: string;
  ringkas: string;
  peran: string;
  perkakas: string[];
  cerita: string;
  gambar: string;
  alt: string;
  tautan?: { label: string; url: string }[];
};

export const karya: Karya[] = [
  {
    id: "rimba-sniper",
    rilisId: "rimba-sniper",
    judul: "RIMBA Sniper 3D",
    tahun: "2026",
    ringkas: "Game berburu sniper 3D untuk Web/PWA (PC) & Android dengan balistik realistis, kamera peluru, dan bengkel senjata 3D.",
    peran: "Game & WebGL developer",
    perkakas: ["Three.js", "TypeScript", "React", "PWA", "Capacitor"],
    cerita:
      "Membangun game sniper 3D dari nol di atas Three.js dengan simulasi gravitasi, hambatan udara, arah angin, pengaturan zeroing jarak, dan kamera peluru sinematik. Dilengkapi tiga bioma 3D, tiga mode permainan (berburu bebas, misi, dan lapangan latihan), bengkel kustomisasi senapan 3D, dukungan PWA (bisa di-install di PC dan dimainkan offline), serta pemaketan APK Android otomatis lewat Capacitor dan GitHub Actions.",
    gambar: sniperLive,
    alt: "Tangkapan layar langsung RIMBA Sniper Hunter 3D — game berburu 3D berbasis Three.js, PWA, dan Capacitor.",
    tautan: [
      { label: "GitHub", url: "https://github.com/AbdullahAl-Hakim/Sniper-Hunter-Game" },
      { label: "Main Web / PWA", url: "https://sniper-hunter-game.vercel.app" },
    ],
  },
  {
    id: "the-quintilum",
    rilisId: "the-quintilum",
    judul: "The Quintilum",
    tahun: "2026",
    ringkas: "Game survival horror 3D untuk Web & Android dengan multiplayer P2P, peta multi-lantai, teka-teki, dan audio prosedural.",
    peran: "Game & WebGL developer",
    perkakas: ["Three.js", "TypeScript", "React", "PeerJS", "Capacitor"],
    cerita:
      "Membangun game horor 3D dari nol di atas Three.js lengkap dengan peta multi-lantai dan blueprint, sistem teka-teki, catatan misteri, AI entitas, audio prosedural, serta mode multiplayer peer-to-peer lewat PeerJS. Dilengkapi kontrol sentuh mobile, pengaturan kualitas grafis dan tingkat kesulitan, serta build APK Android resmi melalui Capacitor.",
    gambar: quintilumLive,
    alt: "Tangkapan layar langsung The Quintilum — game survival horror 3D berbasis Three.js, PeerJS, dan Capacitor.",
    tautan: [
      { label: "GitHub", url: "https://github.com/AbdullahAl-Hakim/The-Quintilum" },
    ],
  },
  {
    id: "sonata",
    rilisId: "sonata",
    judul: "Sonata",
    tahun: "2026",
    ringkas: "Pemutar musik pribadi lintas platform (Android APK, Desktop Rust/Tauri, & Web) dengan unduhan offline, Sonata AI lokal, dan Sonata Connect (remote HP via QR & sync 1 akun).",
    peran: "Full-stack, desktop & mobile developer",
    perkakas: ["Rust", "Tauri", "React Native", "Expo", "TypeScript", "React"],
    cerita:
      "Membangun ekosistem pemutar musik pribadi dalam struktur monorepo: aplikasi Android (Expo & React Native) dan aplikasi Desktop native mandiri (Rust + Tauri v2 + Axum) tanpa perlu backend eksternal. Dilengkapi unduhan offline, lirik, sleep timer, Smart Shuffle, 6 tema warna, Sonata AI lokal (OCR on-device ML Kit & impor playlist), serta Sonata Connect untuk remote control ala Spotify Connect via QR Code, handoff pemutaran HP ↔ Laptop, dan sinkronisasi library 1 akun secara real-time.",
    gambar: sonataDesktop,
    alt: "Tangkapan layar langsung Sonata Desktop — aplikasi pemutar musik pribadi untuk Android, Desktop, dan Web.",
    tautan: [
      { label: "GitHub", url: "https://github.com/AbdullahAl-Hakim/Sonata" },
    ],
  },
  {
    id: "devsweep",
    rilisId: "devsweep",
    judul: "devsweep",
    tahun: "2026",
    ringkas: "Disk sweeper & full-disk explorer TUI super cepat untuk Linux berbasis Rust dan Ratatui.",
    peran: "Systems & CLI developer",
    perkakas: ["Rust", "Ratatui", "Rayon", "Crossterm", "Linux"],
    cerita:
      "Utilitas terminal Rust dengan dua mode dalam satu binary ringkas: Dev Sweep untuk membersihkan artefak proyek (node_modules, Rust target, Gradle, pacman, Docker) dan Full Disk Explorer untuk memetakan seluruh partisi `/` secara paralel dengan update tree in-memory instan, proteksi path sistem kritis, serta mode --dry-run.",
    gambar: devsweepLive,
    alt: "Tangkapan layar langsung devsweep — disk sweeper & explorer TUI Rust di Linux.",
    tautan: [
      { label: "GitHub", url: "https://github.com/AbdullahAl-Hakim/devsweep" },
    ],
  },
  {
    id: "portguard",
    rilisId: "portguard",
    judul: "portguard",
    tahun: "2026",
    ringkas: "Control center TUI Linux untuk memantau port aktif, RAM per PID, Docker, dan multi-service project.",
    peran: "Systems & CLI developer",
    perkakas: ["Rust", "Ratatui", "Linux /proc", "Docker CLI"],
    cerita:
      "Tool terminal Rust + Ratatui untuk memantau seluruh port lokal beserta konsumsi RAM per PID, mengontrol container Docker (start, stop, restart, logs), serta menyalakan seluruh stack proyek monorepo dan docker-compose dari satu layar lengkap dengan auto-detect port dari log live.",
    gambar: portguardLive,
    alt: "Tangkapan layar langsung portguard — monitor port, RAM, Docker, dan project stack TUI Rust.",
    tautan: [
      { label: "GitHub", url: "https://github.com/AbdullahAl-Hakim/portguard" },
    ],
  },
];

export type JejakKategori = "pendidikan" | "pengalaman" | "pencapaian";

export type Jejak = {
  id: string;
  kategori: JejakKategori;
  periode: string;
  judul: string;
  instansi: string;
  lokasi?: string;
  ringkas: string;
  poin: string[];
  tag?: string[];
  aktif?: boolean;
  /** Jika diisi, pencapaian ini dapat langsung membuka kartu proyek terkait di bagian #karya. */
  karyaId?: string;
};

export const jejak: Jejak[] = [
  {
    id: "smkn4-rpl",
    kategori: "pendidikan",
    periode: "2023 – Sekarang",
    judul: "Rekayasa Perangkat Lunak (RPL)",
    instansi: "SMKN 4 Banjarmasin",
    lokasi: "Banjarmasin",
    ringkas:
      "Menempuh pendidikan kejuruan di jurusan Rekayasa Perangkat Lunak dengan fokus pengembangan aplikasi web, mobile, dan rekayasa perangkat lunak.",
    poin: [
      "Mempelajari fondasi pemrograman, basis data relasional, arsitektur web full-stack, serta pengujian perangkat lunak.",
      "Membangun proyek eksperimental lintas platform mulai dari aplikasi web interaktif, game 3D WebGL, hingga aplikasi Android.",
      "Membiasakan alur kerja Git, branch terfokus, serta lingkungan pengembangan Linux dan Docker.",
    ],
    tag: ["XII RPL", "Web & Mobile", "Rekayasa Perangkat Lunak"],
    aktif: true,
  },
  {
    id: "pkl-opensynergic",
    kategori: "pengalaman",
    periode: "2025 – 2026",
    judul: "PKL — Full-Stack Developer",
    instansi: "PT Inovasi Informatik Sinergi (OpenSynergic)",
    lokasi: "Praktik Kerja Lapangan",
    ringkas:
      "Berkontribusi langsung pada proyek produksi perusahaan bersama tim, mulai dari editor dokumen kanvas hingga ekosistem publikasi ilmiah.",
    poin: [
      "Ikut mengerjakan editor dokumen berbasis HTML5 Canvas dengan presisi tata letak tinggi.",
      "Mengembangkan dan merawat sistem lisensi berbasis Laravel dengan pengujian otomatis (PHPUnit).",
      "Terlibat di ekosistem publikasi ilmiah OJS 3.4, konversi JATS XML, serta normalisasi rumus MathJax.",
    ],
    tag: ["Laravel", "TypeScript", "HTML5 Canvas", "OJS & JATS", "PHPUnit"],
  },
  {
    id: "pencapaian-rimba-sniper",
    kategori: "pencapaian",
    periode: "2026",
    judul: "Merilis RIMBA Sniper 3D (Web/PWA & APK Android)",
    instansi: "Proyek Pribadi",
    ringkas:
      "Membangun game berburu sniper 3D dari nol dengan simulasi balistik realistis, tiga bioma, dan build APK Android otomatis via GitHub Actions.",
    poin: [
      "Simulasi fisika gravitasi, hambatan udara, arah angin, zeroing jarak, dan kamera peluru sinematik.",
      "Mendukung instalasi PWA offline di PC sekaligus pemaketan APK Android melalui Capacitor.",
    ],
    tag: ["Three.js", "TypeScript", "PWA", "Capacitor"],
    karyaId: "rimba-sniper",
  },
  {
    id: "pencapaian-the-quintilum",
    kategori: "pencapaian",
    periode: "2026",
    judul: "Merilis The Quintilum (3D Survival Horror Multiplayer)",
    instansi: "Proyek Pribadi",
    ringkas:
      "Merancang game survival horror 3D multi-lantai lengkap dengan AI entitas, audio prosedural, dan mode multiplayer P2P lintas perangkat.",
    poin: [
      "Implementasi multiplayer peer-to-peer tanpa server pusat menggunakan PeerJS.",
      "Dilengkapi kontrol sentuh mobile, pengaturan kualitas grafis, dan rilis APK Android resmi.",
    ],
    tag: ["Three.js", "PeerJS", "WebGL", "Capacitor"],
    karyaId: "the-quintilum",
  },
  {
    id: "pencapaian-sonata",
    kategori: "pencapaian",
    periode: "2026",
    judul: "Membangun Sonata (Android, Desktop Rust/Tauri, & Sonata Connect)",
    instansi: "Proyek Pribadi",
    ringkas:
      "Menyatukan aplikasi Android offline-first, aplikasi Desktop native mandiri berbasis Rust + Tauri v2, Web Player, serta fitur Sonata Connect dalam satu monorepo.",
    poin: [
      "Mendukung pemutaran latar belakang, unduhan offline lintas platform, 6 tema, lirik, sleep timer, dan Sonata AI lokal (on-device ML Kit OCR).",
      "Dilengkapi Sonata Connect berbasis WebSocket LAN (pairing QR Code) untuk remote control Laptop dari HP, handoff playback, dan sinkronisasi 1 akun real-time.",
    ],
    tag: ["Rust", "Tauri", "React Native", "Sonata Connect"],
    karyaId: "sonata",
  },
];

export const tanya = [
  {
    q: "Sebenarnya kamu ngerjain apa?",
    a: "Saya membangun aplikasi web, game 3D, dan aplikasi mobile offline-first — dari antarmuka interaktif berbasis TypeScript dan Three.js/WebGL, aplikasi Android dengan React Native/Expo dan Capacitor, sampai layanan backend dengan Laravel, Go, dan Python FastAPI. Fokus saya adalah perangkat lunak yang rapi di bawah kap, tapi tetap enak dipakai.",
  },
  {
    q: "Pengalaman terbesar sejauh ini apa?",
    a: "Saat PKL di PT Inovasi Informatik Sinergi (OpenSynergic), saya ikut berkontribusi pada beberapa proyek milik perusahaan — mulai dari editor dokumen kanvas, sistem lisensi Laravel, sampai ekosistem publikasi ilmiah OJS & JATS. Proyek-proyek itu milik tim dan perusahaan, bukan karya pribadi, jadi tidak saya pajang di bagian karya.",
  },
  {
    q: "Kenapa situs harus “bisa diajak main”?",
    a: "Karena orang lebih ingat apa yang mereka coba daripada apa yang sekadar mereka baca. Ketika sebuah antarmuka merespons sentuhan, gerak kursor, atau eksperimen kecil, halaman web terasa hidup — bukan cuma brosur statis.",
  },
  {
    q: "Kalau ngerjain proyek, alur kerjanya gimana?",
    a: "Mulai dari membaca konteks dan kode yang ada, memecah fitur jadi modul kecil, lalu kerjakan di branch terfokus. Setiap perubahan selalu diuji dengan automated test (PHPUnit, Vitest, atau Go Test) sebelum masuk pull request.",
  },
  {
    q: "Apa yang nggak kamu kerjain?",
    a: "Kode tambal-sulam tanpa pengujian yang bikin fitur lain rusak, pola antarmuka yang menjebak pengguna, dan proyek yang sekadar ganti logo template tanpa peduli kualitasnya.",
  },
  {
    q: "Di luar ngoding ngapain?",
    a: "Bikin eksperimen animasi dokumenter 3D di Blender untuk YouTube Shorts, ngoprek tampilan Linux biar makin nyaman dipakai kerja, dan merakit prototipe game simulasi atau asisten AI.",
  },
];

/** Frekuensi mendekati laras pelog, dari rendah ke tinggi. */
export const kemampuan = [
  { nama: "TypeScript & Frontend", kunci: "a", hz: 294, catatan: "React, Svelte, Astro, dan Vite untuk antarmuka yang cepat, rapi, dan bertipe jelas." },
  { nama: "React Native & Mobile", kunci: "s", hz: 314, catatan: "Aplikasi Android offline-first dengan Expo, React Native, Capacitor, dan build APK otomatis." },
  { nama: "Three.js, WebGL & 3D", kunci: "d", hz: 345, catatan: "Game 3D di peramban & mobile dengan fisika balistik, peta multi-lantai, dan multiplayer PeerJS." },
  { nama: "PHP 8.4 & Laravel 13", kunci: "f", hz: 404, catatan: "Backend terstruktur dengan Filament, Livewire, keamanan HMAC, serta arsitektur multi-vendor." },
  { nama: "Python & Go Backend", kunci: "z", hz: 440, catatan: "Layanan API FastAPI untuk streaming & AI, serta worker Go untuk konversi dokumen JATS XML." },
  { nama: "Canvas & Publikasi OJS", kunci: "x", hz: 466, catatan: "Editor dokumen HTML5 Canvas presisi, ekosistem OJS 3.4, dan normalisasi rumus MathJax." },
  { nama: "Automated Testing", kunci: "c", hz: 514, catatan: "PHPUnit, Vitest, Node Test, dan Go Test untuk menjaga kualitas kode sebelum merge." },
  { nama: "Linux, Docker & Blender", kunci: "v", hz: 588, catatan: "Workflow harian di Linux & Docker, CI/CD GitHub Actions, plus animasi 3D di Blender." },
];

export const pesan = {
  niat: [
    "membangun aplikasi web baru",
    "merombak sistem atau front-end yang ada",
    "mengajak kolaborasi proyek",
    "ngobrol dulu saja",
  ],
  waktu: ["santai saja", "dalam satu–dua bulan", "secepatnya"],
};
