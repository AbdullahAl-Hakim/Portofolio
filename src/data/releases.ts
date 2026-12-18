import sonataHome from "../assets/rilis/sonata/home.jpg";
import sonataLibrary from "../assets/rilis/sonata/library.jpg";
import sonataConnect from "../assets/rilis/sonata/connect.jpg";
import sonataAi from "../assets/rilis/sonata/ai.jpg";
import sonataDesktop from "../assets/rilis/sonata/desktop.png";
import sniperImg from "../assets/karya/sniper-rimba.jpg";
import sniperLive from "../assets/rilis/previews/sniper-live.png";
import sniperLatihan from "../assets/rilis/sniper/latihan.jpg";
import sniperLembah from "../assets/rilis/sniper/lembah.jpg";
import sniperSavana from "../assets/rilis/sniper/savana.jpg";
import sniperSalju from "../assets/rilis/sniper/salju.jpg";
import quintilumImg from "../assets/karya/the-quintilum.jpg";
import quintilumLive from "../assets/rilis/previews/quintilum-live.png";
import devsweepLive from "../assets/rilis/previews/devsweep-live.png";
import portguardLive from "../assets/rilis/previews/portguard-live.png";

export type PlatformKind = "android" | "linux" | "windows";
export type AppCategory = "all" | "android" | "desktop" | "game" | "cli";

export interface ReleaseAsset {
  name: string;
  label: string;
  platform: PlatformKind;
  format: string;
  sizeBytes: number;
  downloads: number;
  url: string;
}

export interface AppScreenshot {
  src: string;
  caption: string;
  device: "mobile" | "desktop";
}

export interface TerminalPreviewTab {
  tab: string;
  lines: string[];
}

export interface AppEntry {
  id: string;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  story: string;
  repo: string;
  category: Exclude<AppCategory, "all">[];
  version: string;
  updatedAt: string;
  image?: string;
  screenshots: AppScreenshot[];
  terminalPreviews?: TerminalPreviewTab[];
  featured?: boolean;
  stack: string[];
  requirements: string;
  highlights: { title: string; detail: string }[];
  installHint: string;
  cliCommand?: string;
  changelog: string[];
  assets: ReleaseAsset[];
}

export const PORTFOLIO_URL = "https://github.com/AbdullahAl-Hakim";

