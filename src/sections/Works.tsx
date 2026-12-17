import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Duotone } from "../components/Duotone";
import { karya } from "../data/content";
import { activeWork, bump, stats } from "../lib/session";
import { useStore } from "../lib/store";
import { cn } from "../utils/cn";

type Body = { x: number; y: number; r: number; vx: number; vy: number; z: number };
type Drag = {
  i: number;
  id: number;
  ox: number;
  oy: number;
  sx: number;
  sy: number;
  lx: number;
  ly: number;
  lt: number;
  moved: boolean;
};
type Mode = "acak" | "rapi";

const rand = (a: number, b: number) => a + Math.random() * (b - a);
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

function ThrownCount() {
  const n = useStore(stats).thrown;
  return <span className="tabular-nums">{n}× dilempar</span>;
}

export function Works() {
  const table = useRef<HTMLDivElement>(null);
  const els = useRef<(HTMLButtonElement | null)[]>([]);
  const bodies = useRef<Body[]>(karya.map((_, i) => ({ x: 0, y: 0, r: 0, vx: 0, vy: 0, z: i + 1 })));
  const zTop = useRef(karya.length);
  const raf = useRef(0);
  const lastT = useRef(0);
  const drag = useRef<Drag | null>(null);
  const dragEndedAt = useRef(-1e9);
  const geoRef = useRef({ w: 0, h: 0, cw: 0, ch: 0 });

  const [w, setW] = useState(0);
  const [mode, setMode] = useState<Mode>(() => (window.innerWidth < 640 ? "rapi" : "acak"));
  const [seed, setSeed] = useState(0);
  const open = useStore(activeWork);
  const setOpen = (next: number | null) => activeWork.set(next);

  const geo = useMemo(() => {
    const small = w < 520;
    const gap = small ? 14 : 24;
    const cw = small ? Math.max(120, Math.floor((w - gap * 3) / 2)) : w < 900 ? 200 : 250;
    const ch = Math.round((cw - 16) * 1.25) + 68;
    const maxCols = Math.max(1, Math.min(karya.length, Math.floor((w - gap) / (cw + gap))));
    const rows = Math.ceil(karya.length / maxCols);
    // Bagi rata per baris (mis. 3+3, bukan 4+2).
    const cols = Math.ceil(karya.length / rows);
    const hAcak = small ? Math.round(ch * 2.5) : clamp(window.innerHeight * 0.78, 560, 780);
    const hRapi = rows * (ch + gap) + gap;
    return { cw, ch, gap, cols, h: mode === "rapi" ? hRapi : hAcak };
  }, [w, mode]);

  const place = useCallback((i: number) => {
    const el = els.current[i];
    const b = bodies.current[i];
    if (!el) return;
    el.style.transform = `translate3d(${b.x.toFixed(1)}px, ${b.y.toFixed(1)}px, 0) rotate(${b.r.toFixed(2)}deg)`;
    el.style.zIndex = String(b.z);
  }, []);

  // Inersia: kartu meluncur, melambat, dan memantul di tepi meja.
  const step = useCallback(
    (now: number) => {
      const dt = Math.min(32, now - lastT.current || 16);
      lastT.current = now;
      const { w: W, h: H, cw, ch } = geoRef.current;
      const maxX = W - cw;
      const maxY = H - ch;
      let alive = false;
      bodies.current.forEach((b, i) => {
        if (drag.current?.i === i) return;
        const out = b.x < -0.5 || b.x > maxX + 0.5 || b.y < -0.5 || b.y > maxY + 0.5;
        if (!out && Math.hypot(b.vx, b.vy) < 0.012) {
          b.vx = b.vy = 0;
          return;
        }
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        b.r = clamp(b.r + b.vx * dt * 0.1, -28, 28);
        const f = Math.pow(0.94, dt / 16);
        b.vx *= f;
        b.vy *= f;
        if (b.x < 0) {
          b.x *= 0.7;
          if (b.vx < 0) b.vx = -b.vx * 0.55;
        } else if (b.x > maxX) {
          b.x = maxX + (b.x - maxX) * 0.7;
          if (b.vx > 0) b.vx = -b.vx * 0.55;
        }
        if (b.y < 0) {
          b.y *= 0.7;
          if (b.vy < 0) b.vy = -b.vy * 0.55;
        } else if (b.y > maxY) {
          b.y = maxY + (b.y - maxY) * 0.7;
          if (b.vy > 0) b.vy = -b.vy * 0.55;
        }
        place(i);
        alive = true;
      });
      raf.current = alive ? requestAnimationFrame(step) : 0;
    },
    [place],
  );

  const run = useCallback(() => {
    if (raf.current) return;
    lastT.current = performance.now();
    raf.current = requestAnimationFrame(step);
  }, [step]);

  useEffect(() => {
    const el = table.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setW(Math.round(entry.contentRect.width)));
    ro.observe(el);
    return () => {
      ro.disconnect();
      cancelAnimationFrame(raf.current);
    };
  }, []);

  // Susun ulang kartu setiap kali lebar, mode, atau kocokan berubah.
  useLayoutEffect(() => {
    if (!w) return;
    const { cw, ch, gap, cols, h } = geo;
    geoRef.current = { w, h, cw, ch };
    cancelAnimationFrame(raf.current);
    raf.current = 0;
    const n = karya.length;
    bodies.current.forEach((b, i) => {
      b.vx = b.vy = 0;
      if (mode === "rapi") {
        const gridW = cols * cw + (cols - 1) * gap;
        b.x = (w - gridW) / 2 + (i % cols) * (cw + gap);
        b.y = gap + Math.floor(i / cols) * (ch + gap);
        b.r = 0;
      } else {
        const span = Math.max(0, w - cw - gap * 2);
        const slot = span / Math.max(1, n - 1);
        b.x = clamp(gap + slot * i + rand(-0.3, 0.3) * slot, gap, gap + span);
        b.y = gap + Math.random() * Math.max(0, h - ch - gap * 2);
        b.r = rand(-13, 13);
      }
      place(i);
    });
    const el = table.current;
    el?.classList.add("settling");
    const t = window.setTimeout(() => el?.classList.remove("settling"), 700);
    return () => window.clearTimeout(t);
  }, [w, mode, seed, geo, place]);

  const openCard = (i: number) => {
    setOpen(i);
    bump("opened");
  };

  const onDown = (i: number) => (e: React.PointerEvent<HTMLButtonElement>) => {
    if (mode !== "acak" || e.button !== 0) return;
    const b = bodies.current[i];
    e.currentTarget.setPointerCapture(e.pointerId);
    b.vx = b.vy = 0;
    b.z = ++zTop.current;
    drag.current = {
      i,
      id: e.pointerId,
      ox: e.clientX - b.x,
      oy: e.clientY - b.y,
      sx: e.clientX,
      sy: e.clientY,
      lx: e.clientX,
      ly: e.clientY,
      lt: e.timeStamp,
      moved: false,
    };
    place(i);
  };

  const onMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    if (!d.moved) {
      if (Math.hypot(e.clientX - d.sx, e.clientY - d.sy) < 6) return;
      d.moved = true;
      e.currentTarget.classList.add("is-held");
    }
    const b = bodies.current[d.i];
    const { w: W, h: H, cw, ch } = geoRef.current;
    const dt = Math.max(1, e.timeStamp - d.lt);
    b.vx = b.vx * 0.5 + ((e.clientX - d.lx) / dt) * 0.5;
    b.vy = b.vy * 0.5 + ((e.clientY - d.ly) / dt) * 0.5;
    b.x = clamp(e.clientX - d.ox, -cw * 0.35, W - cw * 0.65);
    b.y = clamp(e.clientY - d.oy, -ch * 0.35, H - ch * 0.65);
    b.r += (clamp(b.vx * 12, -16, 16) - b.r) * 0.18;
    d.lx = e.clientX;
    d.ly = e.clientY;
    d.lt = e.timeStamp;
    place(d.i);
  };

  const onUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    drag.current = null;
    e.currentTarget.classList.remove("is-held");
    if (!d.moved) return;
    dragEndedAt.current = e.timeStamp;
    const b = bodies.current[d.i];
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (e.type === "pointercancel" || e.timeStamp - d.lt > 90 || reduce) b.vx = b.vy = 0;
    b.vx = clamp(b.vx, -4, 4);
    b.vy = clamp(b.vy, -4, 4);
    if (Math.hypot(b.vx, b.vy) > 0.35) bump("thrown");
    run();
  };

  const onClick = (i: number) => (e: React.MouseEvent) => {
    // Klik yang muncul tepat setelah menyeret bukan niat membuka.
    if (e.detail !== 0 && e.timeStamp - dragEndedAt.current < 80) return;
    openCard(i);
  };

  const onKey = (i: number) => (e: React.KeyboardEvent) => {
    if (mode !== "acak") return;
    const dir: Record<string, [number, number]> = {
      ArrowLeft: [-1, 0],
      ArrowRight: [1, 0],
      ArrowUp: [0, -1],
      ArrowDown: [0, 1],
    };
    const v = dir[e.key];
    if (!v) return;
    e.preventDefault();
    const b = bodies.current[i];
    const { w: W, h: H, cw, ch } = geoRef.current;
    b.x = clamp(b.x + v[0] * 28, 0, W - cw);
    b.y = clamp(b.y + v[1] * 28, 0, H - ch);
    b.z = ++zTop.current;
    place(i);
  };

  return (
    <section id="karya" className="scroll-mt-14 border-t border-ink px-5 py-20 md:px-10 md:py-28">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
        <div>
          <p className="label text-soft">Karya terpilih · 2026</p>
          <h2 className="judul mt-3 text-[clamp(2.5rem,7.5vw,6.5rem)]">
            Lempar-lempar
            <br />
            karyanya.
          </h2>
        </div>
        <div className="max-w-[44ch]">
          <p className="text-soft">
            {karya.length} proyek pribadi, dicetak jadi kartu. Seret, lempar, tumpuk — atau klik untuk membaca ceritanya. Dengan
            keyboard: <kbd>Tab</kbd> ke kartu, <kbd>Enter</kbd> membuka, tombol panah menggeser.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {mode === "acak" ? (
              <>
                <button type="button" className="tombol" onClick={() => setSeed((s) => s + 1)}>
                  Kocok ulang
                </button>
                <button type="button" className="tombol" onClick={() => setMode("rapi")}>
                  Rapikan
                </button>
              </>
            ) : (
              <button type="button" className="tombol tombol-isi" onClick={() => setMode("acak")}>
                Serakkan di meja
              </button>
            )}
            <a href="#/rilis" className="tombol tombol-isi">
              Semua Rilis &amp; Unduh →
            </a>
          </div>
        </div>
      </div>

      <div
        ref={table}
        className="meja relative mt-10 overflow-hidden border border-ink"
        style={{ height: w ? geo.h : 560 }}
      >
        {karya.map((k, i) => (
          <button
            key={k.id}
            ref={(el) => {
              els.current[i] = el;
            }}
            type="button"
            aria-label={`${k.judul}, ${k.tahun}. ${k.ringkas} Buka cerita proyek.`}
            data-cursor={mode === "acak" ? "seret · klik untuk buka" : "buka"}
            onPointerDown={onDown(i)}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerCancel={onUp}
            onClick={onClick(i)}
            onKeyDown={onKey(i)}
            className={cn(
              "kartu absolute left-0 top-0 block select-none text-left will-change-transform",
              mode === "acak" ? "cursor-grab touch-none" : "cursor-pointer",
            )}
            style={{ width: geo.cw, height: geo.ch }}
          >
            <span className="kartu-in flex h-full flex-col bg-print p-2 text-printink">
              <Duotone src={k.gambar} className="min-h-0 w-full flex-1" />
              <span className="mt-2 flex items-baseline justify-between gap-2 font-mono text-[10px] uppercase tracking-wider">
                <span className="truncate">{k.perkakas[0]}</span>
                <span>{k.tahun}</span>
              </span>
              <span className="judul mt-1 block truncate pb-1 text-[clamp(0.95rem,1.6vw,1.2rem)]">{k.judul}</span>
            </span>
          </button>
        ))}

        <div className="label pointer-events-none absolute inset-x-3 bottom-2 flex justify-between text-soft">
          <span>{mode === "acak" ? "Alas potong — bebas berantakan" : "Mode rapi — ketuk kartu untuk buka"}</span>
          <ThrownCount />
        </div>
      </div>

      <Sheet index={open} onClose={() => setOpen(null)} onNav={setOpen} />
    </section>
  );
}

