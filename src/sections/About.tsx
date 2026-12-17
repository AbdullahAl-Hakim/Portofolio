import { useEffect, useRef, useState } from "react";
import animeAbout from "../assets/anime-about.jpg";
import { Duotone } from "../components/Duotone";
import { profil, tanya } from "../data/content";
import { bump, visitor } from "../lib/session";
import { useStore } from "../lib/store";
import { cn } from "../utils/cn";

/** Jawaban muncul seperti diketik. Teks lengkap tetap ada (transparan) agar tata letak & pembaca layar stabil. */
function Typed({ text }: { text: string }) {
  const reduce = useRef(window.matchMedia("(prefers-reduced-motion: reduce)").matches).current;
  const [n, setN] = useState(reduce ? text.length : 0);

  useEffect(() => {
    if (n >= text.length) return;
    const t = window.setTimeout(() => setN((v) => Math.min(text.length, v + 2)), 14);
    return () => window.clearTimeout(t);
  }, [n, text.length]);

  if (n >= text.length) return <>{text}</>;
  return (
    <span className="grid">
      <span className="col-start-1 row-start-1 select-none text-transparent">{text}</span>
      <span aria-hidden className="col-start-1 row-start-1">
        {text.slice(0, n)}
        <span className="kedip ml-0.5 inline-block h-[1em] w-[0.5em] translate-y-[0.15em] bg-spot" />
      </span>
    </span>
  );
}

export function About() {
  const name = useStore(visitor).trim();
  const [asked, setAsked] = useState<number[]>([]);
  const lastRef = useRef<HTMLDivElement>(null);

  const ask = (i: number) => {
    if (asked.includes(i)) return;
    setAsked((a) => [...a, i]);
    bump("asked");
  };

  useEffect(() => {
    if (!asked.length) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    lastRef.current?.scrollIntoView({ block: "nearest", behavior: reduce ? "auto" : "smooth" });
  }, [asked.length]);

  const done = asked.length === tanya.length;

  return (
    <section id="tentang" className="scroll-mt-14 border-t border-ink px-5 py-20 md:px-10 md:py-28">
      <div className="grid gap-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="md:sticky md:top-24">
            <p className="label text-soft">対談 · Tentang · wawancara swalayan</p>
            <h2 className="judul mt-3 text-[clamp(2.5rem,7vw,6rem)]">Tanya saja.</h2>
            <p className="mt-5 max-w-[40ch] text-soft">
              Biodata panjang jarang dibaca sampai habis. Pilih pertanyaannya, urutannya terserah kamu — saya jawab
              satu per satu.
            </p>

            {/* Poster Anime Editorial Berbingkai (Proporsional & Sticky bersama daftar pertanyaan) */}
            <figure className="mt-5 max-w-[290px] border border-ink bg-paper p-2.5 shadow-[4px_4px_0_var(--ink)]">
              <div className="mb-2 flex items-center justify-between">
                <span
                  aria-hidden
                  className="grid h-2 w-16 grid-cols-4 border border-ink/25"
                >
                  <span className="bg-ink" />
                  <span className="bg-spot" />
                  <span className="bg-paper2" />
                  <span className="bg-soft" />
                </span>
                <span className="font-mono text-[9.5px] italic text-soft">
                  対談 · 自己紹介
                </span>
              </div>
              <div className="overflow-hidden border border-ink bg-spot">
                <Duotone
                  src={animeAbout}
                  alt="Ilustrasi anime dialog editorial"
                  className="aspect-[4/3] w-full [&_img]:object-center"
                />
              </div>
            </figure>

            <ul className="mt-6 border-t border-ink">
              {tanya.map((t, i) => {
                const used = asked.includes(i);
                return (
                  <li key={t.q} className="border-b border-ink">
                    <button
                      type="button"
                      onClick={() => ask(i)}
                      disabled={used}
                      data-cursor={used ? undefined : "tanyakan"}
                      className={cn(
                        "group flex w-full items-center justify-between gap-4 py-3.5 text-left text-[17px] font-medium transition-[padding,background-color,color] duration-200",
                        used
                          ? "jelas text-soft line-through decoration-1"
                          : "hover:bg-spot hover:px-3 hover:text-onspot focus-visible:bg-spot focus-visible:px-3 focus-visible:text-onspot",
                      )}
                    >
                      <span>{t.q}</span>
                      <span aria-hidden className="font-mono text-sm">
                        {used ? "✓" : "→"}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
            <p className="label mt-3 text-soft tabular-nums">
              {asked.length} dari {tanya.length} terjawab
            </p>
          </div>
        </div>

        <div className="md:col-span-7 md:pl-6">
          <div className="border-t border-ink" aria-live="polite">
            <article className="border-b border-line py-7">
              <p className="label text-soft">{profil.panggilan} —</p>
              <p className="mt-3 max-w-[34ch] text-[clamp(1.35rem,2.3vw,1.9rem)] font-medium leading-snug">
                {name ? `Silakan, ${name}.` : "Silakan."} Mulai dari yang paling bikin penasaran.
              </p>
            </article>

            {asked.map((i, order) => (
              <article
                key={i}
                ref={order === asked.length - 1 ? lastRef : undefined}
                className="scroll-mb-24 border-b border-line py-7"
              >
                <p className="label text-soft">
                  <span className="text-spot">Q.0{order + 1}</span> · {name || "Kamu"} bertanya —
                </p>
                <h3 className="judul mt-2 text-[clamp(1.25rem,2.2vw,1.75rem)] !leading-[1.05]">{tanya[i].q}</h3>
                <p className="mt-4 max-w-[56ch] text-[clamp(1.05rem,1.5vw,1.25rem)] leading-relaxed">
                  <Typed text={tanya[i].a} />
                </p>
              </article>
            ))}

            {done && (
              <article className="py-7">
                <p className="label text-soft">{profil.panggilan} —</p>
                <p className="mt-3 max-w-[40ch] text-[clamp(1.35rem,2.3vw,1.9rem)] font-medium leading-snug">
                  Pertanyaannya habis. Kalau masih ada yang mengganjal,{" "}
                  <a href="#kontak" className="underline decoration-spot decoration-[3px] underline-offset-4">
                    tanyakan langsung
                  </a>
                  .
                </p>
              </article>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
