import { useEffect, useState } from "react";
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
import { ReleasesView } from "./sections/ReleasesView";
import { Works } from "./sections/Works";

function parseReleasesHash(): { inReleases: boolean; appId: string | null } {
  if (typeof window === "undefined") return { inReleases: false, appId: null };
  const h = window.location.hash;
  if (h === "#/rilis" || h === "#/rilis/") {
    return { inReleases: true, appId: null };
  }
  const match = h.match(/^#\/rilis\/([^/?#]+)/);
  if (match) {
    return { inReleases: true, appId: decodeURIComponent(match[1]) };
  }
  return { inReleases: false, appId: null };
}

export default function App() {
  useEffect(() => startTracking(), []);

  const [route, setRoute] = useState(() => parseReleasesHash());

  useEffect(() => {
    const onHashChange = () => {
      const next = parseReleasesHash();
      setRoute(next);
      if (next.inReleases) {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        const targetId = window.location.hash.replace(/^#/, "");
        if (targetId && !targetId.startsWith("/")) {
          setTimeout(() => {
            document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth" });
          }, 40);
        }
      }
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const openReleaseApp = (id: string) => {
    window.location.hash = `#/rilis/${id}`;
  };

  const backToReleases = () => {
    window.location.hash = "#/rilis";
  };

  const backToPortfolio = () => {
    window.location.hash = "#karya";
  };

  return (
    <>
      <a
        href={route.inReleases ? "#/rilis" : "#karya"}
        className="tombol tombol-isi sr-only fixed left-3 top-3 z-[80] focus:not-sr-only focus:fixed focus:inline-flex"
      >
        {route.inReleases ? "Lompat ke katalog rilis" : "Lompat ke karya"}
      </a>
      <TopBar inReleases={route.inReleases} />
      <main>
        {route.inReleases ? (
          <ReleasesView
            activeAppId={route.appId}
            onOpenApp={openReleaseApp}
            onBackToCatalog={backToReleases}
            onBackToPortfolio={backToPortfolio}
          />
        ) : (
          <>
            <Hero />
            <Works />
            <Journey />
            <About />
            <Laras />
            <Guestbook />
            <Contact />
            <Receipt />
          </>
        )}
      </main>
      <footer className="label flex flex-wrap items-center justify-between gap-3 border-t border-ink px-5 pb-20 pt-6 text-soft md:px-10 md:pb-6">
        <span>
          © {new Date().getFullYear()} {profil.nama} · dirakit tangan, tanpa template
        </span>
        {route.inReleases ? (
          <button
            type="button"
            onClick={backToPortfolio}
            className="border-b border-current pb-0.5 text-ink md:mr-44 cursor-pointer"
          >
            Kembali ke Portofolio ←
          </button>
        ) : (
          <a href="#atas" className="border-b border-current pb-0.5 text-ink md:mr-44">
            Kembali ke atas ↑
          </a>
        )}
      </footer>
      <LiveTicker />
      <CursorLabel />
      <div className="bintik" aria-hidden />
    </>
  );
}
