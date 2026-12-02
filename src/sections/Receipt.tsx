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

  return (
    <section id="struk" className="scroll-mt-14 border-t border-ink px-5 py-20 md:px-10 md:py-28">
      <div className="grid gap-12 md:grid-cols-12">
        <div className="md:col-span-6">
          <p className="label text-soft">Penutup · bukti kunjungan</p>
          <h2 className="judul mt-3 text-[clamp(2.5rem,7vw,6rem)]">Ini struknya{name ? `, ${name}` : ""}.</h2>
          <p className="mt-5 max-w-[44ch] text-soft">
            Semua yang kamu lakukan di halaman ini dihitung: seberapa jauh kursormu berjalan, berapa kartu yang
            kamu lempar, berapa nada yang kamu bunyikan. Angkanya terus bertambah selama tab ini terbuka.
          </p>
          <p className="mt-3 max-w-[44ch] text-soft">
            Tidak ada yang dikirim ke mana pun — hitungan ini hanya hidup di perambanmu.
          </p>
          <div className="mt-8 flex flex-wrap gap-2">
            <button type="button" className="tombol" onClick={() => window.print()}>
              Cetak struk
            </button>
            <a href="#karya" className="tombol">
              Main lagi <span aria-hidden>↑</span>
            </a>
          </div>
        </div>

        <div className="md:col-span-5 md:col-start-8">
          <div className="mx-auto w-full max-w-[22rem]">
            {/* Mulut printer */}
            <div className="relative z-10 h-4 rounded-full border border-ink bg-ink" />
            <div ref={holder} className="-mt-2 overflow-hidden px-3 pb-8 [filter:drop-shadow(0_12px_10px_rgba(0,0,0,0.22))]">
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
                  <Row label="Tanggal" value={waktu} />
                  <Row label="Tamu" value={name || "Tanpa nama"} />
                  <Row label="Kunjungan ke" value={visitNo} />
                </dl>
                <div className="my-4 border-t border-dashed border-printink" />
                <dl className="grid gap-0.5">
                  <Row label="Lama mampir" value={durasi(now - startedAt)} />
                  <Row label="Kursor berjalan" value={jarak(s.cursorPx)} />
                  <Row label="Halaman digulir" value={jarak(s.scrollPx)} />
                  <Row label="Klik & ketukan" value={s.clicks} />
                  <Row label="Kartu dilempar" value={s.thrown} />
                  <Row label="Karya dibuka" value={s.opened} />
                  <Row label="Pertanyaan" value={s.asked} />
                  <Row label="Nada dibunyikan" value={s.notes} />
                  <Row label="Coretan ditempel" value={s.doodles} />
                  <Row label="Ganti tinta" value={s.inks} />
                </dl>
                <div className="my-4 border-t border-dashed border-printink" />
                <div className="flex items-baseline justify-between text-base font-medium">
                  <span>Total</span>
                  <span>Rp 0</span>
                </div>
                <p className="mt-1 normal-case tracking-normal">Gratis. Bayarnya cukup dengan kabar.</p>
                <div aria-hidden className="mt-5 flex h-10 items-stretch justify-center gap-[2px]">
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
