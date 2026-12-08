import { useCallback, useMemo, useState } from "react";
import { CATEGORIES, GALLERY, type Category } from "@/data/site";
import Icon from "@/components/common/Icon";
import Lightbox from "./Lightbox";

interface Props { limit?: number; showFilters?: boolean }

/** Masonry grid + category filter + fullscreen lightbox (keys: ← → Esc). */
export default function GalleryShowcase({ limit, showFilters = true }: Props) {
  const [cat, setCat] = useState<"All" | Category>("All");
  const [open, setOpen] = useState<number | null>(null);

  const items = useMemo(() => {
    const list = cat === "All" ? GALLERY : GALLERY.filter((g) => g.category === cat);
    return limit ? list.slice(0, limit) : list;
  }, [cat, limit]);
  const close = useCallback(() => setOpen(null), []);

  return (
    <div>
      {showFilters && (
        <div className="mb-8 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Gallery filter">
          {CATEGORIES.map((c) => (
            <button key={c} role="tab" aria-selected={cat === c} onClick={() => setCat(c)}
              className={`rounded-full border-[1.5px] px-5 py-2 font-display font-semibold transition ${
                cat === c ? "border-gold-deep bg-gradient-to-br from-gold to-amber text-ink" : "border-gold-deep/30 bg-cyan/15 text-ink hover:bg-gold/20"}`}>
              {c}
            </button>
          ))}
        </div>
      )}

      <div className="columns-2 gap-4 md:columns-3 lg:columns-4">
        {items.map((g, i) => (
          <button key={g.id} onClick={() => setOpen(i)} aria-label={`Open ${g.title}`}
            className="group relative mb-4 block w-full break-inside-avoid overflow-hidden rounded-2xl border-[1.5px] border-gold-deep/30 text-left focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-cyan">
            <img src={g.src} alt={g.title} loading="lazy" className="h-auto w-full transition duration-500 group-hover:scale-105" />
            <span className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-night/90 to-transparent p-3">
              <span>
                <span className="block font-display font-semibold text-white">{g.title}</span>
                <span className="text-xs font-bold uppercase tracking-wider text-gold">{g.category}</span>
              </span>
              <span className="grid h-8 w-8 place-items-center rounded-full bg-gold text-ink opacity-0 transition group-hover:opacity-100">
                <Icon name="arrow" className="h-4 w-4 -rotate-45" />
              </span>
            </span>
          </button>
        ))}
      </div>

      {open !== null && items[open] && <Lightbox items={items} index={open} onClose={close} onChange={setOpen} />}
    </div>
  );
}
