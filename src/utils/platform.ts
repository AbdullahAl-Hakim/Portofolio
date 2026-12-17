import type { AppEntry, PlatformKind, ReleaseAsset } from "../data/releases";

export type VisitorOS = "android" | "linux" | "windows" | "macos" | "other";

export function detectVisitorOS(): VisitorOS {
  if (typeof navigator === "undefined") return "other";
  const ua = navigator.userAgent.toLowerCase();
  if (ua.includes("android")) return "android";
  if (ua.includes("windows")) return "windows";
  if (ua.includes("mac os") || ua.includes("macintosh")) return "macos";
  if (ua.includes("linux")) return "linux";
  return "other";
}

export function osLabel(os: VisitorOS): string {
  switch (os) {
    case "android":
      return "Android";
    case "linux":
      return "Linux";
    case "windows":
      return "Windows";
    case "macos":
      return "macOS";
    default:
      return "Web";
  }
}

export function inferAssetMeta(filename: string): {
  platform: PlatformKind;
  format: string;
  label: string;
} {
  const low = filename.toLowerCase();
  if (low.endsWith(".apk")) {
    return {
      platform: "android",
      format: "APK",
      label: low.includes("arm64") ? "Android APK (arm64)" : "Android APK",
    };
  }
  if (low.endsWith(".appimage")) {
    return { platform: "linux", format: "AppImage", label: "Linux AppImage" };
  }
  if (low.endsWith(".deb")) {
    return { platform: "linux", format: "DEB", label: "Linux Debian / Ubuntu" };
  }
  if (low.endsWith(".exe")) {
    return { platform: "windows", format: "EXE", label: "Windows Installer" };
  }
  if (low.endsWith(".msi")) {
    return { platform: "windows", format: "MSI", label: "Windows MSI" };
  }
  return { platform: "linux", format: "BIN", label: filename };
}

export function pickPrimaryAsset(
  app: AppEntry,
  visitorOS: VisitorOS
): ReleaseAsset | null {
  if (app.assets.length === 0) return null;
  if (visitorOS === "android") {
    return (
      app.assets.find((a) => a.platform === "android") ?? app.assets[0]
    );
  }
  if (visitorOS === "windows") {
    return (
      app.assets.find((a) => a.platform === "windows") ??
      app.assets.find((a) => a.platform === "android") ??
      app.assets[0]
    );
  }
  if (visitorOS === "linux") {
    return (
      app.assets.find((a) => a.platform === "linux") ??
      app.assets.find((a) => a.platform === "android") ??
      app.assets[0]
    );
  }
  return app.assets.find((a) => a.platform === "android") ?? app.assets[0];
}

export function formatBytes(bytes: number): string {
  if (bytes <= 0) return "-";
  const mb = bytes / (1024 * 1024);
  if (mb >= 1) return `${mb.toFixed(1)} MB`;
  const kb = bytes / 1024;
  return `${kb.toFixed(0)} KB`;
}

export function formatDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}
