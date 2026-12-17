import { useEffect, useRef, useState } from "react";
import animeBocchi from "../assets/anime-bocchi.jpg";
import { Duotone } from "../components/Duotone";
import { InlineField } from "../components/InlineField";
import { pesan, profil } from "../data/content";
import { setVisitor, visitor } from "../lib/session";
import { useStore } from "../lib/store";

const WEB3FORMS_KEY = (import.meta.env.VITE_WEB3FORMS_KEY ?? "").trim();
const SEND_LOG_KEY = "ah:kirim-log";
const COOLDOWN_MS = 5 * 60 * 1000; // 5 menit jeda antar kirim
const DAILY_WINDOW_MS = 24 * 60 * 60 * 1000; // 24 jam
const MAX_DAILY = 3; // maksimal 3 pesan per 24 jam
const MIN_FILL_MS = 3000; // minimal 3 detik sejak halaman dibuka (anti-bot)
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function readSendLog(): number[] {
  try {
    const raw = localStorage.getItem(SEND_LOG_KEY);
    const arr = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(arr)) return [];
    const cutoff = Date.now() - DAILY_WINDOW_MS;
    return arr.filter((t): t is number => typeof t === "number" && t > cutoff).sort((a, b) => a - b);
  } catch {
    return [];
  }
}

function recordSend(now: number): number[] {
  const next = [...readSendLog(), now];
  try {
    localStorage.setItem(SEND_LOG_KEY, JSON.stringify(next));
  } catch {
    /* abaikan jika penyimpanan penuh / mode privat */
  }
  return next;
}

