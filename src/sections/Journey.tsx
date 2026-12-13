import { useState } from "react";
import { jejak, karya, type Jejak, type JejakKategori } from "../data/content";
import { activeWork, bump } from "../lib/session";
import { cn } from "../utils/cn";

type Filter = "semua" | JejakKategori;

const FILTER_OPTIONS: { id: Filter; label: string }[] = [
  { id: "semua", label: "Semua" },
  { id: "pendidikan", label: "Pendidikan" },
  { id: "pengalaman", label: "Pengalaman" },
  { id: "pencapaian", label: "Pencapaian" },
];

const KATEGORI_LABEL: Record<JejakKategori, string> = {
  pendidikan: "Pendidikan",
  pengalaman: "Pengalaman",
  pencapaian: "Pencapaian",
};

export function Journey() {
  const [filter, setFilter] = useState<Filter>("semua");
  const [expanded, setExpanded] = useState<string[]>([jejak[0]?.id ?? "", jejak[1]?.id ?? ""].filter(Boolean));
  const [counted, setCounted] = useState<string[]>([]);

  const items = filter === "semua" ? jejak : jejak.filter((j) => j.kategori === filter);

  const countFor = (f: Filter) => (f === "semua" ? jejak.length : jejak.filter((j) => j.kategori === f).length);

  const toggle = (id: string) => {
    const isOpen = expanded.includes(id);
    setExpanded((prev) => (isOpen ? prev.filter((x) => x !== id) : [...prev, id]));
    if (!isOpen && !counted.includes(id)) {
      setCounted((prev) => [...prev, id]);
      bump("journeys");
    }
  };

  const openProjectCard = (karyaId: string) => {
    const idx = karya.findIndex((k) => k.id === karyaId);
    if (idx === -1) return;
    document.getElementById("karya")?.scrollIntoView({ behavior: "smooth" });
    activeWork.set(idx);
    bump("opened");
  };

  return (
    <section id="jejak" className="scroll-mt-14 border-t border-ink px-5 py-20 md:px-10 md:py-28">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
        <div>
          <p className="label text-soft">Jejak · pendidikan, magang & pencapaian</p>
          <h2 className="judul mt-3 text-[clamp(2.5rem,7vw,6rem)]">
            Yang sudah
            <br />
            dilalui.
          </h2>
        </div>
        <div className="max-w-[44ch]">
          <p className="text-soft">
            Ringkasan perjalanan belajar di sekolah, pengalaman magang di industri, sampai pencapaian proyek yang sudah
            dirilis. Ketuk tiap baris untuk membuka rinciannya.
          </p>
          <div role="tablist" aria-label="Filter kategori jejak" className="mt-5 flex flex-wrap gap-2">
            {FILTER_OPTIONS.map((opt) => {
              const active = filter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(opt.id)}
                  className={cn("tombol", active && "tombol-isi")}
                >
                  <span>{opt.label}</span>
                  <span className="tabular-nums opacity-75">({countFor(opt.id)})</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <ol className="mt-12 border-t border-ink">
        {items.map((item, idx) => (
          <JourneyRow
            key={item.id}
            item={item}
            index={idx}
            isOpen={expanded.includes(item.id)}
            onToggle={() => toggle(item.id)}
            onOpenCard={openProjectCard}
          />
        ))}
      </ol>
    </section>
  );
}

function JourneyRow({
  item,
  index,
  isOpen,
  onToggle,
  onOpenCard,
}: {
  item: Jejak;
  index: number;
  isOpen: boolean;
  onToggle: () => void;
  onOpenCard: (karyaId: string) => void;
}) {
  const num = String(index + 1).padStart(2, "0");

  return (
    <li className="border-b border-ink">
      <div className="grid gap-4 py-6 md:grid-cols-12 md:items-start md:gap-6">
        <div className="flex flex-wrap items-center gap-3 md:col-span-3 md:flex-col md:items-start md:gap-2">
          <span className="label flex items-center gap-2 text-soft tabular-nums">
            <span>{num}</span>
            <span aria-hidden>·</span>
            <span>{item.periode}</span>
            {item.aktif && (
              <span
                className="kedip inline-block h-2 w-2 rounded-full bg-spot"
                title="Sedang berlangsung"
                aria-label="Sedang berlangsung"
              />
            )}
          </span>
          <span
            className={cn(
              "label inline-block border px-2 py-0.5 text-[11px]",
              item.kategori === "pencapaian"
                ? "border-spot bg-spot text-onspot"
                : "border-ink text-ink",
            )}
          >
            {KATEGORI_LABEL[item.kategori]}
          </span>
        </div>

        <div className="md:col-span-9">
          <button
            type="button"
            onClick={onToggle}
            aria-expanded={isOpen}
            data-cursor={isOpen ? "tutup rincian" : "buka rincian"}
            className="group flex w-full items-start justify-between gap-4 text-left"
          >
            <div>
              <h3 className="judul text-[clamp(1.35rem,2.6vw,2.15rem)] !leading-[1.05] transition-colors group-hover:text-spot">
                {item.judul}
              </h3>
              <p className="label mt-2 text-soft">
                {item.instansi}
                {item.lokasi ? ` · ${item.lokasi}` : ""}
              </p>
            </div>
            <span
              aria-hidden
              className="mt-1 grid h-8 w-8 shrink-0 place-items-center border border-ink font-mono text-sm transition-colors group-hover:bg-ink group-hover:text-paper"
            >
              {isOpen ? "−" : "+"}
            </span>
          </button>

          <p className="mt-3 max-w-[62ch] text-[16px] leading-relaxed text-soft">{item.ringkas}</p>

          {isOpen && (
            <div className="mt-5 border-t border-line pt-4">
              <ul className="grid gap-2 text-[15px] leading-relaxed">
                {item.poin.map((p) => (
                  <li key={p} className="flex items-start gap-3">
                    <span aria-hidden className="mt-2 block h-1.5 w-1.5 shrink-0 bg-spot" />
                    <span className="max-w-[60ch]">{p}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                {item.tag && item.tag.length > 0 && (
                  <ul className="flex flex-wrap gap-1.5" aria-label="Sorotan">
                    {item.tag.map((t) => (
                      <li key={t} className="label border border-line bg-paper2 px-2 py-0.5 text-[11px] text-soft">
                        {t}
                      </li>
                    ))}
                  </ul>
                )}

                {item.karyaId && (
                  <button
                    type="button"
                    onClick={() => onOpenCard(item.karyaId!)}
                    data-cursor="buka kartu karya"
                    className="tombol tombol-isi"
                  >
                    Lihat kartu karya <span aria-hidden>↗</span>
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </li>
  );
}
