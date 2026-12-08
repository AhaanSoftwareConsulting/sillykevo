import { useCallback, useEffect } from "react";
import Icon from "@/components/common/Icon";
interface GalleryItem {
  id: string | number;
  title: string;
  category: string;
  src: string;
}

interface Props { items: GalleryItem[]; index: number; onClose: () => void; onChange: (i: number) => void }

export default function Lightbox({ items, index, onClose, onChange }: Props) {
  const item = items[index];
  const prev = useCallback(() => onChange((index - 1 + items.length) % items.length), [index, items.length, onChange]);
  const next = useCallback(() => onChange((index + 1) % items.length), [index, items.length, onChange]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = prevOverflow; };
  }, [onClose, prev, next]);

  const btn = "absolute grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white transition hover:bg-gold hover:text-ink focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-cyan";

  return (
    <div role="dialog" aria-modal="true" aria-label={item.title} onClick={onClose}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-night/95 p-4">
      <figure onClick={(e) => e.stopPropagation()} className="max-h-full text-center">
        <img src={item.src} alt={item.title} className="mx-auto max-h-[78vh] w-auto max-w-full rounded-2xl border-[1.5px] border-gold-deep/50" />
        <figcaption className="mt-4 font-display text-xl text-white">
          {item.title} <span className="ml-2 text-sm text-cyan">{index + 1} / {items.length}</span>
        </figcaption>
      </figure>
      <button onClick={(e) => { e.stopPropagation(); onClose(); }} aria-label="Close" className={`${btn} right-4 top-4`}><Icon name="close" /></button>
      <button onClick={(e) => { e.stopPropagation(); prev(); }} aria-label="Previous" className={`${btn} left-3 top-1/2 -translate-y-1/2`}><Icon name="arrow" className="h-6 w-6 rotate-180" /></button>
      <button onClick={(e) => { e.stopPropagation(); next(); }} aria-label="Next" className={`${btn} right-3 top-1/2 -translate-y-1/2`}><Icon name="arrow" /></button>
    </div>
  );
}
