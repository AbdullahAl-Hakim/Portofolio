import { useMemo, useState } from "react";
import {
  AndroidLogo,
  ArrowLeft,
  Check,
  Copy,
  DownloadSimple,
  LinuxLogo,
  MagnifyingGlass,
  WindowsLogo,
} from "@phosphor-icons/react";
import animeRisoImg from "../assets/rilis/anime-riso.jpg";
import { AppDetailPage } from "../components/AppDetailPage";
import { Duotone } from "../components/Duotone";
import type { AppCategory, AppEntry } from "../data/releases";
import { useReleases } from "../hooks/useReleases";
import {
  detectVisitorOS,
  formatDate,
  osLabel,
  pickPrimaryAsset,
} from "../utils/platform";

const FILTERS: { id: AppCategory; label: string }[] = [
  { id: "all", label: "Semua" },
  { id: "android", label: "Android APK" },
  { id: "game", label: "Game 3D" },
  { id: "desktop", label: "Desktop" },
  { id: "cli", label: "CLI / TUI" },
];

interface ReleasesViewProps {
  activeAppId: string | null;
  onOpenApp: (id: string) => void;
  onBackToCatalog: () => void;
  onBackToPortfolio: () => void;
}

export function ReleasesView({
  activeAppId,
  onOpenApp,
  onBackToCatalog,
  onBackToPortfolio,
}: ReleasesViewProps) {
  const { apps, syncing } = useReleases();
  const visitorOS = useMemo(() => detectVisitorOS(), []);
  const [category, setCategory] = useState<AppCategory>("all");
  const [query, setQuery] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const activeApp = useMemo(
    () => (activeAppId ? apps.find((a) => a.id === activeAppId) ?? null : null),
    [apps, activeAppId]
  );

  const filteredApps = useMemo(() => {
    const q = query.trim().toLowerCase();
    return apps.filter((app) => {
      const catOk = category === "all" || app.category.includes(category);
      const qOk =
        q.length === 0 ||
        app.name.toLowerCase().includes(q) ||
        app.tagline.toLowerCase().includes(q) ||
        app.description.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [apps, category, query]);

  const handleCopyCommand = async (app: AppEntry) => {
    if (!app.cliCommand) return;
    try {
      await navigator.clipboard.writeText(app.cliCommand);
      setCopiedId(app.id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // ignore
    }
  };

  if (activeApp) {
    return (
      <AppDetailPage
        app={activeApp}
        visitorOS={visitorOS}
        onBack={onBackToCatalog}
      />
    );
  }

  return (
    <section className="max-w-7xl mx-auto px-5 md:px-10 pt-22 pb-20 space-y-6">
      {/* Clear Back Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-line">
        <button
          type="button"
          onClick={onBackToPortfolio}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-[2px] border border-ink bg-paper text-sm font-semibold text-ink hover:bg-ink hover:text-paper transition-colors cursor-pointer"
        >
          <ArrowLeft size={16} weight="bold" />
          Kembali ke Karya
        </button>

        <span className="font-mono text-xs text-soft">
          {filteredApps.length} rilis · {osLabel(visitorOS)}
          {syncing ? " · menyinkronkan..." : ""}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Left Sticky Anime Poster Sidebar */}
        <aside className="lg:col-span-4 xl:col-span-3 lg:sticky lg:top-20 space-y-5 bg-paper border border-ink rounded-[2px] p-5 shadow-[6px_6px_0_var(--ink)]">
          {/* 4-Swatch Bar */}
          <div className="space-y-1">
            <div className="grid grid-cols-4 w-36 h-3 border border-ink/25">
              <span className="bg-ink" />
              <span className="bg-spot" />
              <span className="bg-paper2" />
              <span className="bg-soft" />
            </div>
            <div className="grid grid-cols-4 w-36 text-[8px] font-medium text-soft">
              <span>Anna</span>
              <span>Yanami</span>
              <span>Hakim</span>
              <span>Hub</span>
            </div>
          </div>

          {/* Poster Display Headline + Phonetic */}
          <div>
            <h1 className="font-display text-3xl font-bold tracking-tight leading-none text-ink">
              Catalog
            </h1>
            <p className="font-mono italic text-xs text-soft mt-1">
              ˈkæt.ə.lɒɡ · {filteredApps.length} rilis · {osLabel(visitorOS)}
              {syncing ? " · sync" : ""}
            </p>
          </div>

          {/* Framed Anime Risograph Artwork (Ink-Reactive Duotone) */}
          <div className="relative aspect-[4/4.3] w-full overflow-hidden border border-ink bg-spot rounded-[2px]">
            <Duotone
              src={animeRisoImg}
              alt="Anime risograph editorial poster"
              className="w-full h-full object-cover [&_img]:object-top"
            />
          </div>

          {/* Search Input */}
          <div className="relative w-full">
            <MagnifyingGlass
              size={14}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-soft pointer-events-none"
            />
            <input
              id="catalog-search"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari aplikasi..."
              aria-label="Cari aplikasi"
              className="w-full pl-8 pr-3 py-2 rounded-[2px] bg-paper2/60 border border-ink/30 text-xs text-ink placeholder:text-soft focus:outline-none focus:border-spot"
            />
          </div>

          {/* Editorial Numbered Category Filter */}
          <div
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 gap-1.5"
            role="tablist"
            aria-label="Filter kategori"
          >
            {FILTERS.map((f, idx) => {
              const active = category === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(f.id)}
                  className={`flex items-center justify-between px-3 py-2 rounded-[2px] text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? "bg-spot text-onspot border-ink shadow-[2px_2px_0_var(--ink)]"
                      : "bg-paper2/40 text-ink border-ink/20 hover:border-ink"
                  }`}
                >
                  <span>{f.label}</span>
                  <span
                    className={`font-mono text-[10px] ${
                      active ? "opacity-85" : "text-soft"
                    }`}
                  >
                    0{idx}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Poster Corner Credits */}
          <div className="pt-2 border-t border-line flex items-center justify-between font-mono italic text-[10px] text-soft">
            <span>_annayanami</span>
            <span>_hakimreleases</span>
          </div>
        </aside>

        {/* Right Main Catalog Plates (Uniform 2-Column Editorial Grid) */}
        <div className="lg:col-span-8 xl:col-span-9">
          {filteredApps.length === 0 ? (
            <div className="py-12 px-6 text-center space-y-4 border border-ink bg-paper rounded-[2px] shadow-[4px_4px_0_var(--ink)] flex flex-col items-center">
              <img
                src={animeRisoImg}
                alt="Tidak ditemukan"
                className="w-24 h-24 object-cover object-top rounded-[2px] border border-ink shadow-[3px_3px_0_var(--spot)]"
              />
              <p className="text-sm text-soft">
                Tidak ada aplikasi yang cocok dengan &ldquo;{query}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCategory("all");
                  setQuery("");
                }}
                className="px-4 py-2 rounded-[2px] text-xs font-semibold border border-ink bg-spot text-onspot hover:bg-ink hover:text-paper transition-colors cursor-pointer"
              >
                Reset filter
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
              {filteredApps.map((app, index) => {
                const primary = pickPrimaryAsset(app, visitorOS);
                const hasAndroid = app.assets.some(
                  (a) => a.platform === "android"
                );
                const hasLinux =
                  app.assets.some((a) => a.platform === "linux") ||
                  app.category.includes("cli");
                const hasWin = app.assets.some((a) => a.platform === "windows");
                const editionNumber = String(index + 1).padStart(2, "0");

                return (
                  <article
                    key={app.id}
                    className="group bg-paper border border-ink rounded-[2px] p-4 space-y-3.5 shadow-[4px_4px_0_var(--ink)] hover:shadow-[4px_4px_0_var(--spot)] transition-shadow duration-200 flex flex-col justify-between"
                  >
                    <div className="space-y-3.5">
                      {/* Top Editorial Index Strip */}
                      <div className="flex items-center justify-between text-[11px] font-mono border-b border-line pb-2">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-spot">
                            NO. {editionNumber}
                          </span>
                          {app.featured && (
                            <span className="px-1.5 py-0.5 bg-spot text-onspot text-[9px] font-bold rounded-[2px]">
                              UTAMA
                            </span>
                          )}
                        </div>
                        <span className="italic text-soft">
                          {app.version} · {formatDate(app.updatedAt)}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => onOpenApp(app.id)}
                        className="block w-full text-left cursor-pointer"
                      >
                        <div className="relative aspect-[16/9] w-full rounded-[2px] overflow-hidden border border-ink bg-spot">
                          {app.image && (
                            <>
                              <img
                                src={app.image}
                                alt={`${app.name} preview`}
                                className="w-full h-full object-cover riso-duotone group-hover:scale-[1.03] transition-transform duration-500"
                                loading="lazy"
                              />
                              <img
                                src={app.image}
                                alt=""
                                aria-hidden="true"
                                className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 group-hover:scale-[1.03] transition-all duration-500"
                                loading="lazy"
                              />
                            </>
                          )}
                        </div>
                      </button>
                    </div>

                    <div className="flex items-start justify-between gap-3 pt-0.5">
                      <button
                        type="button"
                        onClick={() => onOpenApp(app.id)}
                        className="text-left space-y-1 min-w-0 cursor-pointer"
                      >
                        <h2 className="font-display text-xl font-bold tracking-tight text-ink group-hover:text-spot transition-colors">
                          {app.name}
                        </h2>
                        <p className="text-xs sm:text-sm text-soft leading-snug">
                          {app.tagline}
                        </p>
                        <div className="flex items-center gap-1.5 pt-1 text-ink/80">
                          {hasAndroid && <AndroidLogo size={14} weight="bold" />}
                          {hasLinux && <LinuxLogo size={14} weight="bold" />}
                          {hasWin && <WindowsLogo size={14} weight="bold" />}
                          <span className="font-mono text-[11px] text-soft ml-1">
                            {app.stack.slice(0, 2).join(" · ")}
                          </span>
                        </div>
                      </button>

                      <div className="shrink-0 pt-0.5">
                        {primary ? (
                          <a
                            href={primary.url}
                            download
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[2px] bg-spot text-onspot text-xs font-semibold border border-ink shadow-[2px_2px_0_var(--ink)] hover:bg-ink hover:text-paper transition-colors whitespace-nowrap"
                          >
                            <DownloadSimple size={14} weight="bold" />
                            {primary.format}
                          </a>
                        ) : app.cliCommand ? (
                          <button
                            type="button"
                            onClick={() => handleCopyCommand(app)}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[2px] bg-spot text-onspot text-xs font-semibold border border-ink shadow-[2px_2px_0_var(--ink)] hover:bg-ink hover:text-paper transition-colors whitespace-nowrap cursor-pointer"
                          >
                            {copiedId === app.id ? (
                              <>
                                <Check size={14} weight="bold" />
                                Disalin
                              </>
                            ) : (
                              <>
                                <Copy size={14} />
                                Cargo
                              </>
                            )}
                          </button>
                        ) : null}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