function formatCountdown(ms: number): string {
  const total = Math.max(0, Math.ceil(ms / 1000));
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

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
  const mountedAt = useRef(Date.now());
  const [niat, setNiat] = useState(0);
  const [waktu, setWaktu] = useState(0);
  const [untuk, setUntuk] = useState("");
  const [replyEmail, setReplyEmail] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<{ text: string; tone: "info" | "ok" | "err" }>({ text: "", tone: "info" });
  const [sendLog, setSendLog] = useState<number[]>(() => readSendLog());
  const [now, setNow] = useState(() => Date.now());

  const lastSent = sendLog[sendLog.length - 1] ?? 0;
  const cooldownLeft = Math.max(0, lastSent + COOLDOWN_MS - now);
  const dailyRemaining = Math.max(0, MAX_DAILY - sendLog.length);

  useEffect(() => {
    if (cooldownLeft <= 0) return;
    const t = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(t);
  }, [cooldownLeft > 0]);

  const text = `Halo ${profil.panggilan}, saya ${name.trim() || "…"}. Saya ingin ${pesan.niat[niat]} untuk ${
    untuk.trim() || "…"
  }, dan waktunya ${pesan.waktu[waktu]}.${replyEmail.trim() ? ` Balas ke ${replyEmail.trim()}.` : ""}`;

  const mailto = `mailto:${profil.email}?subject=${encodeURIComponent(
    `Halo dari ${name.trim() || "pengunjung situs"}`,
  )}&body=${encodeURIComponent(text)}`;

  const showTempStatus = (msg: string, tone: "info" | "ok" | "err" = "info", duration = 4500) => {
    setStatus({ text: msg, tone });
    if (duration > 0) {
      window.setTimeout(() => {
        setStatus((prev) => (prev.text === msg ? { text: "", tone: "info" } : prev));
      }, duration);
    }
  };

  const copy = async (value: string, okMessage: string) => {
    try {
      await navigator.clipboard.writeText(value);
      showTempStatus(okMessage, "ok", 3200);
    } catch {
      showTempStatus("Tidak bisa menyalin otomatis — blok teksnya lalu salin manual, ya.", "err", 4000);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sending) return;

    // Lapis 1: Honeypot (bot otomatis biasanya mengisi semua input)
    if (honeypot.trim() !== "") {
      showTempStatus("Pesan terkirim. Terima kasih!", "ok");
      return;
    }

    // Lapis 2: Minimum waktu pengisian
    if (Date.now() - mountedAt.current < MIN_FILL_MS) {
      showTempStatus("Tunggu sebentar sebelum mengirim pesan, ya.", "err");
      return;
    }

    // Lapis 3: Cek batas kuota harian & cooldown
    const currentLog = readSendLog();
    setSendLog(currentLog);
    const currentNow = Date.now();
    setNow(currentNow);

    if (currentLog.length >= MAX_DAILY) {
      showTempStatus(`Batas kirim hari ini (${MAX_DAILY} pesan) sudah tercapai. Coba lagi besok atau kirim lewat email langsung.`, "err", 6000);
      return;
    }

    const last = currentLog[currentLog.length - 1] ?? 0;
    const wait = last + COOLDOWN_MS - currentNow;
    if (wait > 0) {
      showTempStatus(`Tunggu ${formatCountdown(wait)} lagi sebelum mengirim pesan berikutnya.`, "err");
      return;
    }

    // Lapis 4: Validasi input
    const cleanName = name.trim();
    const cleanProject = untuk.trim();
    const cleanEmail = replyEmail.trim();

    if (cleanName.length < 2) {
      showTempStatus("Isi namamu dulu (minimal 2 huruf).", "err");
      return;
    }
    if (cleanProject.length < 3) {
      showTempStatus("Sebutkan proyek atau keperluannya dulu (minimal 3 huruf).", "err");
      return;
    }
    if (!EMAIL_RE.test(cleanEmail)) {
      showTempStatus("Masukkan alamat email yang valid supaya saya bisa membalas.", "err");
      return;
    }

    if (!WEB3FORMS_KEY) {
      showTempStatus(
        "Kirim langsung belum aktif (VITE_WEB3FORMS_KEY belum diisi). Sementara pakai tombol Buka email atau Salin pesan.",
        "err",
        6500,
      );
      return;
    }

    setSending(true);
    setStatus({ text: "Mengirim pesan ke Gmail...", tone: "info" });

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `[Portofolio] Pesan baru dari ${cleanName}`,
          from_name: cleanName,
          email: cleanEmail,
          message: text,
          keperluan: pesan.niat[niat],
          proyek: cleanProject,
          tenggat: pesan.waktu[waktu],
          botcheck: "",
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) {
        throw new Error(data.message || "Gagal mengirim pesan.");
      }

      const updated = recordSend(Date.now());
      setSendLog(updated);
      setNow(Date.now());
      setUntuk("");
      showTempStatus("Pesan berhasil dikirim ke Gmail Hakim! Terima kasih sudah menghubungi.", "ok", 7000);
    } catch {
      showTempStatus(
        "Gagal mengirim langsung. Coba lagi sebentar lagi atau gunakan tombol Buka email.",
        "err",
        6000,
      );
    } finally {
      setSending(false);
    }
  };

  const blocked = sending || cooldownLeft > 0 || dailyRemaining <= 0;

  return (
    <section
      id="kontak"
      className="relative overflow-hidden scroll-mt-14 border-t border-ink px-5 py-20 md:px-10 md:py-28"
    >
      {/* Cetak Screenprint Anime Sisi Kanan (seamless, ikut warna tinta TopBar) */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 z-0 hidden w-[40vw] max-w-[540px] select-none opacity-[0.26] lg:block [mask-image:linear-gradient(to_left,black_38%,rgba(0,0,0,0.48)_72%,transparent_100%)]"
      >
        <Duotone
          src={animeBocchi}
          alt=""
          className="h-full w-full [&_img]:h-full [&_img]:w-full [&_img]:object-cover [&_img]:object-top"
        />
      </div>

      <div className="relative z-10 flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="label text-soft">連絡 · Kontak · langsung ke Gmail</p>
          <h2 className="judul mt-3 text-[clamp(2.5rem,6vw,5rem)]">Susun pesanmu.</h2>
        </div>
        <p className="max-w-[42ch] text-soft">
          Isi yang bergaris putus-putus, klik yang berwarna untuk mengganti pilihan. Pesan langsung masuk ke Gmail
          saya (dibatasi {MAX_DAILY}× per hari & jeda 5 menit untuk mencegah spam).
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="relative z-10">
        {/* Honeypot anti-bot: tidak terlihat oleh manusia */}
        <input
          type="text"
          name="botcheck"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="pointer-events-none fixed -left-[9999px] h-0 w-0 opacity-0"
        />

        <p className="mt-12 max-w-[26ch] text-[clamp(1.75rem,4.6vw,4.25rem)] font-medium leading-[1.28] tracking-[-0.02em] md:mt-16">
          Halo {profil.panggilan}, saya{" "}
          <InlineField
            value={name}
            onChange={setVisitor}
            placeholder="namamu"
            label="Nama kamu"
            autoComplete="given-name"
          />
          . Saya ingin <Cycle options={pesan.niat} value={niat} onChange={setNiat} label="Keperluan" /> untuk{" "}
          <InlineField
            value={untuk}
            onChange={setUntuk}
            placeholder="proyek apa?"
            label="Untuk proyek atau usaha apa"
            maxLength={48}
          />
          , dan waktunya <Cycle options={pesan.waktu} value={waktu} onChange={setWaktu} label="Tenggat" />. Balas ke{" "}
          <InlineField
            value={replyEmail}
            onChange={setReplyEmail}
            placeholder="email@kamu.com"
            label="Alamat email balasan kamu"
            type="email"
            autoComplete="email"
            autoCapitalize="none"
            maxLength={64}
          />
          .
        </p>

        <div className="mt-12 flex flex-wrap items-center gap-3">
          <button
            type="submit"
            disabled={blocked}
            className="tombol tombol-isi"
            data-cursor={blocked ? undefined : "kirim ke Gmail"}
          >
            {sending
              ? "Mengirim..."
              : cooldownLeft > 0
                ? `Tunggu ${formatCountdown(cooldownLeft)}`
                : dailyRemaining <= 0
                  ? "Kuota hari ini habis"
                  : "Kirim pesan"}
            {!sending && cooldownLeft <= 0 && dailyRemaining > 0 && <span aria-hidden>→</span>}
          </button>
          <a href={mailto} className="tombol" data-cursor="buka aplikasi email">
            Buka email <span aria-hidden>↗</span>
          </a>
          <button type="button" className="tombol" onClick={() => copy(text, "Pesan tersalin.")}>
            Salin pesan
          </button>
          <span className="label text-soft tabular-nums">
            Sisa kuota hari ini: {dailyRemaining}/{MAX_DAILY}
          </span>
        </div>

        {status.text && (
          <p
            role="status"
            aria-live="polite"
            className={
              status.tone === "err"
                ? "mt-4 text-sm font-medium text-spot"
                : status.tone === "ok"
                  ? "mt-4 text-sm font-medium text-ink"
                  : "mt-4 text-sm text-soft"
            }
          >
            {status.text}
          </p>
        )}
      </form>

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
