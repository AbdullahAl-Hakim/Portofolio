/**
 * SEMUA ISI SITUS PORTOFOLIO ABDULLAH AL-HAKIM.
 */
import laras from "../assets/karya/laras.jpg";
import sniperRimba from "../assets/karya/sniper-rimba.jpg";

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
    id: "gymtracker",
    judul: "GymTracker",
    tahun: "2026",
    ringkas: "Aplikasi Android pelacak latihan gym dengan riwayat, statistik, PR, dan pengingat istirahat.",
    peran: "Mobile developer",
    perkakas: ["React Native", "TypeScript", "SQLite", "Notifee"],
    cerita:
      "Membangun aplikasi pelacak latihan gym untuk Android dari nol dengan React Native. Fitur utamanya mencakup daftar workout dan pustaka latihan, sesi latihan dengan rest timer, riwayat, statistik mingguan, deteksi personal record, pencatatan berat badan, notifikasi, serta backup dan restore data. Data disimpan lokal di SQLite sehingga bisa dipakai tanpa internet.",
    gambar: laras,
    alt: "Ilustrasi proyek GymTracker — aplikasi Android pelacak latihan gym.",
  },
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
];

export const tanya = [
  {
    q: "Sebenarnya kamu ngerjain apa?",
    a: "Saya membangun aplikasi web, game, dan aplikasi mobile — dari antarmuka interaktif berbasis TypeScript dan WebGL sampai aplikasi Android dengan React Native. Fokus saya adalah membuat perangkat lunak yang rapi di bawah kap, tapi tetap enak dipakai.",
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
    a: "Bikin eksperimen animasi dokumenter 3D di Blender untuk YouTube Shorts, ngoprek tampilan Linux biar makin nyaman dipakai kerja, dan kadang iseng merakit prototipe game simulasi atau asisten AI.",
  },
];

/** Frekuensi mendekati laras pelog, dari rendah ke tinggi. */
export const kemampuan = [
  { nama: "TypeScript & Frontend", kunci: "a", hz: 294, catatan: "React, Svelte, dan Astro untuk antarmuka yang cepat, rapi, dan bertipe jelas." },
  { nama: "PHP 8.4 & Laravel 13", kunci: "s", hz: 314, catatan: "Backend terstruktur dengan Filament, Livewire, serta arsitektur multi-vendor." },
  { nama: "HTML5 Canvas & Editor", kunci: "d", hz: 345, catatan: "Ruler margin, tata letak presisi, dan editor dokumen interaktif di peramban." },
  { nama: "Go (Golang) Worker", kunci: "f", hz: 404, catatan: "Pemrosesan dokumen berat dan konversi DOCX Track Changes ke JATS XML." },
  { nama: "OJS & Ekosistem JATS", kunci: "z", hz: 440, catatan: "Publikasi ilmiah digital, plugin OJS 3.4, dan normalisasi rumus MathJax." },
  { nama: "Keamanan Web", kunci: "x", hz: 466, catatan: "Signature API HMAC, proteksi anti brute-force, dan dual-layer rate limiting." },
  { nama: "Automated Testing", kunci: "c", hz: 514, catatan: "PHPUnit, Vitest, Node Test, dan Go Test untuk menjaga kualitas sebelum merge." },
  { nama: "Linux, Docker & 3D", kunci: "v", hz: 588, catatan: "Workflow harian di Linux & Docker, plus eksperimen animasi 3D di Blender." },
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
