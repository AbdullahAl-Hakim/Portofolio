import { useEffect, useRef } from "react";

const SAMPLES = [0, 0.25, 0.5, 0.75, 1];
const SPACE_EM = 0.18;
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const setAxis = (el: HTMLElement, t: number) => {
  el.style.fontVariationSettings = `"wdth" ${(50 + t * 100).toFixed(1)}, "wght" ${Math.round(250 + t * 650)}`;
};

/**
 * Satu baris huruf yang selalu mengisi lebar wadahnya.
 * Huruf di dekat penunjuk melebar & menebal; huruf lain menyempit supaya total lebarnya tetap.
 */
function FluidLine({ text, maxVh }: { text: string; maxVh: number }) {
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const letters = Array.from(el.querySelectorAll<HTMLElement>("[data-l]"));
    const chars = text.split("");
    const nSpaces = chars.filter((c) => c === " ").length;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let W = 0;
    let H = 0;
    let spaceW = 0;
    let ready = false;
    let table: number[][] = [];
    const centers = letters.map(() => 0);
    let raf = 0;
    let visible = false;
    let px = 0;
    let py = 0;
    let lastMove = -1e9;
    let sx = 0;
    let sy = 0;
    let amp = 0;
    let lastW = -1;

    // Lebar huruf ke-i pada posisi t (0..1), interpolasi dari lima sampel terukur.
    const widthAt = (i: number, t: number) => {
      const f = clamp01(t) * 4;
      const k = Math.min(Math.floor(f), 3);
      const row = table[i];
      return row[k] + (row[k + 1] - row[k]) * (f - k);
    };

    const layout = (cx: number, cy: number, strength: number) => {
      const R = Math.max(80, W * 0.12);
      const fy = clamp01(1 - Math.max(0, Math.abs(cy - H / 2) - H / 2) / (H * 1.5 + 80));
      const p = centers.map((c) => Math.exp(-(((cx - c) / R) ** 2)) * fy * strength);
      const target = W * 0.992 - spaceW * nSpaces;
      const total = (b: number) => {
        let s = 0;
        for (let i = 0; i < p.length; i++) s += widthAt(i, b + p[i]);
        return s;
      };
      let base = 0.5;
      if (total(base) > target) {
        let lo = -1;
        let hi = 0.5;
        for (let k = 0; k < 14; k++) {
          const m = (lo + hi) / 2;
          if (total(m) > target) hi = m;
          else lo = m;
        }
        base = lo;
      }
      let x = 0;
      let li = 0;
      for (const c of chars) {
        if (c === " ") {
          x += spaceW;
          continue;
        }
        const t = clamp01(base + p[li]);
        const w = widthAt(li, t);
        setAxis(letters[li], t);
        centers[li] = x + w / 2;
        x += w;
        li++;
      }
    };

    const measure = () => {
      const w = el.clientWidth;
      if (!w) {
        ready = false;
        return;
      }
      W = w;
      el.style.fontSize = "100px";
      table = letters.map(() => []);
      for (const s of SAMPLES) {
        for (const l of letters) setAxis(l, s);
        letters.forEach((l, i) => table[i].push(l.getBoundingClientRect().width));
      }
      const mid = table.reduce((a, r) => a + r[2], 0) + nSpaces * SPACE_EM * 100;
      const size = Math.min((100 * W * 0.99) / mid, window.innerHeight * maxVh);
      const k = size / 100;
      table = table.map((r) => r.map((v) => v * k));
      spaceW = SPACE_EM * size;
      H = size * 0.82;
      el.style.fontSize = `${size}px`;
      let x = 0;
      let li = 0;
      for (const c of chars) {
        if (c === " ") {
          x += spaceW;
          continue;
        }
        centers[li] = x + table[li][2] / 2;
        x += table[li][2];
        li++;
      }
      ready = true;
      layout(sx, sy, amp);
    };

    const tick = (now: number) => {
      raf = 0;
      if (!visible) return;
      if (ready) {
        const rect = el.getBoundingClientRect();
        const idle = now - lastMove > 2600;
        let tx: number;
        let ty: number;
        let want: number;
        if (!idle) {
          tx = px - rect.left;
          ty = py - rect.top;
          want = 1;
        } else if (reduce) {
          tx = sx;
          ty = sy;
          want = 0;
        } else {
          // Tak ada penunjuk: gelombang pelan supaya namanya tetap hidup (juga di layar sentuh).
          tx = W * (0.5 + 0.46 * Math.sin(now * 0.00055));
          ty = H / 2;
          want = 0.85;
        }
        sx += (tx - sx) * 0.14;
        sy += (ty - sy) * 0.14;
        amp += (want - amp) * 0.08;
        layout(sx, sy, amp);
      }
      raf = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      px = e.clientX;
      py = e.clientY;
      lastMove = performance.now();
    };

    const ro = new ResizeObserver(() => {
      if (el.clientWidth !== lastW) {
        lastW = el.clientWidth;
        measure();
      }
    });
    ro.observe(el);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(tick);
    });
    io.observe(el);
    window.addEventListener("pointermove", onMove, { passive: true });

    let alive = true;
    const remeasure = () => {
      if (alive) measure();
    };
    document.fonts?.load('800 100px "Anybody Variable"').then(remeasure, () => {});
    document.fonts?.ready.then(remeasure, () => {});

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, [text, maxVh]);

  return (
    <div ref={wrap} aria-hidden className="cair" style={{ fontSize: "10vw" }}>
      {text.split("").map((c, i) =>
        c === " " ? (
          <span key={i} style={{ width: `${SPACE_EM}em` }} />
        ) : (
          <span key={i} data-l>
            {c}
          </span>
        ),
      )}
    </div>
  );
}

export function FluidName({ name }: { name: string }) {
  const words = name.split(" ");
  return (
    <>
      {/* Layar lebar: satu baris penuh. Layar kecil: satu kata per baris. */}
      <div className="hidden md:block">
        <FluidLine text={name} maxVh={0.42} />
      </div>
      <div className="grid gap-2 md:hidden">
        {words.map((w) => (
          <FluidLine key={w} text={w} maxVh={0.24} />
        ))}
      </div>
    </>
  );
}
