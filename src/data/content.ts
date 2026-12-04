/**
 * SEMUA ISI SITUS PORTOFOLIO ABDULLAH AL-HAKIM.
 */
import angkot from "../assets/karya/angkot.jpg";
import kopi from "../assets/karya/kopi.jpg";
import laras from "../assets/karya/laras.jpg";
import rimba from "../assets/karya/rimba.jpg";
import senandika from "../assets/karya/senandika.jpg";
import sniperRimba from "../assets/karya/sniper-rimba.jpg";
import warung from "../assets/karya/warung.jpg";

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
    id: "kdoc",
    judul: "KDoc Portal",
    tahun: "2026",
    ringkas: "Portal dokumen tim dengan editor kanvas bergaya Google Docs dan ekspor DomPDF.",
    peran: "Full-stack developer",
    perkakas: ["TypeScript", "HTML5 Canvas", "Laravel", "DomPDF"],
    cerita:
      "Terlibat dalam migrasi editor dokumen internal dari TipTap ke HTML5 Canvas Editor tanpa merusak dokumen lama. Saya mengerjakan konversi data, ruler margin, grafik, daftar isi, watermark, hingga optimasi ekspor PDF dari Puppeteer ke DomPDF dengan dukungan lebih dari 20 jenis font.",
    gambar: warung,
    alt: "Ilustrasi proyek KDoc Portal — manajemen dokumen dan editor kanvas.",
  },
  {
    id: "jats-editor",
    judul: "JATS Editor",
    tahun: "2026",
    ringkas: "Editor naskah ilmiah JATS XML berbasis kanvas dengan konversi DOCX via Go Worker.",
    peran: "Full-stack & canvas engineer",
    perkakas: ["TypeScript", "Canvas", "Go", "Vitest"],
    cerita:
      "Menulis dan menyunting naskah ilmiah JATS XML biasanya terasa kaku. Di ekosistem JATS Editor, saya mengimplementasikan blok kode, ruler tab stops, presisi tata letak kanvas, serta parser DOCX Track Changes berbasis worker Go yang diverifikasi lewat pengujian otomatis.",
    gambar: angkot,
    alt: "Ilustrasi proyek JATS Editor — penyunting naskah ilmiah berbasis kanvas.",
  },
  {
    id: "jats-scholar",
    judul: "JATS Scholar",
    tahun: "2026",
    ringkas: "Portal indeks publikasi ilmiah dengan panel moderasi admin dan keamanan API HMAC.",
    peran: "Full-stack developer",
    perkakas: ["Laravel", "TypeScript", "HMAC API", "OJS"],
    cerita:
      "Portal indeks untuk artikel jurnal ilmiah yang terhubung langsung ke Open Journal Systems. Saya menambahkan autentikasi Remember Me, memperkuat integrasi antar-layanan menggunakan signature API HMAC, serta menyempurnakan alur moderasi di panel admin.",
    gambar: rimba,
    alt: "Ilustrasi proyek JATS Scholar — portal indeks publikasi ilmiah.",
  },
  {
    id: "jats-viewer",
    judul: "JATS Viewer",
    tahun: "2026",
    ringkas: "Pembaca artikel ilmiah JATS XML multi-bahasa dengan rendering rumus MathJax.",
    peran: "Front-end developer",
    perkakas: ["Svelte", "Astro", "MathJax", "TypeScript"],
    cerita:
      "Menyajikan artikel ilmiah agar nyaman dibaca di layar dengan navigasi dalam bahasa Indonesia, Inggris, dan Prancis. Saya memperbaiki konsistensi navigasi multi-bahasa serta menormalisasi tampilan rumus matematika MathJax agar tetap rapi di berbagai tema OJS.",
    gambar: senandika,
    alt: "Ilustrasi proyek JATS Viewer — pembaca artikel ilmiah multi-bahasa.",
  },
  {
    id: "lisensi",
    judul: "Sistem Lisensi",
    tahun: "2026",
    ringkas: "Aplikasi manajemen lisensi multi-vendor dengan generator massal dan audit log.",
    peran: "Backend & panel developer",
    perkakas: ["PHP 8.4", "Laravel 13", "Filament", "Livewire"],
    cerita:
      "Melakukan upgrade sistem ke PHP 8.4 dan Laravel 13, merancang skema isolasi data multi-vendor lengkap dengan audit log, membangun License Generator massal, modul Rights Transfer, impor data CSV/Excel dari Service Panel, serta dasbor statistik dan laporan PDF.",
    gambar: kopi,
    alt: "Ilustrasi proyek Sistem Manajemen Lisensi multi-vendor.",
  },
  {
    id: "open-access-flow",
    judul: "Open Access Flow",
    tahun: "2026",
    ringkas: "Dasbor reviewer OJS 3.4 dan penguatan keamanan anti brute-force.",
    peran: "Full-stack & security developer",
    perkakas: ["PHP", "OJS 3.4", "PHPUnit", "Security"],
    cerita:
      "Menata ulang tampilan Reviewer Dashboard dengan tab tahapan review, metrik ketepatan waktu, dan grafik aktivitas. Di sisi keamanan, saya menerapkan proteksi login brute-force, dual-layer rate limiting pada registrasi, serta pesan galat multi-bahasa Indonesia dan Inggris.",
    gambar: laras,
    alt: "Ilustrasi proyek Open Access Flow — dasbor reviewer dan keamanan OJS 3.4.",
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
    a: "Saya membangun aplikasi web secara full-stack — dari arsitektur backend Laravel & worker Go sampai antarmuka interaktif berbasis TypeScript dan HTML5 Canvas. Fokus saya adalah membuat perangkat lunak yang rapi di bawah kap, tapi tetap enak dipakai.",
  },
  {
    q: "Pengalaman terbesar sejauh ini apa?",
    a: "Saat PKL di PT Inovasi Informatik Sinergi (OpenSynergic), saya berkontribusi lebih dari 131 commit di 6 proyek dan 9 repository — mulai dari editor dokumen kanvas, sistem lisensi Laravel 13, sampai ekosistem publikasi ilmiah OJS & JATS.",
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
