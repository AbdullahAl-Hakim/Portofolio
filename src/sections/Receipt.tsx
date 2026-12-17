import { useEffect, useRef, useState } from "react";
import { profil } from "../data/content";
import { durasi, jarak, startedAt, stats, visitNo, visitor } from "../lib/session";
import { useStore } from "../lib/store";
import { cn } from "../utils/cn";

function Row({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="flex items-baseline gap-2">
      <dt>{label}</dt>
      <span aria-hidden className="min-w-4 flex-1 -translate-y-[3px] border-b border-dotted border-printink/50" />
      <dd className="tabular-nums">{value}</dd>
    </div>
  );
}

type ReceiptRow = [string, string | number];

function renderReceiptPng(opts: {
  title: string;
  meta: ReceiptRow[];
  items: ReceiptRow[];
  bars: number[];
  guestName: string;
  spotColor: string;
}) {
  const scale = 2;
  const width = 420;
  const padX = 28;
  const rowH = 24;
  const height =
    96 + // header
    opts.meta.length * rowH +
    32 +
    opts.items.length * rowH +
    32 +
    56 + // total + note
    44 + // hanko stamp row
    58 + // barcode
    52; // footer + zigzag

  const canvas = document.createElement("canvas");
  canvas.width = width * scale;
  canvas.height = height * scale;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.scale(scale, scale);

  // Kertas struk dengan tepi bawah bergerigi
  const tooth = 14;
  const toothH = 8;
  ctx.fillStyle = "#f6f5f0";
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(width, 0);
  ctx.lineTo(width, height - toothH);
  for (let x = width; x > 0; x -= tooth) {
    ctx.lineTo(x - tooth / 2, height);
    ctx.lineTo(Math.max(0, x - tooth), height - toothH);
  }
  ctx.closePath();
  ctx.fill();

  const ink = "#121211";
  ctx.fillStyle = ink;
  ctx.strokeStyle = ink;
  ctx.textBaseline = "alphabetic";

  let y = 40;
  ctx.textAlign = "center";
  ctx.font = '800 22px "Anybody Variable", "Arial Narrow", sans-serif';
  ctx.fillText(opts.title, width / 2, y);

  y += 22;
  ctx.font = '500 12px "DM Mono", ui-monospace, monospace';
  ctx.fillText("STRUK KUNJUNGAN", width / 2, y);

  const drawDashed = (lineY: number) => {
    ctx.save();
    ctx.setLineDash([5, 4]);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(padX, lineY);
    ctx.lineTo(width - padX, lineY);
    ctx.stroke();
    ctx.restore();
  };

  const drawRows = (rows: ReceiptRow[]) => {
    ctx.font = '400 12px "DM Mono", ui-monospace, monospace';
    for (const [label, rawVal] of rows) {
      const k = label.toUpperCase();
      const v = String(rawVal).toUpperCase();
      ctx.textAlign = "left";
      ctx.fillText(k, padX, y);
      ctx.textAlign = "right";
      ctx.fillText(v, width - padX, y);

      const kw = ctx.measureText(k).width;
      const vw = ctx.measureText(v).width;
      const dotStart = padX + kw + 8;
      const dotEnd = width - padX - vw - 8;
      if (dotEnd > dotStart + 6) {
        ctx.save();
        ctx.strokeStyle = "rgba(18, 18, 17, 0.45)";
        ctx.setLineDash([2, 4]);
        ctx.beginPath();
        ctx.moveTo(dotStart, y - 3);
        ctx.lineTo(dotEnd, y - 3);
        ctx.stroke();
        ctx.restore();
      }
      y += rowH;
    }
  };

  y += 18;
  drawDashed(y);
  y += 24;
  drawRows(opts.meta);

  y += 4;
  drawDashed(y);
  y += 24;
  drawRows(opts.items);

  y += 4;
  drawDashed(y);
  y += 28;

  ctx.font = '600 16px "DM Mono", ui-monospace, monospace';
  ctx.textAlign = "left";
  ctx.fillText("TOTAL", padX, y);
  ctx.textAlign = "right";
  ctx.fillText("RP 0", width - padX, y);

  y += 20;
  ctx.font = '400 12px "DM Mono", ui-monospace, monospace';
  ctx.textAlign = "left";
  ctx.fillText("Gratis. Bayarnya cukup dengan kabar.", padX, y);

  // Stempel Hanko Jepang di PNG
  y += 16;
  drawDashed(y);
  y += 22;
  ctx.save();
  ctx.font = '400 10px "DM Mono", ui-monospace, monospace';
  ctx.fillStyle = "rgba(18, 18, 17, 0.7)";
  ctx.textAlign = "left";
  ctx.fillText("ZINE · ED. 2026", padX, y);

  ctx.translate(width - padX - 42, y - 4);
  ctx.rotate(-0.06);
  ctx.strokeStyle = opts.spotColor;
  ctx.fillStyle = opts.spotColor;
  ctx.lineWidth = 2;
  ctx.strokeRect(-42, -12, 84, 22);
  ctx.font = '700 11px "DM Mono", ui-monospace, monospace';
  ctx.textAlign = "center";
  ctx.fillText("済 HAKIM", 0, 3);
  ctx.restore();

  // Barcode
  y += 14;
  const gap = 2;
  const totalBarW = opts.bars.reduce((acc, b) => acc + b, 0) + (opts.bars.length - 1) * gap;
  let bx = (width - totalBarW) / 2;
  for (let i = 0; i < opts.bars.length; i++) {
    const bw = opts.bars[i];
    if (i % 2 === 0) {
      ctx.fillStyle = ink;
      ctx.fillRect(bx, y, bw, 40);
    }
    bx += bw + gap;
  }

  y += 60;
  ctx.textAlign = "center";
  ctx.font = '500 12px "DM Mono", ui-monospace, monospace';
  ctx.fillText(`TERIMA KASIH SUDAH MAMPIR${opts.guestName ? `, ${opts.guestName.toUpperCase()}` : ""}.`, width / 2, y);

  return canvas.toDataURL("image/png");
}

