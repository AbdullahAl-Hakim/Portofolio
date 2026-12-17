import { useEffect, useState } from "react";
import {
  AndroidLogo,
  ArrowLeft,
  ArrowSquareOut,
  CaretLeft,
  CaretRight,
  Check,
  Copy,
  Desktop,
  DownloadSimple,
  LinuxLogo,
  MagnifyingGlassPlus,
  TerminalWindow,
  WindowsLogo,
  X,
} from "@phosphor-icons/react";
import type { AppEntry, PlatformKind } from "../data/releases";
import {
  formatBytes,
  formatDate,
  pickPrimaryAsset,
  type VisitorOS,
} from "../utils/platform";
import { QrCodeBox } from "./QrCodeBox";

interface AppDetailPageProps {
  app: AppEntry;
  visitorOS: VisitorOS;
  onBack: () => void;
}

function PlatformIcon({ platform }: { platform: PlatformKind }) {
  switch (platform) {
    case "android":
      return <AndroidLogo size={17} weight="bold" />;
    case "linux":
      return <LinuxLogo size={17} weight="bold" />;
    case "windows":
      return <WindowsLogo size={17} weight="bold" />;
  }
}

export function AppDetailPage({ app, visitorOS, onBack }: AppDetailPageProps) {
  const [activeShot, setActiveShot] = useState(0);
  const [activeTermTab, setActiveTermTab] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setActiveShot(0);
    setActiveTermTab(0);
    setLightboxOpen(false);
    setCopied(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [app.id]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
      if (e.key === "ArrowLeft" && app.screenshots.length > 1) {
        setActiveShot((prev) =>
          prev === 0 ? app.screenshots.length - 1 : prev - 1
        );
      }
      if (e.key === "ArrowRight" && app.screenshots.length > 1) {
        setActiveShot((prev) => (prev + 1) % app.screenshots.length);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxOpen, app.screenshots.length]);

  const primaryAsset = pickPrimaryAsset(app, visitorOS);
  const apkAsset = app.assets.find((a) => a.platform === "android");
  const totalDownloads = app.assets.reduce((acc, a) => acc + a.downloads, 0);
  const currentShot = app.screenshots[activeShot] ?? app.screenshots[0];

  const handlePrevShot = () => {
    if (app.screenshots.length <= 1) return;
    setActiveShot((prev) =>
      prev === 0 ? app.screenshots.length - 1 : prev - 1
    );
  };

  const handleNextShot = () => {
    if (app.screenshots.length <= 1) return;
    setActiveShot((prev) => (prev + 1) % app.screenshots.length);
  };

  const handleCopyCli = async () => {
    if (!app.cliCommand) return;
    try {
      await navigator.clipboard.writeText(app.cliCommand);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-5 md:px-10 pt-22 pb-16 space-y-12">
      {/* Back bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-line">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-medium text-soft hover:text-ink transition-colors cursor-pointer"
        >
          <ArrowLeft size={16} weight="bold" />
          Kembali ke Katalog Rilis
        </button>

        <div className="flex items-center gap-2.5 font-mono text-xs text-soft">
          <span className="text-spot font-semibold">{app.version}</span>
          <span>·</span>
          <span>Rilis {formatDate(app.updatedAt)}</span>
          {totalDownloads > 0 && (
            <>
              <span>·</span>
              <span>{totalDownloads} unduhan</span>
            </>
          )}
        </div>
      </div>

      {/* Header + Primary Download */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 space-y-4">
          <div className="space-y-1">
            <h1 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-ink">
              {app.name}
            </h1>
            <p className="font-mono italic text-sm text-soft">
              {app.repo} · {app.version}
            </p>
          </div>
          <p className="text-lg text-ink leading-snug max-w-[54ch]">
            {app.tagline}
          </p>
          <p className="text-sm md:text-base text-soft leading-relaxed max-w-[62ch]">
            {app.description}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            {primaryAsset ? (
              <a
                href={primaryAsset.url}
                download
                className="inline-flex items-center gap-2 px-5 py-3 rounded-[2px] bg-spot text-onspot text-sm font-semibold border border-ink hover:bg-ink hover:text-paper transition-colors active:translate-y-[1px] whitespace-nowrap shadow-[4px_4px_0_var(--ink)]"
              >
                <DownloadSimple size={17} weight="bold" />
                Download {primaryAsset.label} ({formatBytes(primaryAsset.sizeBytes)})
              </a>
            ) : app.cliCommand ? (
              <button
                type="button"
                onClick={handleCopyCli}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-[2px] bg-spot text-onspot text-sm font-semibold border border-ink hover:bg-ink hover:text-paper transition-colors active:translate-y-[1px] whitespace-nowrap cursor-pointer shadow-[4px_4px_0_var(--ink)]"
              >
                {copied ? <Check size={16} weight="bold" /> : <Copy size={16} />}
                {copied ? "Perintah Disalin" : "Salin Perintah Cargo"}
              </button>
            ) : null}

            <a
              href={`https://github.com/${app.repo}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-3 rounded-[2px] border border-ink bg-paper text-ink text-sm font-medium hover:bg-ink hover:text-paper transition-colors whitespace-nowrap"
            >
              Source Code
              <ArrowSquareOut size={15} />
            </a>
          </div>
        </div>

        <div className="lg:col-span-4 space-y-4">
          {apkAsset && <QrCodeBox url={apkAsset.url} label="APK" />}
          <div className="bg-paper2/60 border border-ink rounded-[2px] p-4 space-y-2.5 text-xs">
            <div className="flex justify-between gap-2">
              <span className="text-soft">Dibuat oleh</span>
              <span className="text-ink font-semibold">Abdullah Al-Hakim</span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-soft">Teknologi</span>
              <span className="font-mono text-ink text-right">
                {app.stack.slice(0, 3).join(", ")}
              </span>
            </div>
            <div className="pt-2.5 border-t border-line text-soft leading-relaxed">
              {app.requirements}
            </div>
          </div>
        </div>
      </section>

      {/* Media Gallery */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl font-bold tracking-tight text-ink">
            Preview Aplikasi
          </h2>
          {app.screenshots.length > 1 && (
            <span className="font-mono text-xs text-soft">
              {activeShot + 1} / {app.screenshots.length}
            </span>
          )}
        </div>

        {currentShot ? (
          <div className="bg-paper border border-ink rounded-[2px] overflow-hidden shadow-[4px_4px_0_var(--ink)]">
            <div className="relative bg-paper2 h-[350px] md:h-[450px] flex items-center justify-center p-4 group">
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                className="relative flex items-center justify-center max-h-full max-w-full cursor-zoom-in"
                title="Klik untuk perbesar"
              >
                <img
                  src={currentShot.src}
                  alt={currentShot.caption}
                  className={
                    currentShot.device === "mobile"
                      ? "max-h-[415px] w-auto object-contain rounded-[2px] border border-ink/30 shadow-[6px_6px_0_rgba(18,18,17,0.18)]"
                      : "max-h-[420px] w-full object-contain rounded-[2px] border border-ink/25 shadow-[6px_6px_0_rgba(18,18,17,0.14)]"
                  }
                />
                <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[2px] bg-ink text-paper text-[11px] opacity-0 group-hover:opacity-100 transition-opacity">
                  <MagnifyingGlassPlus size={14} weight="bold" />
                  Perbesar
                </span>
              </button>

              {app.screenshots.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrevShot}
                    className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-[2px] bg-paper border border-ink text-ink hover:bg-spot hover:text-onspot transition-colors cursor-pointer"
                    aria-label="Sebelumnya"
                  >
                    <CaretLeft size={18} weight="bold" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextShot}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-[2px] bg-paper border border-ink text-ink hover:bg-spot hover:text-onspot transition-colors cursor-pointer"
                    aria-label="Berikutnya"
                  >
                    <CaretRight size={18} weight="bold" />
                  </button>
                </>
              )}
            </div>

            <div className="px-4 py-3 border-t border-line flex items-center justify-between text-xs">
              <span className="text-ink font-medium">{currentShot.caption}</span>
              <span className="font-mono italic text-soft">
                {currentShot.device === "mobile" ? "Android APK" : "Desktop"}
              </span>
            </div>

            {app.screenshots.length > 1 && (
              <div className="p-3 border-t border-line bg-paper2/50 grid grid-cols-3 sm:grid-cols-5 gap-2.5">
                {app.screenshots.map((shot, idx) => (
                  <button
                    key={shot.caption}
                    type="button"
                    onClick={() => setActiveShot(idx)}
                    className={`h-16 bg-paper rounded-[2px] overflow-hidden border transition-all cursor-pointer ${
                      idx === activeShot
                        ? "border-spot ring-1 ring-spot opacity-100"
                        : "border-ink/25 opacity-60 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={shot.src}
                      alt={shot.caption}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        ) : null}

        {app.terminalPreviews && app.terminalPreviews.length > 0 && (
          <div className="bg-[#121211] text-[#ecebe6] border border-ink rounded-[2px] overflow-hidden shadow-[5px_5px_0_var(--spot)]">
            <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 bg-[#1a1a18] border-b border-white/10">
              <span className="inline-flex items-center gap-2 text-xs font-mono font-medium text-white">
                <TerminalWindow size={16} weight="bold" className="text-spot" />
                {app.id} — Rust Terminal UI ({app.version})
              </span>
              {app.terminalPreviews.length > 1 && (
                <div className="flex items-center gap-1.5">
                  {app.terminalPreviews.map((tp, idx) => (
                    <button
                      key={tp.tab}
                      type="button"
                      onClick={() => setActiveTermTab(idx)}
                      className={`px-2.5 py-1 rounded-[2px] text-[11px] font-mono transition-colors cursor-pointer ${
                        idx === activeTermTab
                          ? "bg-spot text-onspot font-semibold"
                          : "bg-white/10 text-white/75 hover:bg-white/20"
                      }`}
                    >
                      {tp.tab}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {app.terminalPreviews[activeTermTab] && (
              <pre className="p-4 md:p-5 font-mono text-[11px] sm:text-xs leading-relaxed text-[#ecebe6]/90 overflow-x-auto">
                {app.terminalPreviews[activeTermTab].lines.join("\n")}
              </pre>
            )}

            {app.cliCommand && (
              <div className="px-4 py-3 bg-[#0c0c0b] border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-mono text-xs">
                <code className="overflow-x-auto whitespace-nowrap text-white">
                  $ {app.cliCommand}
                </code>
                <button
                  type="button"
                  onClick={handleCopyCli}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-[2px] bg-white text-[#121211] font-sans font-semibold hover:bg-spot hover:text-onspot transition-colors shrink-0 cursor-pointer"
                >
                  {copied ? <Check size={14} weight="bold" /> : <Copy size={14} />}
                  {copied ? "Disalin" : "Salin"}
                </button>
              </div>
            )}
          </div>
        )}
      </section>

      {/* Story + Highlights */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6 border-t border-line">
        <div className="lg:col-span-4 space-y-2.5">
          <h2 className="font-display text-2xl font-bold tracking-tight text-ink">
            Tentang {app.name}
          </h2>
          <p className="text-sm text-soft leading-relaxed">{app.story}</p>
        </div>

        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
          {app.highlights.map((item) => (
            <div
              key={item.title}
              className="space-y-1.5 border-l-2 border-spot pl-4"
            >
              <h3 className="font-display text-sm font-bold text-ink">
                {item.title}
              </h3>
              <p className="text-sm text-soft leading-relaxed">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Direct Files List */}
      <section className="space-y-4 pt-6 border-t border-line">
        <h2 className="font-display text-2xl font-bold tracking-tight text-ink">
          File Download ({app.version})
        </h2>

        {app.assets.length > 0 ? (
          <div className="divide-y divide-line border border-ink rounded-[2px] bg-paper overflow-hidden">
            {app.assets.map((asset) => (
              <div
                key={asset.name}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 py-3.5 hover:bg-paper2/60 transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="text-ink shrink-0">
                    <PlatformIcon platform={asset.platform} />
                  </span>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-ink">
                      {asset.label}
                    </div>
                    <div className="font-mono text-xs text-soft truncate">
                      {asset.name} · {formatBytes(asset.sizeBytes)} ·{" "}
                      {asset.downloads} unduhan
                    </div>
                  </div>
                </div>
                <a
                  href={asset.url}
                  download
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-[2px] bg-spot text-onspot text-xs font-semibold border border-ink hover:bg-ink hover:text-paper transition-colors shrink-0 whitespace-nowrap"
                >
                  <DownloadSimple size={14} weight="bold" />
                  Download {asset.format}
                </a>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex items-center gap-3 text-sm text-soft">
            <Desktop size={17} className="text-spot shrink-0" />
            <span>Tersedia melalui perintah Cargo di atas untuk Linux.</span>
          </div>
        )}
      </section>

      {/* Changelog & Install Guide */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-line">
        <div className="space-y-2.5">
          <h3 className="font-display text-base font-bold text-ink">
            Catatan Rilis {app.version}
          </h3>
          <ul className="space-y-2 text-sm text-soft">
            {app.changelog.map((line) => (
              <li key={line} className="flex items-start gap-2.5">
                <span className="text-spot font-bold">■</span>
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-2.5">
          <h3 className="font-display text-base font-bold text-ink">
            Cara Install
          </h3>
          <p className="text-sm text-soft leading-relaxed">{app.installHint}</p>
        </div>
      </section>

      {/* Fullscreen Lightbox */}
      {lightboxOpen && currentShot && (
        <div
          className="fixed inset-0 z-[70] bg-black/90 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setLightboxOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            className="absolute top-5 right-5 p-2 rounded-[2px] bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
            aria-label="Tutup preview"
          >
            <X size={20} weight="bold" />
          </button>

          {app.screenshots.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handlePrevShot();
                }}
                className="absolute left-4 top-1/2 -translate-y-1/2 p-2.5 rounded-[2px] bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
                aria-label="Sebelumnya"
              >
                <CaretLeft size={22} weight="bold" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleNextShot();
                }}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-2.5 rounded-[2px] bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
                aria-label="Berikutnya"
              >
                <CaretRight size={22} weight="bold" />
              </button>
            </>
          )}

          <div
            className="max-w-5xl max-h-[88dvh] flex flex-col items-center gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={currentShot.src}
              alt={currentShot.caption}
              className="max-h-[80dvh] w-auto object-contain rounded-[2px]"
            />
            <span className="text-sm text-white/90">
              {currentShot.caption} ({activeShot + 1}/{app.screenshots.length})
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
