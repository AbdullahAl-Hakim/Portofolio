/**
 * SEMUA ISI SITUS PORTOFOLIO ABDULLAH AL-HAKIM.
 */
import sniperRimba from "../assets/karya/sniper-rimba.jpg";
import sonata from "../assets/karya/sonata.jpg";
import theQuintilum from "../assets/karya/the-quintilum.jpg";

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
    judul: "RIMBA Sniper 3D",
    tahun: "2026",
    ringkas: "Game berburu sniper 3D untuk Web/PWA (PC) & Android dengan balistik realistis, kamera peluru, dan bengkel senjata 3D.",
    peran: "Game & WebGL developer",
    perkakas: ["Three.js", "TypeScript", "React", "PWA", "Capacitor"],
    cerita:
      "Membangun game sniper 3D dari nol di atas Three.js dengan simulasi gravitasi, hambatan udara, arah angin, pengaturan zeroing jarak, dan kamera peluru sinematik. Dilengkapi tiga bioma 3D, tiga mode permainan (berburu bebas, misi, dan lapangan latihan), bengkel kustomisasi senapan 3D, dukungan PWA (bisa di-install di PC dan dimainkan offline), serta pemaketan APK Android otomatis lewat Capacitor dan GitHub Actions.",
    gambar: sniperRimba,
    alt: "Ilustrasi proyek RIMBA Sniper Hunter 3D — game berburu 3D berbasis Three.js, PWA, dan Capacitor.",
    tautan: [
      { label: "Main Web / Install PC (PWA)", url: "https://sniper-hunter-game.vercel.app" },
      {
        label: "Download APK Android",
        url: "https://github.com/AbdullahAl-Hakim/Sniper-Hunter-Game/releases/latest/download/rimba-sniper-hunter.apk",
      },
      { label: "GitHub", url: "https://github.com/AbdullahAl-Hakim/Sniper-Hunter-Game" },
    ],
  },
  {
    id: "the-quintilum",
    judul: "The Quintilum",
    tahun: "2026",
    ringkas: "Game survival horror 3D untuk Web & Android dengan multiplayer P2P, peta multi-lantai, teka-teki, dan audio prosedural.",
    peran: "Game & WebGL developer",
    perkakas: ["Three.js", "TypeScript", "React", "PeerJS", "Capacitor"],
    cerita:
      "Membangun game horor 3D dari nol di atas Three.js lengkap dengan peta multi-lantai dan blueprint, sistem teka-teki, catatan misteri, AI entitas, audio prosedural, serta mode multiplayer peer-to-peer lewat PeerJS. Dilengkapi kontrol sentuh mobile, pengaturan kualitas grafis dan tingkat kesulitan, serta build APK Android resmi melalui Capacitor.",
    gambar: theQuintilum,
    alt: "Ilustrasi proyek The Quintilum — game survival horror 3D berbasis Three.js, PeerJS, dan Capacitor.",
    tautan: [
      {
        label: "Download APK Android",
        url: "https://github.com/AbdullahAl-Hakim/The-Quintilum/releases/latest",
      },
      { label: "GitHub", url: "https://github.com/AbdullahAl-Hakim/The-Quintilum" },
    ],
  },
  {
    id: "sonata",
    judul: "Sonata",
    tahun: "2026",
    ringkas: "Pemutar musik pribadi lintas platform (Android APK & Web) berbentuk monorepo dengan unduhan offline, lirik, dan asisten AI.",
    peran: "Full-stack & mobile developer",
    perkakas: ["React Native", "Expo", "TypeScript", "React", "FastAPI", "Python"],
    cerita:
      "Membangun aplikasi pemutar musik pribadi dalam struktur monorepo: aplikasi Android utama (Expo & React Native) dengan pemutaran latar belakang, unduhan offline, playlist dan koleksi pribadi, lirik, sleep timer, serta AI Music Assistant berbasis Gemini — berdampingan dengan Web Player (Vite + React), paket shared TypeScript, dan backend streaming Python FastAPI.",
    gambar: sonata,
    alt: "Ilustrasi proyek Sonata — aplikasi pemutar musik pribadi untuk Android dan Web.",
    tautan: [
      { label: "GitHub", url: "https://github.com/AbdullahAl-Hakim/Sonata" },
    ],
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