export function Receipt() {
  const s = useStore(stats);
  const name = useStore(visitor).trim();
  const holder = useRef<HTMLDivElement>(null);
  const [printed, setPrinted] = useState(false);
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const t = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(t);
  }, []);

  useEffect(() => {
    const el = holder.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPrinted(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const bars = Array.from({ length: 46 }, (_, i) => ((i * 7 + visitNo * 3 + (i % 5)) % 4) + 1);
  const waktu = new Date(startedAt).toLocaleString("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  const metaRows: ReceiptRow[] = [
    ["Tanggal", waktu],
    ["Tamu", name || "Tanpa nama"],
    ["Kunjungan ke", visitNo],
  ];

  const statRows: ReceiptRow[] = [
    ["Lama mampir", durasi(now - startedAt)],
    ["Kursor berjalan", jarak(s.cursorPx)],
    ["Halaman digulir", jarak(s.scrollPx)],
    ["Klik & ketukan", s.clicks],
    ["Kartu dilempar", s.thrown],
    ["Karya dibuka", s.opened],
    ["Jejak dibaca", s.journeys],
    ["Pertanyaan", s.asked],
    ["Nada dibunyikan", s.notes],
    ["Coretan ditempel", s.doodles],
    ["Ganti tinta", s.inks],
  ];

  const downloadPng = () => {
    const spotColor =
      getComputedStyle(document.documentElement).getPropertyValue("--spot").trim() || "#2b44ff";
    const dataUrl = renderReceiptPng({
      title: profil.nama,
      meta: metaRows,
      items: statRows,
      bars,
      guestName: name,
      spotColor,
    });
    if (!dataUrl) return;
    const a = document.createElement("a");
    a.href = dataUrl;
    a.download = `struk-${profil.panggilan.toLowerCase()}-${visitNo}.png`;
    a.click();
  };

  return (
    <section id="struk" className="scroll-mt-14 border-t border-ink px-5 py-20 md:px-10 md:py-28">
      <div id="struk-grid" className="grid gap-12 md:grid-cols-12">
        <div className="no-print md:col-span-6 flex flex-col justify-between gap-10">
          <div>
            <p className="label text-soft">領収 · Penutup · bukti kunjungan</p>
            <h2 className="judul mt-3 text-[clamp(2.5rem,7vw,6rem)]">Ini struknya{name ? `, ${name}` : ""}.</h2>
            <p className="mt-5 max-w-[44ch] text-soft">
              Semua yang kamu lakukan di halaman ini dihitung: seberapa jauh kursormu berjalan, berapa kartu yang
              kamu lempar, berapa jejak yang kamu baca, sampai nada yang kamu bunyikan. Angkanya terus bertambah selama
              tab ini terbuka.
            </p>
            <p className="mt-3 max-w-[44ch] text-soft">
              Tidak ada yang dikirim ke mana pun — hitungan ini hanya hidup di perambanmu.
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              <button type="button" className="tombol tombol-isi" onClick={downloadPng}>
                Unduh PNG
              </button>
              <button type="button" className="tombol" onClick={() => window.print()}>
                Cetak / PDF
              </button>
              <a href="#karya" className="tombol">
                Main lagi <span aria-hidden>↑</span>
              </a>
            </div>
          </div>

          {/* Japanese Zine Colophon */}
          <div className="hidden max-w-[40ch] border-t border-line pt-5 md:block">
            <div className="flex items-center justify-between gap-4">
              <span
                aria-hidden
                className="grid h-2.5 w-20 grid-cols-4 border border-ink/25"
              >
                <span className="bg-ink" />
                <span className="bg-spot" />
                <span className="bg-paper2" />
                <span className="bg-soft" />
              </span>
              <span className="font-mono text-[11px] tracking-widest text-soft">
                ハキム · 領収書 · 2026
              </span>
            </div>
            <p className="mt-3 font-mono text-[11px] leading-relaxed text-soft">
              COLOPHON — Dicetak langsung di peramban dengan tinta pilihanmu. Stempel <span className="text-spot font-semibold">済 HAKIM</span> ikut tercetak otomatis pada berkas PNG.
            </p>
          </div>
        </div>

        <div id="struk-kolom" className="md:col-span-5 md:col-start-8">
          <div className="mx-auto w-full max-w-[22rem]">
            {/* Mulut printer */}
            <div className="no-print relative z-10 h-4 rounded-full border border-ink bg-ink" />
            <div
              id="struk-holder"
              ref={holder}
              className="-mt-2 overflow-hidden px-3 pb-8 [filter:drop-shadow(0_12px_10px_rgba(0,0,0,0.22))]"
            >
              <div
                id="struk-kertas"
                className={cn(
                  "struk bg-print px-5 pb-9 pt-7 font-mono text-[12.5px] uppercase leading-relaxed tracking-wide text-printink",
                  printed ? "struk-cetak" : "invisible",
                )}
              >
                <p className="judul text-center text-xl normal-case">{profil.nama}</p>
                <p className="mt-1 text-center">Struk kunjungan</p>
                <div className="my-4 border-t border-dashed border-printink" />
                <dl className="grid gap-0.5">
                  {metaRows.map(([label, value]) => (
                    <Row key={label} label={label} value={value} />
                  ))}
                </dl>
                <div className="my-4 border-t border-dashed border-printink" />
                <dl className="grid gap-0.5">
                  {statRows.map(([label, value]) => (
                    <Row key={label} label={label} value={value} />
                  ))}
                </dl>
                <div className="my-4 border-t border-dashed border-printink" />
                <div className="flex items-baseline justify-between text-base font-medium">
                  <span>Total</span>
                  <span>Rp 0</span>
                </div>
                <p className="mt-1 normal-case tracking-normal">Gratis. Bayarnya cukup dengan kabar.</p>
                {/* Stempel Hanko Jepang */}
                <div className="mt-4 flex items-center justify-between border-t border-dashed border-printink/40 pt-3">
                  <span className="text-[10px] tracking-widest opacity-70">
                    ZINE · ED. 2026
                  </span>
                  <span
                    aria-label="Stempel terverifikasi"
                    className="inline-flex items-center gap-1.5 -rotate-3 border-2 border-spot px-2 py-0.5 text-[10px] font-bold tracking-widest text-spot"
                  >
                    <span className="text-xs leading-none">済</span>
                    <span>HAKIM</span>
                  </span>
                </div>
                <div aria-hidden className="mt-4 flex h-10 items-stretch justify-center gap-[2px]">
                  {bars.map((b, i) => (
                    <span key={i} className={i % 2 ? "" : "bg-printink"} style={{ width: b }} />
                  ))}
                </div>
                <p className="mt-3 text-center">
                  Terima kasih sudah mampir{name ? `, ${name}` : ""}.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
