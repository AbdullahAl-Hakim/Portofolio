import { useState } from "react";
import { InlineField } from "../components/InlineField";
import { pesan, profil } from "../data/content";
import { setVisitor, visitor } from "../lib/session";
import { useStore } from "../lib/store";

/** Frasa yang berganti tiap diklik. Pakai span agar bisa terpotong baris seperti teks biasa. */
function Cycle({
  options,
  value,
  onChange,
  label,
}: {
  options: string[];
  value: number;
  onChange: (v: number) => void;
  label: string;
}) {
  const next = () => onChange((value + 1) % options.length);
  return (
    <span
      role="button"
      tabIndex={0}
      aria-label={`${label}: ${options[value]}. Tekan untuk mengganti pilihan.`}
      data-cursor="klik untuk ganti"
      onClick={next}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          next();
        }
      }}
      className="cursor-pointer select-none bg-spot box-decoration-clone px-[0.18em] text-onspot transition-colors duration-300 hover:bg-ink hover:text-paper"
    >
      {options[value]}
      <span aria-hidden className="ml-[0.25em] inline-block text-[0.6em] align-middle">
        ↻
      </span>
    </span>
  );
}

export function Contact() {
  const name = useStore(visitor);
  const [niat, setNiat] = useState(0);
  const [waktu, setWaktu] = useState(0);
  const [untuk, setUntuk] = useState("");
  const [status, setStatus] = useState("");

  const text = `Halo ${profil.panggilan}, saya ${name.trim() || "…"}. Saya ingin ${pesan.niat[niat]} untuk ${
    untuk.trim() || "…"
  }, dan waktunya ${pesan.waktu[waktu]}.`;
  const mailto = `mailto:${profil.email}?subject=${encodeURIComponent(
    `Halo dari ${name.trim() || "pengunjung situs"}`,
  )}&body=${encodeURIComponent(text)}`;

  const copy = async (value: string, okMessage: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setStatus(okMessage);
    } catch {
      setStatus("Tidak bisa menyalin otomatis — blok teksnya lalu salin manual, ya.");
    }
    window.setTimeout(() => setStatus(""), 3200);
  };

  return (
    <section id="kontak" className="scroll-mt-14 border-t border-ink px-5 py-20 md:px-10 md:py-28">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="label text-soft">Kontak · tanpa formulir</p>
          <h2 className="judul mt-3 text-[clamp(2.5rem,6vw,5rem)]">Susun pesanmu.</h2>
        </div>
        <p className="max-w-[40ch] text-soft">
          Isi yang bergaris putus-putus, klik yang berwarna untuk mengganti pilihan. Kalimatnya langsung jadi isi
          email.
        </p>
      </div>

      <p className="mt-12 max-w-[26ch] text-[clamp(1.75rem,4.6vw,4.25rem)] font-medium leading-[1.28] tracking-[-0.02em] md:mt-16">
        Halo {profil.panggilan}, saya{" "}
        <InlineField value={name} onChange={setVisitor} placeholder="namamu" label="Nama kamu" autoComplete="given-name" />
        . Saya ingin <Cycle options={pesan.niat} value={niat} onChange={setNiat} label="Keperluan" /> untuk{" "}
        <InlineField
          value={untuk}
          onChange={setUntuk}
          placeholder="proyek apa?"
          label="Untuk proyek atau usaha apa"
          maxLength={36}
        />
        , dan waktunya <Cycle options={pesan.waktu} value={waktu} onChange={setWaktu} label="Tenggat" />.
      </p>

      <div className="mt-12 flex flex-wrap items-center gap-3">
        <a href={mailto} className="tombol tombol-isi" data-cursor="buka aplikasi email">
          Kirim lewat email <span aria-hidden>→</span>
        </a>
        <button type="button" className="tombol" onClick={() => copy(text, "Pesan tersalin.")}>
          Salin pesan
        </button>
        <p role="status" className="text-sm text-soft">
          {status}
        </p>
      </div>

      <div className="mt-16 grid gap-8 border-t border-line pt-8 md:grid-cols-12">
        <div className="md:col-span-6">
          <p className="label text-soft">Atau langsung</p>
          <button
            type="button"
            onClick={() => copy(profil.email, "Alamat email tersalin.")}
            data-cursor="salin alamat"
            className="mt-2 block max-w-full text-left text-[clamp(1.25rem,2.6vw,2rem)] font-medium underline decoration-spot decoration-[3px] underline-offset-[6px] [overflow-wrap:anywhere]"
          >
            {profil.email}
          </button>
        </div>
        <div className="md:col-span-6">
          <p className="label text-soft">Di tempat lain</p>
          <ul className="mt-2 flex flex-wrap gap-x-8 gap-y-2 text-[clamp(1.25rem,2.6vw,2rem)] font-medium">
            {profil.sosial.map((s) => (
              <li key={s.label}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  className="underline decoration-line decoration-[3px] underline-offset-[6px] transition-colors hover:decoration-spot"
                >
                  {s.label}
                  <span aria-hidden className="ml-1 text-[0.7em]">
                    ↗
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
