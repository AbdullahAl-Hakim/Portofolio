import { useEffect } from "react";
import { CursorLabel } from "./components/CursorLabel";
import { LiveTicker, TopBar } from "./components/TopBar";
import { profil } from "./data/content";
import { startTracking } from "./lib/session";
import { About } from "./sections/About";
import { Contact } from "./sections/Contact";
import { Guestbook } from "./sections/Guestbook";
import { Hero } from "./sections/Hero";
import { Journey } from "./sections/Journey";
import { Laras } from "./sections/Laras";
import { Receipt } from "./sections/Receipt";
import { Works } from "./sections/Works";

export default function App() {
  useEffect(() => startTracking(), []);

  return (
    <>
      <a
        href="#karya"
        className="tombol tombol-isi sr-only fixed left-3 top-3 z-[80] focus:not-sr-only focus:fixed focus:inline-flex"
      >
        Lompat ke karya
      </a>
      <TopBar />
      <main>
        <Hero />
        <Works />
        <Journey />
        <About />
        <Laras />
        <Guestbook />
        <Contact />
        <Receipt />
      </main>
      <footer className="label flex flex-wrap items-center justify-between gap-3 border-t border-ink px-5 pb-20 pt-6 text-soft md:px-10 md:pb-6">
        <span>
          © {new Date().getFullYear()} {profil.nama} · dirakit tangan, tanpa template
        </span>
        <a href="#atas" className="border-b border-current pb-0.5 text-ink md:mr-44">
          Kembali ke atas ↑
        </a>
      </footer>
      <LiveTicker />
      <CursorLabel />
      <div className="bintik" aria-hidden />
    </>
  );
}
