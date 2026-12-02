import { useEffect, useRef, useState } from "react";
import { profil } from "../data/content";
import { bump, visitor } from "../lib/session";
import { useStore } from "../lib/store";
import { cn } from "../utils/cn";

type Note = { id: string; img: string | null; msg: string; name: string; at: number; rot: number };

const KEY = "ah:tamu";
const CW = 720;
const CH = 480;
const INK = "#121211";

const load = (): Note[] => {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
};

const tanggal = (at: number) => new Date(at).toLocaleDateString("id-ID", { day: "numeric", month: "short" });

export function Guestbook() {
  const name = useStore(visitor).trim();
  const canvas = useRef<HTMLCanvasElement>(null);
  const stroke = useRef<{ id: number; x: number; y: number } | null>(null);
  const [notes, setNotes] = useState<Note[]>(load);
  const [fresh, setFresh] = useState<string | null>(null);
  const [hasInk, setHasInk] = useState(false);
  const [thick, setThick] = useState(false);
  const [msg, setMsg] = useState("");
  const [hint, setHint] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(notes));
    } catch {
      /* penyimpanan penuh: catatan tetap tampil sampai tab ditutup */
    }
  }, [notes]);

  const point = (e: { clientX: number; clientY: number }) => {
    const r = canvas.current!.getBoundingClientRect();
    return { x: ((e.clientX - r.left) * CW) / r.width, y: ((e.clientY - r.top) * CH) / r.height };
  };

  const onDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (e.button !== 0) return;
    const ctx = canvas.current?.getContext("2d");
    if (!ctx) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const p = point(e);
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.arc(p.x, p.y, (thick ? 13 : 5) / 2, 0, Math.PI * 2);
    ctx.fill();
    stroke.current = { id: e.pointerId, ...p };
    setHasInk(true);
    setHint("");
  };

  const onMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const s = stroke.current;
    const ctx = canvas.current?.getContext("2d");
    if (!s || !ctx || s.id !== e.pointerId) return;
    const events = e.nativeEvent.getCoalescedEvents?.() ?? [];
    const list = events.length ? events : [e.nativeEvent];
    ctx.strokeStyle = INK;
    ctx.lineWidth = thick ? 13 : 5;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(s.x, s.y);
    for (const ev of list) {
      const p = point(ev);
      ctx.lineTo(p.x, p.y);
      s.x = p.x;
      s.y = p.y;
    }
    ctx.stroke();
  };

  const onUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (stroke.current?.id === e.pointerId) stroke.current = null;
  };

  const clear = () => {
    canvas.current?.getContext("2d")?.clearRect(0, 0, CW, CH);
    setHasInk(false);
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = msg.trim();
    if (!hasInk && !text) {
      setHint("Coret sesuatu atau tulis pesan dulu, ya.");
      return;
    }
    let img: string | null = null;
    if (hasInk && canvas.current) {
      const small = document.createElement("canvas");
      small.width = CW / 2;
      small.height = CH / 2;
      small.getContext("2d")?.drawImage(canvas.current, 0, 0, small.width, small.height);
      img = small.toDataURL("image/png");
    }
    const note: Note = {
      id: `${Date.now()}`,
      img,
      msg: text,
      name: name || "Tamu tanpa nama",
      at: Date.now(),
      rot: Math.round((Math.random() * 10 - 5) * 10) / 10,
    };
    setNotes((n) => [note, ...n].slice(0, 12));
    setFresh(note.id);
    bump("doodles");
    clear();
    setMsg("");
    setHint("Tertempel. Coretanmu tersimpan di perangkat ini.");
  };

  const remove = (id: string) => setNotes((n) => n.filter((x) => x.id !== id));

  return (
    <section id="tamu" className="scroll-mt-14 border-t border-ink px-5 py-20 md:px-10 md:py-28">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="label text-soft">Buku tamu · versi coret-coret</p>
          <h2 className="judul mt-3 text-[clamp(2.5rem,6vw,5rem)] lg:text-[clamp(3rem,4.7vw,4.5rem)]">
            Tinggalkan coretan.
          </h2>
          <p className="mt-5 max-w-[42ch] text-soft">
            Gambar apa saja pakai jari atau mouse, tambahkan pesan kalau mau, lalu tempel di dinding sebelah.
          </p>

          <form onSubmit={submit} className="mt-8">
            <div className="relative border border-ink bg-print">
              <canvas
                ref={canvas}
                width={CW}
                height={CH}
                role="img"
                aria-label="Area gambar. Opsional — kamu juga bisa menulis pesan saja di kolom di bawah."
                data-cursor="gambar di sini"
                onPointerDown={onDown}
                onPointerMove={onMove}
                onPointerUp={onUp}
                onPointerCancel={onUp}
                className="block aspect-[3/2] w-full cursor-crosshair touch-none"
              />
              {!hasInk && (
                <span
                  aria-hidden
                  className="label pointer-events-none absolute inset-0 grid place-items-center text-[#6b6a64]"
                >
                  ✎ gambar di sini
                </span>
              )}
            </div>

            <div className="flex border-x border-b border-ink">
              <button
                type="button"
                onClick={() => setThick(false)}
                aria-pressed={!thick}
                aria-label="Pena tipis"
                className={cn(
                  "grid h-11 w-12 place-items-center border-r border-ink transition-colors",
                  !thick ? "bg-ink text-paper" : "hover:bg-paper2",
                )}
              >
                <span className="block h-1 w-1 rounded-full bg-current" />
              </button>
              <button
                type="button"
                onClick={() => setThick(true)}
                aria-pressed={thick}
                aria-label="Pena tebal"
                className={cn(
                  "grid h-11 w-12 place-items-center border-r border-ink transition-colors",
                  thick ? "bg-ink text-paper" : "hover:bg-paper2",
                )}
              >
                <span className="block h-2.5 w-2.5 rounded-full bg-current" />
              </button>
              <button
                type="button"
                onClick={clear}
                disabled={!hasInk}
                className="label ml-auto h-11 border-l border-ink px-4 transition-colors hover:bg-ink hover:text-paper"
              >
                Hapus gambar
              </button>
            </div>

            <label className="mt-4 block">
              <span className="label text-soft">Pesan singkat (opsional)</span>
              <input
                type="text"
                value={msg}
                onChange={(e) => setMsg(e.target.value)}
                maxLength={60}
                placeholder="mis. situsnya rame, kayak pasar malam"
                className="mt-1.5 block h-12 w-full rounded-none border border-ink bg-transparent px-3 text-base placeholder:text-soft placeholder:opacity-100 focus:bg-paper2"
              />
            </label>

            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
              <button type="submit" className="tombol tombol-isi">
                Tempel di dinding <span aria-hidden>→</span>
              </button>
              <p role="status" className="text-sm text-soft">
                {hint}
              </p>
            </div>
          </form>
        </div>

        <div className="lg:col-span-7">
          <div className="meja relative min-h-full border border-ink p-5 pb-12 sm:p-8 sm:pb-14">
            <ul className="flex flex-wrap items-start gap-x-5 gap-y-7">
              {notes.map((n) => (
                <li
                  key={n.id}
                  className={cn("relative w-[calc(50%-0.625rem)] sm:w-48", n.id === fresh && "tempel")}
                  style={{ transform: `rotate(${n.rot}deg)` }}
                >
                  <Tape />
                  <div className="bg-print p-3 pt-4 text-printink shadow-[0_14px_18px_-12px_rgba(0,0,0,0.5)]">
                    {n.img && (
                      <img src={n.img} alt={`Coretan dari ${n.name}`} className="aspect-[3/2] w-full" draggable={false} />
                    )}
                    {n.msg && <p className="mt-1 text-[15px] font-medium leading-snug [overflow-wrap:anywhere]">{n.msg}</p>}
                    <p className="mt-2 flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-wider text-[#55554f]">
                      <span className="truncate">{n.name}</span>
                      <span className="shrink-0">{tanggal(n.at)}</span>
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => remove(n.id)}
                    aria-label={`Cabut coretan dari ${n.name}`}
                    data-cursor="cabut"
                    className="absolute -right-2 -top-2 grid h-7 w-7 place-items-center rounded-full border border-printink bg-print font-mono text-xs text-printink hover:bg-printink hover:text-print"
                  >
                    ✕
                  </button>
                </li>
              ))}

              {/* Dua catatan pembuka dari pemilik situs */}
              <li className="relative w-[calc(50%-0.625rem)] sm:w-48" style={{ transform: "rotate(-3deg)" }}>
                <Tape />
                <div className="bg-print p-3 pt-4 text-printink shadow-[0_14px_18px_-12px_rgba(0,0,0,0.5)]">
                  <svg viewBox="0 0 120 80" className="aspect-[3/2] w-full" aria-hidden fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M38 14c-16 4-24 18-22 32 2 16 16 26 34 25 20-1 34-12 34-30 0-16-12-28-30-29-6 0-11 0-16 2z" />
                    <path d="M40 34c1 3 1 5 0 7M62 33c1 3 1 5 0 7" />
                    <path d="M36 50c6 9 22 10 30 0" />
                    <path d="M94 20l8-8M98 30h11M92 10V2" />
                  </svg>
                  <p className="mt-1 text-[15px] font-medium leading-snug">Coret apa saja. Serius, apa saja.</p>
                  <p className="mt-2 flex justify-between font-mono text-[10px] uppercase tracking-wider text-[#55554f]">
                    <span>{profil.panggilan}</span>
                    <span>pemilik</span>
                  </p>
                </div>
              </li>
              <li className="relative w-[calc(50%-0.625rem)] sm:w-48" style={{ transform: "rotate(2.5deg)" }}>
                <Tape />
                <div className="bg-print p-3 pt-4 text-printink shadow-[0_14px_18px_-12px_rgba(0,0,0,0.5)]">
                  <svg viewBox="0 0 120 80" className="aspect-[3/2] w-full" aria-hidden fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14 58c8-22 16-30 24-30s8 18 16 18 10-28 20-28 12 26 32 30" />
                    <path d="M96 40l12 8-13 7" />
                    <path d="M12 70h96" strokeDasharray="2 7" />
                  </svg>
                  <p className="mt-1 text-[15px] font-medium leading-snug">Dinding ini belum tersambung ke server.</p>
                  <p className="mt-2 flex justify-between font-mono text-[10px] uppercase tracking-wider text-[#55554f]">
                    <span>{profil.panggilan}</span>
                    <span>pemilik</span>
                  </p>
                </div>
              </li>
            </ul>
            <p className="label absolute inset-x-5 bottom-3 text-soft sm:inset-x-8">
              Coretanmu hanya tersimpan di peramban ini — orang lain tidak melihatnya.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Tape() {
  return (
    <span
      aria-hidden
      className="absolute -top-2.5 left-1/2 z-10 h-5 w-16 -translate-x-1/2 -rotate-2 bg-spot opacity-90 transition-colors duration-300"
    />
  );
}
