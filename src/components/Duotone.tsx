import { cn } from "../utils/cn";

/** Foto hitam-putih yang "dicetak" dengan tinta pilihan pengunjung. */
export function Duotone({ src, alt = "", className }: { src: string; alt?: string; className?: string }) {
  return (
    <span className={cn("duo block", className)}>
      <img src={src} alt={alt} draggable={false} decoding="async" />
    </span>
  );
}