function Sheet({
  index,
  onClose,
  onNav,
}: {
  index: number | null;
  onClose: () => void;
  onNav: (i: number) => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (index !== null && !d.open) {
      d.showModal();
      document.documentElement.style.overflow = "hidden";
      closeBtn.current?.focus();
    }
    if (index === null && d.open) d.close();
    scroller.current?.scrollTo({ top: 0 });
  }, [index]);

  useEffect(
    () => () => {
      document.documentElement.style.overflow = "";
    },
    [],
  );

  const k = index !== null ? karya[index] : null;
  const go = (delta: number) => {
    if (index === null) return;
    onNav((index + delta + karya.length) % karya.length);
  };

  return (
    <dialog
      ref={ref}
      aria-labelledby="lembar-judul"
      onClose={() => {
        document.documentElement.style.overflow = "";
        onClose();
      }}
      onClick={(e) => {
        if (e.target === ref.current) ref.current?.close();
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
      className="lembar fixed inset-y-0 left-auto right-0 m-0 h-dvh max-h-none w-full max-w-[760px] border-l border-ink bg-paper p-0 text-ink"
    >
      {k && index !== null && (
        <div ref={scroller} className="h-full overflow-y-auto overscroll-contain">
          <div className="sticky top-0 z-10 flex items-center justify-between border-b border-ink bg-paper px-5 py-3 md:px-8">
            <span className="label tabular-nums">
              Kartu {index + 1} / {karya.length}
            </span>
            <button ref={closeBtn} type="button" className="tombol" onClick={() => ref.current?.close()}>
              Tutup <span aria-hidden>✕</span>
            </button>
          </div>
          <div className="px-5 pb-10 pt-5 md:px-8">
            <Duotone src={k.gambar} alt={k.alt} className="aspect-[4/3] w-full" />
            <h3 id="lembar-judul" className="judul mt-7 text-[clamp(2.25rem,6vw,4.25rem)]">
              {k.judul}
            </h3>
            <p className="mt-3 max-w-[36ch] text-xl font-medium leading-snug">{k.ringkas}</p>
            <dl className="mt-7 grid grid-cols-[auto_1fr] gap-x-8 gap-y-2 border-y border-line py-4 text-[15px]">
              <dt className="label pt-0.5 text-soft">Tahun</dt>
              <dd>{k.tahun}</dd>
              <dt className="label pt-0.5 text-soft">Peran</dt>
              <dd>{k.peran}</dd>
              <dt className="label pt-0.5 text-soft">Perkakas</dt>
              <dd>{k.perkakas.join(" · ")}</dd>
            </dl>
            <p className="mt-7 max-w-[58ch] text-[17px] leading-relaxed">{k.cerita}</p>
            {(k.rilisId || (k.tautan && k.tautan.length > 0)) && (
              <div className="mt-7 flex flex-wrap gap-2">
                {k.rilisId && (
                  <button
                    type="button"
                    className="tombol tombol-isi"
                    onClick={() => {
                      const target = `#/rilis/${k.rilisId}`;
                      ref.current?.close();
                      document.documentElement.style.overflow = "";
                      onClose();
                      window.location.hash = target;
                    }}
                  >
                    Buka di Rilis &amp; Unduh <span aria-hidden>→</span>
                  </button>
                )}
                {k.tautan?.map((t) => (
                  <a
                    key={t.url}
                    href={t.url}
                    target="_blank"
                    rel="noreferrer"
                    className="tombol"
                  >
                    {t.label} <span aria-hidden>↗</span>
                  </a>
                ))}
              </div>
            )}
            <div className="mt-10 flex flex-wrap gap-2">
              <button type="button" className="tombol" onClick={() => go(-1)}>
                <span aria-hidden>←</span> Sebelumnya
              </button>
              <button type="button" className="tombol tombol-isi" onClick={() => go(1)}>
                Berikutnya <span aria-hidden>→</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
