import { useEffect, useState } from "react";
import { INITIAL_APPS, type AppEntry, type ReleaseAsset } from "../data/releases";
import { inferAssetMeta } from "../utils/platform";

interface GhAsset {
  name: string;
  size: number;
  download_count: number;
  browser_download_url: string;
}

interface GhRelease {
  tag_name: string;
  published_at: string;
  body?: string;
  assets: GhAsset[];
}

export function useReleases() {
  const [apps, setApps] = useState<AppEntry[]>(INITIAL_APPS);
  const [syncing, setSyncing] = useState(true);
  const [lastSynced, setLastSynced] = useState<Date | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function syncAll() {
      const updated = await Promise.all(
        INITIAL_APPS.map(async (entry): Promise<AppEntry> => {
          try {
            const res = await fetch(
              `https://api.github.com/repos/${entry.repo}/releases/latest`,
              {
                headers: { Accept: "application/vnd.github+json" },
              }
            );
            if (!res.ok) return entry;
            const data = (await res.json()) as GhRelease;

            const mappedAssets: ReleaseAsset[] = (data.assets || [])
              .filter((a) => !a.name.endsWith(".sig") && !a.name.endsWith(".json"))
              .map((a) => {
                const meta = inferAssetMeta(a.name);
                return {
                  name: a.name,
                  label: meta.label,
                  platform: meta.platform,
                  format: meta.format,
                  sizeBytes: a.size,
                  downloads: a.download_count,
                  url: a.browser_download_url,
                };
              });

            const parsedNotes = (data.body || "")
              .split("\n")
              .map((l) => l.replace(/^[-*#>\s]+/, "").trim())
              .filter((l) => l.length > 8 && !l.startsWith("http") && !l.startsWith("|"))
              .slice(0, 4);

            return {
              ...entry,
              version:
                data.tag_name && data.tag_name !== "latest"
                  ? data.tag_name
                  : entry.version,
              updatedAt: data.published_at || entry.updatedAt,
              assets: mappedAssets.length > 0 ? mappedAssets : entry.assets,
              changelog: parsedNotes.length > 0 ? parsedNotes : entry.changelog,
            };
          } catch {
            return entry;
          }
        })
      );

      if (!cancelled) {
        setApps(updated);
        setSyncing(false);
        setLastSynced(new Date());
      }
    }

    syncAll();
    return () => {
      cancelled = true;
    };
  }, []);

  return { apps, syncing, lastSynced };
}
