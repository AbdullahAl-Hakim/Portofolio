import { createStore } from "./store";

const read = (key: string) => {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
};
const write = (key: string, value: string) => {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* mode privat / penyimpanan penuh: abaikan */
  }
};

/* ---------- Nama pengunjung ---------- */
export const visitor = createStore<string>(read("ah:nama") ?? "");
export function setVisitor(name: string) {
  const clean = name.slice(0, 24);
  visitor.set(clean);
  write("ah:nama", clean);
}

/* ---------- Tinta & kertas ---------- */
export const INKS = [
  { id: "benhur", name: "Biru Benhur", spot: "#2b44ff", on: "#ffffff", blend: "screen" },
  { id: "cabe", name: "Merah Cabe", spot: "#ff4a2e", on: "#121211", blend: "multiply" },
  { id: "pandan", name: "Hijau Pandan", spot: "#1fbf75", on: "#121211", blend: "multiply" },
  { id: "kunyit", name: "Kuning Kunyit", spot: "#ffb703", on: "#121211", blend: "multiply" },
  { id: "terong", name: "Ungu Terong", spot: "#8b3dff", on: "#ffffff", blend: "screen" },
] as const;

export type InkId = (typeof INKS)[number]["id"];
export type Paper = "terang" | "gelap";
type Theme = { ink: InkId; paper: Paper };

const storedInk = read("ah:tinta");
const storedPaper = read("ah:kertas");
const prefersDark =
  typeof window !== "undefined" && window.matchMedia?.("(prefers-color-scheme: dark)").matches;

export const theme = createStore<Theme>({
  ink: INKS.some((i) => i.id === storedInk) ? (storedInk as InkId) : "benhur",
  paper: storedPaper === "gelap" || storedPaper === "terang" ? storedPaper : prefersDark ? "gelap" : "terang",
});

export function applyTheme() {
  const t = theme.get();
  const ink = INKS.find((i) => i.id === t.ink) ?? INKS[0];
  const root = document.documentElement;
  root.style.setProperty("--spot", ink.spot);
  root.style.setProperty("--on-spot", ink.on);
  root.style.setProperty("--duo-blend", ink.blend);
  root.dataset.paper = t.paper;
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", t.paper === "gelap" ? "#131312" : "#e9e8e3");
}
applyTheme();

export function setInk(id: InkId) {
  if (theme.get().ink === id) return;
  theme.set((t) => ({ ...t, ink: id }));
  write("ah:tinta", id);
  applyTheme();
  bump("inks");
}
export function togglePaper() {
  theme.set((t) => ({ ...t, paper: t.paper === "terang" ? "gelap" : "terang" }));
  write("ah:kertas", theme.get().paper);
  applyTheme();
}

/* ---------- Statistik kunjungan (untuk struk) ---------- */
export type Stats = {
  cursorPx: number;
  scrollPx: number;
  clicks: number;
  thrown: number;
  opened: number;
  journeys: number;
  asked: number;
  notes: number;
  doodles: number;
  inks: number;
};

export const stats = createStore<Stats>({
  cursorPx: 0,
  scrollPx: 0,
  clicks: 0,
  thrown: 0,
  opened: 0,
  journeys: 0,
  asked: 0,
  notes: 0,
  doodles: 0,
  inks: 0,
});

/** Indeks kartu karya yang sedang dibuka (dipakai bersama oleh Works & Journey). */
export const activeWork = createStore<number | null>(null);

export const startedAt = Date.now();

export const visitNo = (() => {
  const n = (parseInt(read("ah:kunjungan") ?? "0", 10) || 0) + 1;
  write("ah:kunjungan", String(n));
  return n;
})();

export function bump(key: keyof Stats, n = 1) {
  stats.set((s) => ({ ...s, [key]: s[key] + n }));
}

/** Mulai menghitung gerak kursor, guliran, dan klik. Mengembalikan fungsi pembersih. */
export function startTracking() {
  let cursor = 0;
  let scroll = 0;
  let lx: number | null = null;
  let ly = 0;
  let lastY = window.scrollY;

  const move = (e: PointerEvent) => {
    if (lx !== null) cursor += Math.hypot(e.clientX - lx, e.clientY - ly);
    lx = e.clientX;
    ly = e.clientY;
  };
  const down = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") {
      lx = e.clientX;
      ly = e.clientY;
    }
    bump("clicks");
  };
  const up = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") lx = null;
  };
  const onScroll = () => {
    scroll += Math.abs(window.scrollY - lastY);
    lastY = window.scrollY;
  };
  const flush = window.setInterval(() => {
    if (!cursor && !scroll) return;
    const c = cursor;
    const s = scroll;
    cursor = 0;
    scroll = 0;
    stats.set((prev) => ({ ...prev, cursorPx: prev.cursorPx + c, scrollPx: prev.scrollPx + s }));
  }, 400);

  window.addEventListener("pointermove", move, { passive: true });
  window.addEventListener("pointerdown", down, { passive: true });
  window.addEventListener("pointerup", up, { passive: true });
  window.addEventListener("pointercancel", up, { passive: true });
  window.addEventListener("scroll", onScroll, { passive: true });
  return () => {
    window.clearInterval(flush);
    window.removeEventListener("pointermove", move);
    window.removeEventListener("pointerdown", down);
    window.removeEventListener("pointerup", up);
    window.removeEventListener("pointercancel", up);
    window.removeEventListener("scroll", onScroll);
  };
}

/** Piksel CSS → jarak fisik (1px = 1/96 inci). */
export function jarak(px: number) {
  const m = px * 0.0002645833;
  if (m < 1) return `${Math.round(m * 100)} cm`;
  return `${m.toLocaleString("id-ID", { minimumFractionDigits: 1, maximumFractionDigits: 1 })} m`;
}

export function durasi(ms: number) {
  const total = Math.max(0, Math.floor(ms / 1000));
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}
