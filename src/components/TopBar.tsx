import { useEffect, useState } from "react";
import { profil } from "../data/content";
import { INKS, jarak, setInk, stats, theme, togglePaper } from "../lib/session";
import { useStore } from "../lib/store";
import { cn } from "../utils/cn";

const NAV = [
  { id: "karya", label: "Karya" },
  { id: "jejak", label: "Jejak" },
  { id: "tentang", label: "Tentang" },
  { id: "laras", label: "Laras" },
  { id: "tamu", label: "Tamu" },
  { id: "kontak", label: "Kontak" },
  { id: "struk", label: "Struk" },
];

function useActiveSection(inReleases: boolean) {
  const [active, setActive] = useState("atas");
  useEffect(() => {
    if (inReleases) {
      setActive("karya");
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const id of ["atas", ...NAV.map((n) => n.id)]) {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    }
    return () => io.disconnect();
  }, [inReleases]);
  return inReleases ? "karya" : active;
}

export function TopBar({ inReleases = false }: { inReleases?: boolean }) {
  const t = useStore(theme);
  const active = useActiveSection(inReleases);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 flex h-14 items-center justify-between gap-4 border-b border-ink bg-paper px-5 transition-colors duration-300 md:px-10">
        <a href="#atas" className="judul text-xl" aria-label={`${profil.nama} — kembali ke atas`}>
          A/H
        </a>

        <nav aria-label="Bagian halaman" className="hidden items-center gap-6 md:flex">
          {NAV.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              aria-current={active === n.id ? "true" : undefined}
              className={cn(
                "label border-b-2 border-transparent py-1 transition-colors hover:border-ink",
                active === n.id && "border-spot",
              )}
            >
              {n.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div role="radiogroup" aria-label="Pilih warna tinta" className="flex items-center">
            {INKS.map((ink) => {
              const on = t.ink === ink.id;
              return (
                <button
                  key={ink.id}
                  type="button"
                  role="radio"
                  aria-checked={on}
                  aria-label={`Tinta ${ink.name}`}
                  data-cursor={ink.name}
                  onClick={() => setInk(ink.id)}
                  className="grid h-8 w-7 place-items-center rounded-full"
                >
                  <span
                    className={cn(
                      "block rounded-full transition-all duration-200",
                      on ? "h-4 w-4 outline-2 outline-offset-2 outline-ink" : "h-4 w-4 hover:scale-125",
                    )}
                    style={{ background: ink.spot }}
                  />
                </button>
              );
            })}
          </div>
          <button
            type="button"
            onClick={togglePaper}
            aria-label={`Ganti ke kertas ${t.paper === "terang" ? "gelap" : "terang"}`}
            data-cursor="ganti kertas"
            className="label flex h-8 items-center gap-1.5 border border-ink px-2 transition-colors hover:bg-ink hover:text-paper"
          >
            <span aria-hidden className="block h-2.5 w-2.5 rounded-full border border-current bg-[linear-gradient(90deg,currentColor_50%,transparent_50%)]" />
            {t.paper === "terang" ? "Gelap" : "Terang"}
          </button>
        </div>
      </header>

      {/* Navigasi bawah untuk layar kecil */}
      <nav
        aria-label="Bagian halaman"
        className="fixed inset-x-0 bottom-0 z-50 flex border-t border-ink bg-paper pb-[env(safe-area-inset-bottom)] transition-colors duration-300 md:hidden"
      >
        {NAV.map((n) => (
          <a
            key={n.id}
            href={`#${n.id}`}
            aria-current={active === n.id ? "true" : undefined}
            className={cn(
              "flex h-12 flex-1 items-center justify-center font-mono text-[11px] uppercase tracking-wide",
              active === n.id && "bg-ink text-paper",
            )}
          >
            {n.label}
          </a>
        ))}
      </nav>
    </>
  );
}

/** Penghitung kecil di pojok yang membocorkan isi struk selagi pengunjung menjelajah. */
export function LiveTicker() {
  const s = useStore(stats);
  return (
    <a
      href="#struk"
      data-cursor="lihat struk"
      className="label fixed bottom-4 right-4 z-40 hidden items-center gap-2 border border-ink bg-paper px-3 py-2 transition-colors duration-300 hover:bg-ink hover:text-paper md:flex"
    >
      <span aria-hidden className="kedip block h-2 w-2 rounded-full bg-spot" />
      <span className="sr-only">Struk berjalan:</span>
      <span className="tabular-nums">{jarak(s.cursorPx)}</span>
      <span aria-hidden>·</span>
      <span className="tabular-nums">{s.clicks} klik</span>
    </a>
  );
}
