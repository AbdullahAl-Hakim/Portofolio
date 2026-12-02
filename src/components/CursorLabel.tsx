import { useEffect, useRef } from "react";

/** Label kecil yang mengikuti kursor dan memberi tahu apa yang bisa dilakukan (dari atribut data-cursor). */
export function CursorLabel() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let raf = 0;
    let x = 0;
    let y = 0;
    let text = "";

    const paint = () => {
      raf = 0;
      if (el.textContent !== text && text) el.textContent = text;
      const w = el.offsetWidth;
      const left = x + 16 + w > window.innerWidth - 8 ? x - 12 - w : x + 16;
      el.style.transform = `translate3d(${left}px, ${y + 18}px, 0)`;
      el.style.opacity = text ? "1" : "0";
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(paint);
    };
    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      const target = e.target instanceof Element ? e.target.closest("[data-cursor]") : null;
      text = target?.getAttribute("data-cursor") ?? "";
      schedule();
    };
    const hide = () => {
      text = "";
      schedule();
    };

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("scroll", hide, { passive: true });
    document.documentElement.addEventListener("pointerleave", hide);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("scroll", hide);
      document.documentElement.removeEventListener("pointerleave", hide);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[70] hidden whitespace-nowrap bg-ink px-2 py-1 font-mono text-[11px] uppercase tracking-wider text-paper opacity-0 transition-opacity duration-150 md:block"
    />
  );
}
