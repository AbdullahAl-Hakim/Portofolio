import { useEffect, useRef } from "react";
import animeBocchi from "../assets/anime-bocchi.jpg";
import { Duotone } from "../components/Duotone";
import { FluidName } from "../components/FluidName";
import { InlineField } from "../components/InlineField";
import { profil } from "../data/content";
import { setVisitor, theme, visitor } from "../lib/session";
import { useStore } from "../lib/store";

export function Hero() {
  const name = useStore(visitor);
  const currentTheme = useStore(theme);
  const section = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const colorsRef = useRef({ spot: "#2b44ff", ink: "#121211", dark: false });

  useEffect(() => {
    const cs = getComputedStyle(document.documentElement);
    colorsRef.current = {
      spot: cs.getPropertyValue("--spot").trim() || "#2b44ff",
      ink: cs.getPropertyValue("--ink").trim() || "#121211",
      dark: currentTheme.paper === "gelap",
    };
  }, [currentTheme]);

  // Grid titik tetap di latar Hero dengan gelombang cahaya & jejak (trail) saat kursor melintas.
  useEffect(() => {
    const s = section.current;
    const c = canvasRef.current;
    if (!s || !c) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const GAP = 13;
    let w = 0;
    let h = 0;
    let cols = 0;
    let rows = 0;
    let ox = 0;
    let oy = 0;
    let heat = new Float32Array(0);

    let raf = 0;
    let visible = false;
    let lastT = performance.now();
    let lastMove = -1e9;
    let ptr: { x: number; y: number } | null = null;
    let curX = 0;
    let curY = 0;
    let hasCur = false;

    const resize = () => {
      const rect = s.getBoundingClientRect();
      const nw = Math.max(1, Math.round(rect.width));
      const nh = Math.max(1, Math.round(rect.height));
      if (nw === w && nh === h) return;
      w = nw;
      h = nh;
      if (!hasCur) {
        curX = w * 0.72;
        curY = h * 0.5;
        hasCur = true;
      }
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      c.width = Math.round(w * dpr);
      c.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(w / GAP) + 1;
      rows = Math.ceil(h / GAP) + 1;
      ox = (w - (cols - 1) * GAP) / 2;
      oy = (h - (rows - 1) * GAP) / 2;
      heat = new Float32Array(cols * rows);
    };

    const stamp = (cx: number, cy: number, radius: number, strength: number) => {
      const r2 = radius * radius;
      const c0 = Math.max(0, Math.floor((cx - radius - ox) / GAP));
      const c1 = Math.min(cols - 1, Math.ceil((cx + radius - ox) / GAP));
      const r0 = Math.max(0, Math.floor((cy - radius - oy) / GAP));
      const r1 = Math.min(rows - 1, Math.ceil((cy + radius - oy) / GAP));
      for (let row = r0; row <= r1; row++) {
        const dy = oy + row * GAP - cy;
        const dy2 = dy * dy;
        const rowOff = row * cols;
        for (let col = c0; col <= c1; col++) {
          const dx = ox + col * GAP - cx;
          const d2 = dx * dx + dy2;
          if (d2 >= r2) continue;
          const d = Math.sqrt(d2) / radius;
          // Inti padat seperti raster sebelumnya, lalu melandai halus ke tepi
          const falloff = d < 0.32 ? 1 : Math.max(0, 1 - (d - 0.32) / 0.68);
          const v = falloff * falloff * strength;
          const idx = rowOff + col;
          if (v > heat[idx]) heat[idx] = v;
        }
      }
    };

    const stampLine = (x0: number, y0: number, x1: number, y1: number, radius: number, strength: number) => {
      const dist = Math.hypot(x1 - x0, y1 - y0);
      const steps = Math.max(1, Math.ceil(dist / (GAP * 1.2)));
      for (let i = 1; i <= steps; i++) {
        const t = i / steps;
        stamp(x0 + (x1 - x0) * t, y0 + (y1 - y0) * t, radius, strength);
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const { spot } = colorsRef.current;

      // Hanya menggambar titik yang tersorot (tanpa grid titik di latar belakang)
      ctx.fillStyle = spot;
      for (let row = 0; row < rows; row++) {
        const py = oy + row * GAP;
        const rowOff = row * cols;
        for (let col = 0; col < cols; col++) {
          const v = heat[rowOff + col];
          if (v <= 0.02) continue;
          const px = ox + col * GAP;
          const r = 1.1 + v * 3.1;
          ctx.globalAlpha = Math.min(0.95, v * 0.95);
          ctx.beginPath();
          ctx.arc(px, py, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    };

    const tick = (now: number) => {
      raf = 0;
      if (!visible) return;
      const dt = Math.min(48, Math.max(8, now - lastT));
      lastT = now;

      // Peluruhan halus sehingga meninggalkan jejak (trail) saat berpindah
      const decay = Math.pow(0.91, dt / 16);
      for (let i = 0; i < heat.length; i++) {
        if (heat[i] > 0.005) heat[i] *= decay;
        else heat[i] = 0;
      }

      const radius = Math.max(175, Math.min(w, h) * 0.27);
      const prevX = curX;
      const prevY = curY;
      if (ptr && now - lastMove < 2600) {
        // Mengikuti kursor dengan halus & tetap menyala saat kursor diam
        curX += (ptr.x - curX) * 0.16;
        curY += (ptr.y - curY) * 0.16;
      } else if (!reduce) {
        // Saat idle, melayang lembut melintasi grid titik
        const tx = w * (0.5 + 0.42 * Math.sin(now * 0.00055));
        const ty = h * (0.72 + 0.08 * Math.cos(now * 0.0009));
        curX += (tx - curX) * 0.05;
        curY += (ty - curY) * 0.05;
      }
      stampLine(prevX, prevY, curX, curY, radius, 1);

      draw();
      raf = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      if (!visible || !w) return;
      const r = s.getBoundingClientRect();
      const mx = e.clientX - r.left;
      const my = e.clientY - r.top;
      if (mx < -150 || mx > w + 150 || my < -150 || my > h + 150) {
        return;
      }
      ptr = { x: mx, y: my };
      lastMove = performance.now();
    };

    resize();
    if (reduce) {
      stamp(w * 0.72, h * 0.5, Math.max(175, Math.min(w, h) * 0.27), 1);
      draw();
    }

    const ro = new ResizeObserver(resize);
    ro.observe(s);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !raf && !reduce) {
        lastT = performance.now();
        raf = requestAnimationFrame(tick);
      }
    });
    io.observe(s);
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <section
      id="atas"
      ref={section}
      className="relative flex min-h-svh flex-col justify-between overflow-hidden px-5 pb-16 pt-24 md:px-10 md:pb-8 md:pt-28"
    >
      <canvas
        ref={canvasRef}
        aria-hidden
        className="pointer-events-none absolute inset-0 h-full w-full"
      />

      {/* Cetak Screenprint Anime Penuh Sisi Kanan Hero (seamless tanpa garis potong atas) */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 z-0 hidden w-[46vw] max-w-[660px] select-none opacity-[0.34] sm:block [mask-image:linear-gradient(to_left,black_38%,rgba(0,0,0,0.5)_72%,transparent_100%)]"
      >
        <Duotone
          src={animeBocchi}
          alt=""
          className="h-full w-full [&_img]:h-full [&_img]:w-full [&_img]:object-cover [&_img]:object-top"
        />
      </div>

      {/* Teks vertikal Jepang tipis bergaya majalah desain Tokyo */}
      <div
        aria-hidden
        className="pointer-events-none absolute right-3 top-28 z-10 hidden select-none font-mono text-[11px] tracking-[0.28em] text-soft/75 xl:block"
        style={{ writingMode: "vertical-rl" }}
      >
        ハキム · 作品集 · 二〇二六
      </div>

      <div className="relative z-10 grid gap-10 md:grid-cols-12">
        <div className="md:col-span-8">
          <h1 className="sr-only">
            {profil.nama} — {profil.peran}
          </h1>
          <p className="text-[clamp(1.75rem,3.9vw,3.5rem)] font-medium leading-[1.1] tracking-[-0.02em]">
            Halo,{" "}
            <InlineField
              value={name}
              onChange={setVisitor}
              placeholder="siapa namamu?"
              label="Nama kamu (opsional)"
              autoComplete="given-name"
            />
            .
            <br />
            Saya {profil.panggilan} — membangun aplikasi web dan antarmuka yang{" "}
            <mark className="bg-spot box-decoration-clone px-[0.18em] text-onspot transition-colors duration-300">
              bisa diajak main
            </mark>
            , bukan cuma dilihat.
          </p>
        </div>

        <div className="md:col-span-3 md:col-start-10">
          <div className="mb-4 flex items-center justify-between gap-2">
            <span
              aria-hidden
              className="grid h-2.5 w-20 grid-cols-4 border border-ink/25"
            >
              <span className="bg-ink" />
              <span className="bg-spot" />
              <span className="bg-paper2" />
              <span className="bg-soft" />
            </span>
            <span className="font-mono text-[10px] italic text-soft">
              ˈhɑː.kɪm
            </span>
          </div>

          <dl className="label grid grid-cols-[auto_1fr] gap-x-4 gap-y-2">
            <dt className="text-soft">Basis</dt>
            <dd>{profil.kota}</dd>
            <dt className="text-soft">Peran</dt>
            <dd>{profil.peran}</dd>
            <dt className="text-soft">Status</dt>
            <dd className="flex items-start gap-2">
              <span aria-hidden className="kedip mt-[0.3em] block h-2 w-2 shrink-0 rounded-full bg-spot" />
              {profil.status}
            </dd>
          </dl>
          <p className="mt-5 max-w-[34ch] border-t border-line pt-4 text-[15px] leading-snug text-soft" aria-live="polite">
            {name.trim()
              ? `Senang kenal, ${name.trim()}. Namamu ikut tercetak di struk paling bawah dan di pesan kontak.`
              : "Halaman ini menghitung semua yang kamu lakukan di sini. Struknya keluar di paling bawah."}
          </p>
        </div>
      </div>

      <div className="relative z-10 mt-14">
        <FluidName name={profil.nama} />
        <div className="label mt-4 flex items-center justify-between text-soft">
          <span>
            <span aria-hidden>↔ </span>
            <span className="hidden md:inline">Gerakkan kursor di atas nama</span>
            <span className="md:hidden">Geser jari di atas nama</span>
          </span>
          <a href="#karya" className="border-b border-current pb-0.5 text-ink">
            Mulai main ↓
          </a>
        </div>
      </div>
    </section>
  );
}
