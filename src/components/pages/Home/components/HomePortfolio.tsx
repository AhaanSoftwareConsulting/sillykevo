import { useState, useCallback, useMemo, type CSSProperties } from "react";
import Lightbox from "@/components/pages/Portfolio/Lightbox";

const DISPLAY = {
  fontFamily:
    "'Bebas Neue', 'Oswald', 'Anton', Impact, 'Arial Narrow Bold', sans-serif",
} satisfies CSSProperties;

const SPARK =
  "M0 -1 C .1 -.3 .3 -.1 1 0 C .3 .1 .1 .3 0 1 C -.1 .3 -.3 .1 -1 0 C -.3 -.1 -.1 -.3 0 -1 Z";

function Spark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="-1 -1 2 2" className={className} aria-hidden="true">
      <path d={SPARK} fill="currentColor" />
    </svg>
  );
}

const GLYPH = "inline-block h-[.7em] w-auto overflow-visible align-baseline";
const OUTLINE = {
  fill: "none",
  stroke: "rgba(255,255,255,.9)",
  strokeWidth: 2.2,
  vectorEffect: "non-scaling-stroke",
} as const;

function GlyphO() {
  return (
    <svg viewBox="0 0 40 70" className={GLYPH} style={{ margin: "0 .03em" }} aria-hidden="true">
      <ellipse cx="20" cy="35" rx="16" ry="31" fill="#70e0f8" fillOpacity=".28" stroke="#f8d000" strokeWidth="7" />
      <path d="M11 25q2-9 9-12" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" fill="none" opacity=".9" />
      <path d={SPARK} transform="translate(21 40) scale(8)" fill="#fff" />
    </svg>
  );
}

function GlyphT({ outline = false }: { outline?: boolean }) {
  return (
    <svg viewBox="0 0 40 70" className={GLYPH} style={{ margin: "0 .04em" }} aria-hidden="true">
      <path d="M2 12 H38 V24 H26 V68 H14 V24 H2 Z" {...(outline ? OUTLINE : { fill: "currentColor" })} />
    </svg>
  );
}

function Word({ text, outline = false }: { text: string; outline?: boolean }) {
  return (
    <>
      {text.split("").map((c, i) => {
        if (c === "O") return <GlyphO key={i} />;
        if (c === "T") return <GlyphT key={i} outline={outline} />;
        return <span key={i}>{c}</span>;
      })}
    </>
  );
}

function PortfolioHeader() {
  const size = "text-3xl leading-none tracking-wide sm:text-4xl lg:text-5xl";
  return (
    <div className="mb-8 text-left">
      <p className="mb-2 inline-flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-[.25em] text-cyan">
        <Spark className="hero-twinkle h-3.5 w-3.5 text-cyan" /> MOMENTS IN ACTION
      </p>
      <h2 aria-label="Moments That Sparkle" className="font-normal uppercase" style={DISPLAY}>
        <span aria-hidden="true" className={`inline-flex flex-wrap items-baseline gap-x-3 sm:gap-x-4 ${size}`}>
          <span className="text-transparent" style={{ WebkitTextStroke: "2px rgba(255,255,255,.9)" }}>
            <Word text="MOMENTS" outline />
          </span>
          <span className="text-gold">
            <Word text="THAT" />
          </span>
          <span className="text-white">
            <Word text="SPARKLE" />
            <Spark className="hero-twinkle relative -top-[.42em] ml-2 inline-block h-[.34em] w-[.34em] align-baseline text-cyan sm:ml-3" />
          </span>
        </span>
      </h2>
    </div>
  );
}

/* ───────────── Balanced Safe-Corner Painted Mask (Prevents clipping bottom buttons) ───────────── */

function PaintedMaskSvgDef() {
  return (
    <svg width="0" height="0" className="pointer-events-none absolute" aria-hidden="true">
      <defs>
        <clipPath id="paintedEdgeMask" clipPathUnits="objectBoundingBox">
          <path
            d="
              M 0.025,0.025
              C 0.16,0.008 0.30,0.028 0.45,0.012
              C 0.60,0.004 0.75,0.024 0.88,0.010
              C 0.95,0.015 0.975,0.03 0.982,0.06
              C 0.995,0.18 0.978,0.32 0.992,0.48
              C 0.978,0.64 0.995,0.78 0.982,0.92
              C 0.975,0.965 0.95,0.982 0.89,0.988
              C 0.75,0.996 0.60,0.976 0.45,0.992
              C 0.30,0.976 0.16,0.994 0.04,0.982
              C 0.015,0.965 0.022,0.91 0.014,0.78
              C 0.028,0.62 0.008,0.46 0.022,0.30
              C 0.008,0.16 0.018,0.06 0.025,0.025 Z
            "
          />
        </clipPath>
      </defs>
    </svg>
  );
}

interface GalleryCard {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  image: string;
  spanClass: string;
  heightClass: string;
}

