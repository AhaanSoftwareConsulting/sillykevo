import { useState } from "react";

const SPARK =
  "M0 -1 C .1 -.3 .3 -.1 1 0 C .3 .1 .1 .3 0 1 C -.1 .3 -.3 .1 -1 0 C -.3 -.1 -.1 -.3 0 -1 Z";

function Spark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="-1 -1 2 2" className={className} aria-hidden="true">
      <path d={SPARK} fill="currentColor" />
    </svg>
  );
}

function SoftPaintMaskDefs() {
  return (
    <svg width="0" height="0" className="absolute pointer-events-none" aria-hidden="true">
      <defs>
        <clipPath id="portfolioPaintMask" clipPathUnits="objectBoundingBox">
          <path
            d="
              M 0.03,0.03
              C 0.18,0.01 0.36,0.03 0.52,0.01
              C 0.68,0.00 0.84,0.02 0.97,0.02
              C 0.99,0.16 0.97,0.34 0.99,0.50
              C 0.97,0.68 0.99,0.84 0.97,0.97
              C 0.82,0.99 0.64,0.97 0.48,0.99
              C 0.32,1.00 0.16,0.98 0.03,0.97
              C 0.01,0.82 0.03,0.66 0.01,0.50
              C 0.03,0.32 0.00,0.18 0.03,0.03 Z
            "
          />
        </clipPath>
      </defs>
    </svg>
  );
}

export interface PortfolioItem {
  id: string;
  category: "magic" | "balloons" | "facepaint" | "characters";
  title: string;
  caption: string;
  image: string;
  heightClass: string;
}

const ITEMS: PortfolioItem[] = [
  {
    id: "p1",
    category: "magic",
    title: "Stage Wonder & Assembly Magic",
    caption: "Audience participation and live stage astonishment",
    image:
      "https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?auto=format&fit=crop&w=1000&q=80",
    heightClass: "h-80 sm:h-96",
  },
  {
    id: "p2",
    category: "balloons",
    title: "Sculpted Balloon Creations",
    caption: "Animals, cartoon headbands, and party sculptures",
    image:
      "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1000&q=80",
    heightClass: "h-64 sm:h-72",
  },
  {
    id: "p3",
    category: "facepaint",
    title: "Spiderman & Butterfly Face Art",
    caption: "Gentle hypo-allergenic water-based theatrical paints",
    image:
      "https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=1000&q=80",
    heightClass: "h-72 sm:h-80",
  },
  {
    id: "p4",
    category: "characters",
    title: "Kevo The Klown Interactive Magic",
    caption: "High-energy birthday party clown comedy",
    image:
      "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1000&q=80",
    heightClass: "h-80 sm:h-96",
  },
  {
    id: "p5",
    category: "magic",
    title: "Strolling Close-Up Miracles",
    caption: "Table-side sleight of hand right in guest palms",
    image:
      "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=1000&q=80",
    heightClass: "h-72 sm:h-80",
  },
  {
    id: "p6",
    category: "balloons",
    title: "The Giant Balloon Shark Story",
    caption: "Visual storytelling blending huge balloon props and magic",
    image:
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1000&q=80",
    heightClass: "h-64 sm:h-72",
  },
];

export default function PortfolioMasonryGrid({ activeTab }: { activeTab: string }) {
  const [selectedPhoto, setSelectedPhoto] = useState<PortfolioItem | null>(null);

  const filtered =
    activeTab === "all"
      ? ITEMS
      : ITEMS.filter((item) => item.category === activeTab);

  return (
    <section className="relative overflow-hidden bg-[#100b24] py-8 text-white">
      <SoftPaintMaskDefs />

      <div className="relative mx-auto max-w-6xl px-5">
        {/* Dynamic Image Columns (No Video Buttons) */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedPhoto(item)}
              className="group relative cursor-pointer"
              style={{ filter: "drop-shadow(0 12px 24px rgba(0,0,0,0.65))" }}
            >
              <div
                className={`relative w-full overflow-hidden bg-black ${item.heightClass}`}
                style={{
                  clipPath: "url(#portfolioPaintMask)",
                  WebkitClipPath: "url(#portfolioPaintMask)",
                }}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {/* Dark Vignette Overlay on Hover */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95" />

                {/* Bottom Captions */}
                <div className="pointer-events-none absolute bottom-4 left-4 right-4">
                  <div className="flex items-center gap-1.5 text-[#fed700]">
                    <Spark className="h-3 w-3" />
                    <span className="font-display text-[11px] font-bold uppercase tracking-wider">
                      {item.category}
                    </span>
                  </div>
                  <h3 className="mt-1 font-display text-lg font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="line-clamp-1 text-xs text-[#c3bdd8]">
                    {item.caption}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedPhoto(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-3xl overflow-hidden rounded-[26px] border border-gold/40 bg-[#160f2e] p-4 text-left shadow-[0_25px_60px_rgba(0,0,0,0.9)]"
          >
            <button
              type="button"
              onClick={() => setSelectedPhoto(null)}
              aria-label="Close photo view"
              className="absolute right-4 top-4 z-10 grid h-9 w-9 place-items-center rounded-full bg-black/60 text-white transition hover:bg-gold hover:text-[#100b24]"
            >
              ✕
            </button>
            <img
              src={selectedPhoto.image}
              alt={selectedPhoto.title}
              className="max-h-[70vh] w-full rounded-2xl object-cover"
            />
            <div className="mt-4 px-2">
              <span className="font-display text-xs font-bold uppercase tracking-wider text-[#fed700]">
                {selectedPhoto.category}
              </span>
              <h4 className="mt-1 font-display text-2xl font-bold text-white">
                {selectedPhoto.title}
              </h4>
              <p className="mt-1 text-sm text-[#c3bdd8]">
                {selectedPhoto.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}