import { useCallback, useEffect, useRef, useState } from "react";
import { kemampuan } from "../data/content";
import { strike } from "../lib/audio";
import { bump } from "../lib/session";
import { cn } from "../utils/cn";

type Tape = { i: number; t: number }[];
type Mode = "diam" | "rekam" | "putar";

export function Laras() {
  const section = useRef<HTMLElement>(null);
  const inView = useRef(false);
  const tape = useRef<Tape>([]);
  const recStart = useRef(0);
  const timers = useRef<number[]>([]);
  const modeRef = useRef<Mode>("diam");
  const mutedRef = useRef(false);

  const [pulse, setPulse] = useState<number[]>(() => kemampuan.map(() => 0));
  const [last, setLast] = useState<number | null>(null);
  const [count, setCount] = useState(0);
  const [mode, setModeState] = useState<Mode>("diam");
  const [muted, setMuted] = useState(false);
  const [tapeLen, setTapeLen] = useState(0);

  const setMode = (m: Mode) => {
    modeRef.current = m;
    setModeState(m);
  };

  const hit = useCallback((i: number, fromTape = false) => {
    if (!mutedRef.current) strike(kemampuan[i].hz);
    setPulse((p) => p.map((v, j) => (j === i ? v + 1 : v)));
    setLast(i);
    if (fromTape) return;
    setCount((c) => c + 1);
    bump("notes");
    if (modeRef.current === "rekam") {
      const now = performance.now();
      if (!tape.current.length) recStart.current = now;
      tape.current.push({ i, t: now - recStart.current });
      setTapeLen(tape.current.length);
    }
  }, []);

  const clearTimers = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  };

  const toggleRecord = () => {
    if (mode === "rekam") {
      setMode("diam");
      return;
    }
    clearTimers();
    tape.current = [];
    setTapeLen(0);
    setMode("rekam");
  };

  const togglePlay = () => {
    if (mode === "putar") {
      clearTimers();
      setMode("diam");
      return;
    }
    if (!tape.current.length) return;
    setMode("putar");
    const end = tape.current[tape.current.length - 1].t;
    timers.current = tape.current.map((ev) => window.setTimeout(() => hit(ev.i, true), ev.t + 120));
    timers.current.push(window.setTimeout(() => setMode("diam"), end + 800));
  };

  // Tombol keyboard hanya aktif saat bagian ini terlihat dan pengunjung tidak sedang mengetik.
  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => (inView.current = entry.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    const onKey = (e: KeyboardEvent) => {
      if (!inView.current || e.repeat || e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable)) return;
      if (document.querySelector("dialog[open]")) return;
      const i = kemampuan.findIndex((k) => k.kunci === e.key.toLowerCase());
      if (i >= 0) hit(i);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      io.disconnect();
      window.removeEventListener("keydown", onKey);
      timers.current.forEach((t) => window.clearTimeout(t));
    };
  }, [hit]);

  const rows = [kemampuan.slice(0, 4), kemampuan.slice(4)];

  return (
    <section id="laras" ref={section} className="scroll-mt-14 border-t border-ink px-5 py-20 md:px-10 md:py-28">
      <div className="grid gap-x-12 gap-y-8 lg:grid-cols-12 lg:grid-rows-[auto_1fr]">
        <div className="lg:col-span-4">
          <p className="label text-soft">Kemampuan · laras pelog</p>
          <h2 className="judul mt-3 text-[clamp(2.5rem,6vw,5rem)] lg:text-[clamp(2.75rem,4.2vw,4rem)]">Bunyikan satu-satu.</h2>
          <p className="mt-5 max-w-[42ch] text-soft">
            Daftar kemampuan biasanya berupa deretan logo. Di sini bentuknya bonang: delapan pencon, delapan
            kemampuan. Ketuk penconnya
            <span className="hidden md:inline">
              , atau pakai tombol <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd> <kbd>F</kbd> dan <kbd>Z</kbd> <kbd>X</kbd>{" "}
              <kbd>C</kbd> <kbd>V</kbd>
            </span>
            . Rekam, lalu putar ulang lagumu.
          </p>

        </div>

        <div className="lg:col-span-8 lg:col-start-5 lg:row-span-2 lg:row-start-1">
          <div className="border border-ink bg-paper2 p-3 transition-colors duration-300 sm:p-8">
            <div className="grid gap-4 sm:gap-8">
              {rows.map((row, r) => (
                <div key={r} className="grid grid-cols-2 gap-x-3 gap-y-4 sm:grid-cols-4 sm:gap-6">
                  {row.map((k, j) => {
                    const i = r * 4 + j;
                    const n = pulse[i];
                    return (
                      <button
                        key={k.nama}
                        type="button"
                        onClick={() => hit(i)}
                        aria-label={`${k.nama} — bunyikan`}
                        data-cursor="pukul"
                        className="group flex touch-manipulation items-center gap-2.5 text-left sm:flex-col sm:items-stretch sm:gap-4 sm:text-center"
                      >
                        <span className="relative grid aspect-square w-14 shrink-0 place-items-center rounded-full border-[1.5px] border-ink bg-paper transition-[transform,background-color] duration-150 group-active:scale-[0.96] sm:w-full">
                          <span className="absolute inset-[14%] rounded-full border border-ink" />
                          <span
                            key={`r${n}`}
                            className={cn(
                              "absolute inset-0 rounded-full border-[3px] border-spot opacity-0",
                              n > 0 && "riak",
                            )}
                          />
                          <span
                            key={`p${n}`}
                            className={cn(
                              "relative grid h-[36%] w-[36%] place-items-center rounded-full bg-ink",
                              n > 0 && "pencu-pukul",
                            )}
                          >
                            <span aria-hidden className="hidden font-mono text-sm uppercase text-paper md:block">
                              {k.kunci}
                            </span>
                          </span>
                        </span>
                        <span className="min-w-0 text-sm font-medium leading-tight [overflow-wrap:anywhere] sm:text-base">{k.nama}</span>
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
          <p className="label mt-3 text-soft">
            Bunyi disintesis langsung di perambanmu — tidak ada berkas audio yang diunduh.
          </p>
        </div>
        <div className="lg:col-span-4 lg:col-start-1 lg:row-start-2">
          <div className="border border-ink">
            <div className="label flex justify-between border-b border-ink px-4 py-2">
              <span>Terakhir dibunyikan</span>
              <span className="tabular-nums">{count} nada</span>
            </div>
            <div className="min-h-[9.5rem] px-4 py-5" aria-live="polite">
              {last === null ? (
                <p className="text-soft">Belum ada bunyi. Ketuk salah satu pencon untuk mulai.</p>
              ) : (
                <>
                  <p className="judul text-[1.6rem]">{kemampuan[last].nama}</p>
                  <p className="mt-2.5 text-[15px] leading-relaxed">{kemampuan[last].catatan}</p>
                </>
              )}
            </div>
            <div className="grid grid-cols-3 border-t border-ink">
              <button
                type="button"
                onClick={toggleRecord}
                disabled={mode === "putar"}
                aria-pressed={mode === "rekam"}
                className={cn(
                  "label flex min-h-12 items-center justify-center gap-2 border-r border-ink px-2 transition-colors",
                  mode === "rekam" ? "bg-spot text-onspot" : "hover:bg-ink hover:text-paper",
                )}
              >
                <span aria-hidden className={cn(mode === "rekam" && "kedip")}>
                  {mode === "rekam" ? "■" : "●"}
                </span>
                {mode === "rekam" ? "Selesai" : "Rekam"}
              </button>
              <button
                type="button"
                onClick={togglePlay}
                disabled={mode === "rekam" || tapeLen === 0}
                className={cn(
                  "label flex min-h-12 items-center justify-center gap-2 border-r border-ink px-2 transition-colors",
                  mode === "putar" ? "bg-spot text-onspot" : "hover:bg-ink hover:text-paper",
                )}
              >
                <span aria-hidden>{mode === "putar" ? "■" : "▶"}</span>
                {mode === "putar" ? "Stop" : `Putar${tapeLen ? ` (${tapeLen})` : ""}`}
              </button>
              <button
                type="button"
                onClick={() => {
                  mutedRef.current = !muted;
                  setMuted(!muted);
                }}
                aria-pressed={!muted}
                className="label flex min-h-12 items-center justify-center gap-2 px-2 transition-colors hover:bg-ink hover:text-paper"
              >
                {muted ? "Suara mati" : "Suara nyala"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