const GALLERY_ITEMS: GalleryCard[] = [
  {
    id: "magical-birthday-party",
    badge: "MAGIC SHOWS",
    title: "Magical Birthday Party",
    subtitle: "Discover the magic ✨",
    image:
      "https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?auto=format&fit=crop&w=1000&q=80",
    spanClass: "lg:col-span-6 lg:row-span-2",
    heightClass: "h-[340px] sm:h-[400px] lg:h-full min-h-[420px]",
  },
  {
    id: "balloon-decorations",
    badge: "BALLOON ART",
    title: "Beautiful Balloon Decorations",
    subtitle: "Discover the magic ✨",
    image:
      "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80",
    spanClass: "lg:col-span-3 lg:row-span-1",
    heightClass: "h-[205px] sm:h-[215px]",
  },
  {
    id: "colorful-celebrations",
    badge: "EVENTS",
    title: "Colorful Celebrations",
    subtitle: "Discover the magic ✨",
    image:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80",
    spanClass: "lg:col-span-3 lg:row-span-1",
    heightClass: "h-[205px] sm:h-[215px]",
  },
  {
    id: "special-moments",
    badge: "CELEBRATIONS",
    title: "Special Moments",
    subtitle: "Discover the magic ✨",
    image:
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=800&q=80",
    spanClass: "lg:col-span-3 lg:row-span-1",
    heightClass: "h-[205px] sm:h-[215px]",
  },
  {
    id: "kids-birthday-celebration",
    badge: "BIRTHDAY PARTIES",
    title: "Kids Birthday Celebration",
    subtitle: "Discover the magic ✨",
    image:
      "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=800&q=80",
    spanClass: "lg:col-span-3 lg:row-span-1",
    heightClass: "h-[205px] sm:h-[215px]",
  },
  {
    id: "wonderful-party-moments",
    badge: "EVENTS",
    title: "Wonderful Party Moments",
    subtitle: "Discover the magic ✨",
    image:
      "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=800&q=80",
    spanClass: "lg:col-span-3",
    heightClass: "h-[195px] sm:h-[205px]",
  },
  {
    id: "magical-decorations",
    badge: "DECORATIONS",
    title: "Magical Decorations",
    subtitle: "Discover the magic ✨",
    image:
      "https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=800&q=80",
    spanClass: "lg:col-span-3",
    heightClass: "h-[195px] sm:h-[205px]",
  },
  {
    id: "unforgettable-celebrations",
    badge: "CELEBRATIONS",
    title: "Unforgettable Celebrations",
    subtitle: "Discover the magic ✨",
    image:
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=800&q=80",
    spanClass: "lg:col-span-3",
    heightClass: "h-[195px] sm:h-[205px]",
  },
  {
    id: "beautiful-celebrations",
    badge: "CELEBRATIONS",
    title: "Beautiful Celebrations",
    subtitle: "Discover the magic ✨",
    image:
      "https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?auto=format&fit=crop&w=800&q=80",
    spanClass: "lg:col-span-3",
    heightClass: "h-[195px] sm:h-[205px]",
  },
];

export default function HomePortfolio() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const lightboxItems = useMemo(
    () =>
      GALLERY_ITEMS.map((item) => ({
        id: item.id,
        title: item.title,
        category: item.badge,
        src: item.image,
      })),
    []
  );

  const closeLightbox = useCallback(() => setOpenIndex(null), []);

  return (
    <section className="relative overflow-hidden bg-[#100b24] py-12 text-white lg:py-14">
      <PaintedMaskSvgDef />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          background:
            "radial-gradient(ellipse at 10% 20%, rgba(112,224,248,.15), transparent 45%), radial-gradient(ellipse at 90% 80%, rgba(160,72,216,.2), transparent 45%)",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-5">
        <PortfolioHeader />

        {/* Tighter gap-3.5 / sm:gap-4 */}
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-12 sm:gap-4">
          {GALLERY_ITEMS.map((item, idx) => (
            <div
              key={item.id}
              onClick={() => setOpenIndex(idx)}
              className={`group relative cursor-pointer transition-transform duration-300 hover:-translate-y-1 ${item.spanClass} ${item.heightClass}`}
              style={{
                filter: "drop-shadow(0 10px 18px rgba(0,0,0,0.45))",
              }}
            >
              <div
                className="relative h-full w-full overflow-hidden bg-black"
                style={{
                  clipPath: "url(#paintedEdgeMask)",
                  WebkitClipPath: "url(#paintedEdgeMask)",
                }}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />

                {/* Stronger bottom gradient so text & gold button always pop clearly */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

                {/* Top Badge */}
                <div className="pointer-events-none absolute left-4 top-4 z-10">
                  <span className="inline-flex items-center rounded-full border border-white/20 bg-black/50 px-3 py-0.5 text-[10px] font-semibold tracking-wider text-gold backdrop-blur-sm">
                    {item.badge}
                  </span>
                </div>

                {/* Bottom Info & Arrow (Safe inward padding p-5 so clipPath never clips it) */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex items-end justify-between p-5">
                  <div className="pr-3">
                    <h3 className="font-display text-base font-bold tracking-tight text-white sm:text-lg">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-white/80">
                      {item.subtitle}
                    </p>
                  </div>

                  <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#fed700] text-[#100b24] shadow-[0_4px_12px_rgba(254,215,0,0.45)] transition-transform duration-300 group-hover:scale-110">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-4 w-4"
                    >
                      <line x1="7" y1="17" x2="17" y2="7" />
                      <polyline points="7 7 17 7 17 17" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {openIndex !== null && lightboxItems[openIndex] && (
        <Lightbox
          items={lightboxItems}
          index={openIndex}
          onClose={closeLightbox}
          onChange={setOpenIndex}
        />
      )}
    </section>
  );
}