export const INITIAL_APPS: AppEntry[] = [
  {
    id: "sonata",
    name: "Sonata",
    shortName: "Sonata",
    tagline: "Pemutar musik lintas perangkat dengan offline download & Sonata Connect.",
    description:
      "Aplikasi musik pribadi buatan Hakim untuk Android, Linux, dan Windows. Dilengkapi engine streaming & offline download paralel, 6 pilihan tema, serta Sonata Connect untuk kontrol pemutaran dan volume antar HP dan Laptop secara real-time.",
    story:
      "Dibangun supaya bisa dengar musik tanpa iklan, simpan lagu offline secara cepat, dan pindah kontrol pemutaran dari HP Android ke Laptop Linux dalam satu ketukan lewat QR Code.",
    repo: "AbdullahAl-Hakim/Sonata",
    category: ["android", "desktop"],
    version: "v0.5.2",
    updatedAt: "2026-12-18",
    image: sonataDesktop,
    featured: true,
    stack: ["Tauri v2", "Rust", "React Native", "TypeScript", "WebSocket"],
    requirements: "Android 10+ (arm64) · Linux x86_64 · Windows 10/11",
    screenshots: [
      {
        src: sonataHome,
        caption: "Android APK — Home & Quick Picks",
        device: "mobile",
      },
      {
        src: sonataLibrary,
        caption: "Android APK — Offline Library & Playlists",
        device: "mobile",
      },
      {
        src: sonataConnect,
        caption: "Android APK — Sonata Connect Device Handoff",
        device: "mobile",
      },
      {
        src: sonataAi,
        caption: "Android APK — Local AI & Smart Discovery",
        device: "mobile",
      },
      {
        src: sonataDesktop,
        caption: "Linux / Windows Desktop — Tauri v2 Client",
        device: "desktop",
      },
    ],
    highlights: [
      {
        title: "Sonata Connect (HP ↔ Laptop)",
        detail:
          "Scan QR untuk menghubungkan HP dan Desktop: pindah output audio, atur volume Desktop lewat tombol fisik HP, dan kontrol antrean real-time.",
      },
      {
        title: "Offline Parallel Engine",
        detail:
          "Unduh lagu dan playlist untuk diputar tanpa internet dengan mekanisme Range chunks paralel yang cepat.",
      },
      {
        title: "Native Multi-Platform",
        detail:
          "Satu ekosistem untuk Android APK (arm64), Linux (AppImage & DEB), dan Windows (EXE & MSI).",
      },
      {
        title: "6 Tema & Tanpa Iklan",
        detail:
          "Antarmuka bersih tanpa iklan, persistensi pemutaran otomatis, dan pencarian cepat.",
      },
    ],
    installHint:
      "Android: buka file .apk yang selesai diunduh lalu izinkan instalasi dari browser. Linux: jalankan `chmod +x Sonata*.AppImage && ./Sonata*.AppImage`.",
    changelog: [
      "Remote Equalizer Laptop 10-band & 8 preset langsung dari HP via Sonata Connect",
      "Antrean ala Spotify (Sedang Diputar & Berikutnya) yang sinkron dua arah HP ↔ Laptop",
      "Reset antrean otomatis saat memilih lagu baru dari Pencarian / Baru Diputar",
    ],
    assets: [
      {
        name: "Sonata-v0.5.2-arm64.apk",
        label: "Android APK (arm64)",
        platform: "android",
        format: "APK",
        sizeBytes: 129473278,
        downloads: 0,
        url: "https://github.com/AbdullahAl-Hakim/Sonata/releases/download/v0.5.2/Sonata-v0.5.2-arm64.apk",
      },
      {
        name: "Sonata_0.5.2_amd64.AppImage",
        label: "Linux AppImage",
        platform: "linux",
        format: "AppImage",
        sizeBytes: 93481464,
        downloads: 0,
        url: "https://github.com/AbdullahAl-Hakim/Sonata/releases/download/v0.5.2/Sonata_0.5.2_amd64.AppImage",
      },
      {
        name: "Sonata_0.5.2_amd64.deb",
        label: "Linux Debian / Ubuntu",
        platform: "linux",
        format: "DEB",
        sizeBytes: 3869814,
        downloads: 0,
        url: "https://github.com/AbdullahAl-Hakim/Sonata/releases/download/v0.5.2/Sonata_0.5.2_amd64.deb",
      },
      {
        name: "Sonata_0.5.2_x64-setup.exe",
        label: "Windows Installer",
        platform: "windows",
        format: "EXE",
        sizeBytes: 2525989,
        downloads: 0,
        url: "https://github.com/AbdullahAl-Hakim/Sonata/releases/download/v0.5.2/Sonata_0.5.2_x64-setup.exe",
      },
    ],
  },
  {
    id: "rimba-sniper",
    name: "RIMBA Sniper Hunter",
    shortName: "RIMBA Sniper",
    tagline: "Game 3D sniper hutan ringan yang dirancang khusus untuk kontrol sentuh Android.",
    description:
      "Game 3D marksman single-player buatan Hakim dengan atmosfer hutan rimba, mode scope bidikan presisi, dan performa stabil di HP Android kelas menengah.",
    story:
      "Dirancang agar ukuran APK tetap ringkas (~13 MB) dan bisa dimainkan 100% offline tanpa iklan maupun koneksi internet.",
    repo: "AbdullahAl-Hakim/Sniper-Hunter-Game",
    category: ["android", "game"],
    version: "v1.0.16",
    updatedAt: "2026-12-04",
    image: sniperLive,
    stack: ["Three.js / WebGL", "Capacitor", "TypeScript", "Android APK"],
    requirements: "Android 9+ · ~14 MB ruang kosong · Offline",
    screenshots: [
      {
        src: sniperLive,
        caption: "RIMBA Sniper Hunter — Live Menu Utama & Mode Berburu",
        device: "desktop",
      },
      {
        src: sniperImg,
        caption: "RIMBA Sniper Hunter — Cover & Hutan Rimba",
        device: "desktop",
      },
      {
        src: sniperLatihan,
        caption: "Arena Latihan — Target & Kalibrasi Scope",
        device: "desktop",
      },
      {
        src: sniperLembah,
        caption: "Map Lembah — Misi Berburu Jarak Menengah",
        device: "desktop",
      },
      {
        src: sniperSavana,
        caption: "Map Savana — Medan Terbuka & Jarak Jauh",
        device: "desktop",
      },
      {
        src: sniperSalju,
        caption: "Map Salju — Visibilitas Tinggi & Cuaca Dingin",
        device: "desktop",
      },
    ],
    highlights: [
      {
        title: "APK Ringan (~13 MB)",
        detail: "Cepat diunduh dan langsung siap dimainkan tanpa tambahan data OBB.",
      },
      {
        title: "Kontrol Scope Responsif",
        detail: "Sensitivitas bidikan dan HUD disesuaikan untuk layar sentuh smartphone.",
      },
      {
        title: "100% Offline",
        detail: "Tidak butuh login, tidak ada iklan, dan bisa dimainkan kapan saja.",
      },
      {
        title: "Optimasi Mid-Range",
        detail: "Rendering 3D ringan agar tetap mulus dan hemat baterai di HP Android harian.",
      },
    ],
    installHint:
      "Download file `rimba-sniper-hunter.apk` langsung di HP Android, tap file yang selesai diunduh, lalu klik Install.",
    changelog: [
      "Optimasi rendering 3D untuk perangkat Android kelas menengah",
      "Penyempurnaan sensitivitas scope dan tempo misi",
    ],
    assets: [
      {
        name: "rimba-sniper-hunter.apk",
        label: "Android APK",
        platform: "android",
        format: "APK",
        sizeBytes: 13864631,
        downloads: 2,
        url: "https://github.com/AbdullahAl-Hakim/Sniper-Hunter-Game/releases/download/latest/rimba-sniper-hunter.apk",
      },
    ],
  },
  {
    id: "the-quintilum",
    name: "The Quintilum",
    shortName: "Quintilum",
    tagline: "Game horor 3D atmosferik ukuran super ringkas untuk Android.",
    description:
      "Pengalaman horor 3D standalone buatan Hakim yang memadukan pencahayaan gelap, eksplorasi ruangan, dan audio imersif dalam paket APK berukuran hanya ~7 MB.",
    story:
      "Eksperimen membangun atmosfer horor 3D yang intens namun tetap muat dalam ukuran APK di bawah 10 MB untuk perangkat mobile.",
    repo: "AbdullahAl-Hakim/The-Quintilum",
    category: ["android", "game"],
    version: "v0.2.5",
    updatedAt: "2026-12-11",
    image: quintilumLive,
    stack: ["3D WebGL", "TypeScript", "Capacitor", "Android APK"],
    requirements: "Android 10+ · ~8 MB ruang kosong · Disarankan pakai headset",
    screenshots: [
      {
        src: quintilumLive,
        caption: "The Quintilum — Live WebGL 3D Menu & Atmosfer Horor",
        device: "desktop",
      },
      {
        src: quintilumImg,
        caption: "The Quintilum — Visual & Lighting Preview",
        device: "desktop",
      },
    ],
    highlights: [
      {
        title: "Ukuran Super Ringkas (7.3 MB)",
        detail: "Salah satu game 3D horor paling ringan untuk langsung dicoba di Android.",
      },
      {
        title: "Pencahayaan & Audio Atmosferik",
        detail: "Fokus pada nuansa gelap dan efek suara untuk ketegangan maksimal.",
      },
      {
        title: "Standalone APK",
        detail: "Cukup install satu file APK, langsung main offline tanpa setup tambahan.",
      },
      {
        title: "Kontrol Mobile Khusus",
        detail: "Navigasi kamera dan interaksi dirancang nyaman untuk dua ibu jari.",
      },
    ],
    installHint:
      "Download `Quintilum-v0.2.5.apk` di HP Android 10+, buka filenya, dan izinkan pemasangan dari sumber browser.",
    changelog: [
      "Build Android APK ringkas 7.3 MB",
      "Peningkatan atmosfer pencahayaan dan kontrol sentuh",
    ],
    assets: [
      {
        name: "Quintilum-v0.2.5.apk",
        label: "Android APK",
        platform: "android",
        format: "APK",
        sizeBytes: 7614009,
        downloads: 1,
        url: "https://github.com/AbdullahAl-Hakim/The-Quintilum/releases/download/v0.2.5/Quintilum-v0.2.5.apk",
      },
    ],
  },
  {
    id: "devsweep",
    name: "devsweep",
    shortName: "devsweep",
    tagline: "Disk sweeper & full-disk explorer TUI super cepat untuk Linux (Rust).",
    description:
      "Utilitas terminal Rust + Ratatui buatan Hakim dengan 2 mode: Dev Sweep untuk membersihkan artefak proyek (node_modules, Rust target, Gradle, pacman, Docker) dan Full Disk Explorer untuk memetakan seluruh partisi `/`.",
    story:
      "Lahir dari kebutuhan membersihkan disk laptop Arch Linux yang penuh 97% dalam hitungan detik tanpa takut salah hapus folder sistem.",
    repo: "AbdullahAl-Hakim/devsweep",
    category: ["cli", "desktop"],
    version: "v0.1.0",
    updatedAt: "2026-12-17",
    image: devsweepLive,
    stack: ["Rust", "Ratatui", "Rayon", "Crossterm", "Linux"],
    requirements: "Linux x86_64 · Rust Cargo (untuk build dari source)",
    screenshots: [
      {
        src: devsweepLive,
        caption: "devsweep — Live Rust TUI (Dev Sweep Mode)",
        device: "desktop",
      },
    ],
    terminalPreviews: [
      {
        tab: "1 · Dev Sweep",
        lines: [
          " devsweep │ [1 Dev Sweep]  2 Full Disk (/)      Disk / █████████░ 135/146 GiB (92%) • 3.4 GiB free",
          " Filter: [All] Project Cache Archive System  │  Sort: Size (Largest)",
          "──────────────────────────────────────────────────────────────────────────────────────────────────",
          " SEL   SIZE        CAT       KIND            AGE      PATH",
          "  ●    9.25 GiB    CACHE     gradle cache    2h ago   ~/.gradle/caches",
          "  ●    8.51 GiB    PROJECT   rust target     2d ago   ~/My Profile/music-app/.../src-tauri/target",
          "  ○    2.66 GiB    PROJECT   node_modules    11d ago  ~/My Profile/pet-assistant/node_modules",
          "  ○    2.24 GiB    PROJECT   gradle/build    11d ago  ~/My Profile/pet-assistant/android/app/build",
          "  ○    766.7 MiB   CACHE     npm cache       5d ago   ~/.npm",
          "──────────────────────────────────────────────────────────────────────────────────────────────────",
          " Dev Sweep ready: 133 items (44.94 GiB reclaimable)  │  [Space] Select  [d] Delete  [q] Quit",
        ],
      },
      {
        tab: "2 · Full Disk (/)",
        lines: [
          " devsweep │  1 Dev Sweep  [2 Full Disk (/)]     Disk / █████████░ 135/146 GiB (92%) • 3.4 GiB free",
          " Path: /  (135.37 GiB)",
          "──────────────────────────────────────────────────────────────────────────────────────────────────",
          " SIZE        SHARE                TYPE   AGE      NAME",
          " 92.48 GiB   ███████░░░  68.3%    DIR    1h ago   home",
          " 15.23 GiB   █░░░░░░░░░  11.2%    DIR    4h ago   var",
          " 14.84 GiB   █░░░░░░░░░  11.0%    DIR    2d ago   usr",
          "  8.00 GiB   █░░░░░░░░░   5.9%    FILE   3mo ago  swapfile",
          "  3.45 GiB   ░░░░░░░░░░   2.5%    DIR    1mo ago  opt",
          "──────────────────────────────────────────────────────────────────────────────────────────────────",
          " [Enter/l] Open  [Bksp/h] Up  [d] Delete (in-memory update)  [r] Rescan  [q] Quit",
        ],
      },
    ],
    highlights: [
      {
        title: "2 Mode dalam 1 Binary (1.3 MB)",
        detail: "Pindah instan antara Dev Sweep (`1`) dan Full Disk Explorer (`2`).",
      },
      {
        title: "Update Tree In-Memory Instan",
        detail: "Setelah menghapus folder di mode Full Disk, ukuran langsung ter-update tanpa rescan ulang.",
      },
      {
        title: "Scanning Multi-Core (Rayon)",
        detail: "Memanfaatkan semua thread CPU sambil melewati virtual FS (`/proc`, `/sys`, `/dev`).",
      },
      {
        title: "Proteksi Path Kritis & Dry-Run",
        detail: "Blokir otomatis path sistem OS dan tersedia flag `--dry-run` untuk simulasi aman.",
      },
    ],
    installHint:
      "Install langsung lewat Cargo di terminal Linux kamu, lalu jalankan `devsweep --dry-run` untuk mencoba aman.",
    cliCommand:
      "cargo install --git https://github.com/AbdullahAl-Hakim/devsweep",
    changelog: [
      "Dual mode: Dev Sweep + Full Disk Explorer",
      "Instant in-memory tree updates setelah penghapusan",
      "Protected OS path guard dan mode --dry-run",
    ],
    assets: [],
  },
  {
    id: "portguard",
    name: "portguard",
    shortName: "portguard",
    tagline: "Control center TUI untuk port aktif, RAM, Docker & multi-service project.",
    description:
      "Tool terminal Rust + Ratatui buatan Hakim untuk memantau semua port lokal beserta pemakaian RAM per PID, kontrol container Docker (start/stop/logs), dan menyalakan seluruh stack proyek monorepo dalam satu tombol.",
    story:
      "Dibuat supaya tidak perlu buka 5 tab terminal terpisah tiap kali mau menjalankan frontend, backend, Docker, atau mematikan port yang nyangkut.",
    repo: "AbdullahAl-Hakim/portguard",
    category: ["cli", "desktop"],
    version: "v0.1.0",
    updatedAt: "2026-12-17",
    image: portguardLive,
    stack: ["Rust", "Ratatui", "Linux /proc", "Docker CLI"],
    requirements: "Linux x86_64 · iproute2 (`ss`) · Docker (opsional)",
    screenshots: [
      {
        src: portguardLive,
        caption: "portguard — Live Rust TUI (Active Listening Ports & RAM)",
        device: "desktop",
      },
    ],
    terminalPreviews: [
      {
        tab: "1 · Active Ports",
        lines: [
          " portguard │ [1 Ports (21)]  2 Docker (15)  3 Projects (18)      RAM █████░░░░░ 3.6/7.0 GiB (51%)",
          "──────────────────────────────────────────────────────────────────────────────────────────────────",
          " PROTO  PORT    PID      PROCESS         RAM        BIND            COMMAND",
          " TCP    :3306   root     -               -          0.0.0.0         mariadb",
          " TCP    :5037   5512     adb             5.4 MiB    127.0.0.1       adb -L tcp:5037 fork-server",
          " TCP    :5179   24921    node            112.4 MiB  127.0.0.1       vite --port 5179",
          " TCP    :17890  5324     sonata          39.5 MiB   0.0.0.0         sonata-desktop",
          "──────────────────────────────────────────────────────────────────────────────────────────────────",
          " [x] Kill  [K] Force  [o] Browser  [/] Filter  [r] Refresh  [Tab] Switch  [q] Quit",
        ],
      },
      {
        tab: "2 · Docker",
        lines: [
          " portguard │  1 Ports (21)  [2 Docker (15)]  3 Projects (18)     RAM █████░░░░░ 3.6/7.0 GiB (51%)",
          "──────────────────────────────────────────────────────────────────────────────────────────────────",
          " STATE   NAME                        IMAGE               STATUS           PORTS",
          " ● UP    license_management_app      php:8.3-fpm         Up 4 hours       9000/tcp",
          " ● UP    license_management_db       mysql:8.0           Up 4 hours       0.0.0.0:3306->3306/tcp",
          " ● UP    license_management_redis    redis:alpine        Up 4 hours       6379/tcp",
          " ○ OFF   jats-scholar-db             postgres:16         Exited 2w ago    -",
          "──────────────────────────────────────────────────────────────────────────────────────────────────",
          " [s] Start  [x] Stop  [R] Restart  [l] Logs  [r] Refresh  [Tab] Switch  [q] Quit",
        ],
      },
      {
        tab: "3 · Project Stacks",
        lines: [
          " portguard │  1 Ports (21)  2 Docker (15)  [3 Projects (18)]     RAM █████░░░░░ 3.6/7.0 GiB (51%)",
          "──────────────────────────────────────────────────────────────────────────────────────────────────",
          " PROJECT / SERVICE              STATUS         PORT     COMMAND",
          " ▾ music-app                    2/3 active              ~/My Profile/music-app",
          "     ● desktop                  RUN (24895)    :5179    npm run tauri dev",
          "     ● web                      RUN (24940)    :5173    npm run dev",
          "     ○ mobile                   STOPPED        :3000    npm start",
          " ▸ JATS Editor                  0/3 active              ~/Coding/JATS Editor",
          "──────────────────────────────────────────────────────────────────────────────────────────────────",
          " [Enter] Expand  [s] Start/All  [x] Stop/All  [l] Logs  [o] Browser  [d] Discover  [q] Quit",
        ],
      },
    ],
    highlights: [
      {
        title: "Monitor Port + RAM Per PID",
        detail: "Langsung lihat port aktif, proses pemilik, pemakaian RAM, dan tombol kill cepat.",
      },
      {
        title: "Kontrol Docker Langsung",
        detail: "Start, stop, restart, dan intip log container tanpa keluar dari TUI.",
      },
      {
        title: "Multi-Service Project Stacks",
        detail: "Auto-detect monorepo & docker-compose, nyalakan semua service proyek sekaligus.",
      },
      {
        title: "Auto-Detect Port dari Log",
        detail: "Otomatis menangkap port aktual (misal Vite `:5179`) dari log live untuk tombol Open Browser.",
      },
    ],
    installHint:
      "Install lewat Cargo di Linux, lalu jalankan `portguard` atau `portguard --tab projects`.",
    cliCommand:
      "cargo install --git https://github.com/AbdullahAl-Hakim/portguard",
    changelog: [
      "3 tab utama: Ports, Docker, dan Multi-Service Projects",
      "Auto-discovery proyek monorepo & docker-compose",
      "Live port detection dan pewarnaan log pintar",
    ],
    assets: [],
  },
];
