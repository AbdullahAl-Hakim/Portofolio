import { useEffect, useRef } from "react";
import QRCode from "qrcode";

interface QrCodeBoxProps {
  url: string;
  label: string;
}

export function QrCodeBox({ url, label }: QrCodeBoxProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvasRef.current) return;
    QRCode.toCanvas(canvasRef.current, url, {
      width: 110,
      margin: 1,
      color: {
        dark: "#121211",
        light: "#ffffff",
      },
    }).catch(() => {});
  }, [url]);

  return (
    <div className="bg-spot text-onspot border border-ink rounded-[2px] p-3.5 flex items-center gap-3.5 shadow-[4px_4px_0_var(--ink)]">
      <div className="bg-white p-1.5 rounded-[2px] border border-ink/20 shrink-0">
        <canvas
          ref={canvasRef}
          className="block"
          aria-label={`QR code for ${label}`}
        />
      </div>
      <div className="space-y-1">
        <div className="font-display text-xs font-bold tracking-tight">
          Scan dari HP
        </div>
        <div className="text-xs opacity-90 leading-snug">
          Langsung unduh {label} ke perangkat Android kamu.
        </div>
      </div>
    </div>
  );
}
