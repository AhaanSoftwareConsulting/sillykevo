import { useState, useCallback, useMemo, type CSSProperties } from "react";
import Lightbox from "@/components/pages/Portfolio/Lightbox";

/* ───────────── Exact Bebas / Headline Glyphs ───────────── */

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

/* ───────────── Left-Aligned Header ───────────── */

function PortfolioHeader() {
  const size = "text-3xl leading-none tracking-wide sm:text-4xl lg:text-5xl";
  return (
    <div className="mb-12 text-left">
      <p className="mb-3 inline-flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-[.25em] text-cyan">
        <Spark className="hero-twinkle h-3.5 w-3.5 text-cyan" /> MOMENTS IN ACTION
      </p>
      <h2 aria-label="Moments That Sparkle" className="font-normal uppercase" style={DISPLAY}>
        <span aria-hidden="true" className={`inline-flex flex-wrap items-baseline gap-x-3 sm:gap-x-4 ${size}`}>
          {/* MOMENTS: white outline with special 'O' */}
          <span className="text-transparent" style={{ WebkitTextStroke: "2px rgba(255,255,255,.9)" }}>
            <Word text="MOMENTS" outline />
          </span>
          {/* THAT: solid gold */}
          <span className="text-gold">
            <Word text="THAT" />
          </span>
          {/* SPARKLE: solid white + cyan sparkle */}
          <span className="text-white">
            <Word text="SPARKLE" />
            <Spark className="hero-twinkle relative -top-[.42em] ml-2 inline-block h-[.34em] w-[.34em] align-baseline text-cyan sm:ml-3" />
          </span>
        </span>
      </h2>
    </div>
  );
}

/* ───────────── Clean Torn/Deckle Edge Clip Path ───────────── */

function PaintedMaskSvgDef() {
  return (
    <svg width="0" height="0" className="absolute pointer-events-none" aria-hidden="true">
      <defs>
        <clipPath id="paintedEdgeMask" clipPathUnits="objectBoundingBox">
          <path
            d="
              M 0.04,0.03
              C 0.15,0.01 0.28,0.04 0.42,0.02
              C 0.55,0.00 0.70,0.03 0.82,0.01
              C 0.92,0.02 0.96,0.04 0.97,0.08
              C 0.99,0.18 0.96,0.30 0.98,0.45
              C 0.96,0.58 0.99,0.72 0.97,0.85
              C 0.96,0.94 0.92,0.97 0.86,0.98
              C 0.72,0.99 0.58,0.96 0.45,0.99
              C 0.30,0.97 0.16,0.99 0.05,0.96
              C 0.01,0.92 0.03,0.85 0.02,0.72
              C 0.04,0.58 0.01,0.44 0.03,0.30
              C 0.01,0.18 0.03,0.08 0.04,0.03 Z
            "
          />
        </clipPath>
      </defs>
    </svg>
  );
}

/* ───────────── Gallery Data (Bento Layout) ───────────── */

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
  // 1 Large Hero Card (Left)
  {
    id: "magical-birthday-party",
    badge: "MAGIC SHOWS",
    title: "Magical Birthday Party",
    subtitle: "Discover the magic ✨",
    image:
      "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1200&q=80",
    spanClass: "lg:col-span-6 lg:row-span-2",
    heightClass: "h-[360px] sm:h-[440px] lg:h-full min-h-[440px] lg:min-h-[520px]",
  },
  // Top 2 Right Cards
  {
    id: "balloon-decorations",
    badge: "BALLOON ART",
    title: "Beautiful Balloon Decorations",
    subtitle: "Discover the magic ✨",
    image:
      "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80",
    spanClass: "lg:col-span-3 lg:row-span-1",
    heightClass: "h-[230px] sm:h-[245px]",
  },
  {
    id: "colorful-celebrations",
    badge: "EVENTS",
    title: "Colorful Celebrations",
    subtitle: "Discover the magic ✨",
    image:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80",
    spanClass: "lg:col-span-3 lg:row-span-1",
    heightClass: "h-[230px] sm:h-[245px]",
  },
  // Mid 2 Right Cards
  {
    id: "special-moments",
    badge: "CELEBRATIONS",
    title: "Special Moments",
    subtitle: "Discover the magic ✨",
    image:
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=800&q=80",
    spanClass: "lg:col-span-3 lg:row-span-1",
    heightClass: "h-[250px] sm:h-[265px]",
  },
  {
    id: "kids-birthday-celebration",
    badge: "BIRTHDAY PARTIES",
    title: "Kids Birthday Celebration",
    subtitle: "Discover the magic ✨",
    image:
      "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=800&q=80",
    spanClass: "lg:col-span-3 lg:row-span-1",
    heightClass: "h-[250px] sm:h-[265px]",
  },
  // Bottom 4 Cards
  {
    id: "wonderful-party-moments",
    badge: "EVENTS",
    title: "Wonderful Party Moments",
    subtitle: "Discover the magic ✨",
    image:
      "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=800&q=80",
    spanClass: "lg:col-span-3",
    heightClass: "h-[200px] sm:h-[215px]",
  },
  {
    id: "magical-decorations",
    badge: "DECORATIONS",
    title: "Magical Decorations",
    subtitle: "Discover the magic ✨",
    image:
      "https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=800&q=80",
    spanClass: "lg:col-span-3",
    heightClass: "h-[200px] sm:h-[215px]",
  },
  {
    id: "unforgettable-celebrations",
    badge: "CELEBRATIONS",
    title: "Unforgettable Celebrations",
    subtitle: "Discover the magic ✨",
    image:
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=800&q=80",
    spanClass: "lg:col-span-3",
    heightClass: "h-[200px] sm:h-[215px]",
  },
  {
    id: "beautiful-celebrations",
    badge: "CELEBRATIONS",
    title: "Beautiful Celebrations",
    subtitle: "Discover the magic ✨",
    image:
      "https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?auto=format&fit=crop&w=800&q=80",
    spanClass: "lg:col-span-3",
    heightClass: "h-[200px] sm:h-[215px]",
  },
];

/* ───────────── Main Showcase Component ───────────── */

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
    <section className="relative overflow-hidden bg-[#100b24] py-20 text-white">
      {/* SVG Clip Path */}
      <PaintedMaskSvgDef />

      {/* Subtle ambient lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          background:
            "radial-gradient(ellipse at 10% 20%, rgba(112,224,248,.15), transparent 45%), radial-gradient(ellipse at 90% 80%, rgba(160,72,216,.2), transparent 45%)",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Left Header */}
        <PortfolioHeader />

        {/* Bento Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12 sm:gap-5">
          {GALLERY_ITEMS.map((item, idx) => (
            <div
              key={item.id}
              onClick={() => setOpenIndex(idx)}
              className={`group relative cursor-pointer transition-transform duration-300 hover:-translate-y-1 ${item.spanClass} ${item.heightClass}`}
              style={{
                filter: "drop-shadow(0 10px 18px rgba(0,0,0,0.45))",
              }}
            >
              {/* Painted edge container */}
              <div
                className="relative h-full w-full overflow-hidden"
                style={{
                  clipPath: "url(#paintedEdgeMask)",
                  WebkitClipPath: "url(#paintedEdgeMask)",
                }}
              >
                {/* Background Photo */}
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />

                {/* Light bottom vignette */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-60" />

                {/* Top Badge */}
                <div className="pointer-events-none absolute left-4 top-4 z-10">
                  <span className="inline-flex items-center rounded-full border border-white/20 bg-black/40 px-3 py-0.5 text-[10px] font-semibold tracking-wider text-gold backdrop-blur-sm">
                    {item.badge}
                  </span>
                </div>

                {/* Bottom Info & Arrow */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex items-end justify-between p-4">
                  <div className="pr-2">
                    <h3 className="font-display text-base font-bold tracking-tight text-white sm:text-lg">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-[11px] text-white/70">
                      {item.subtitle}
                    </p>
                  </div>

                  <div className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gold text-[#1d1630] shadow transition-transform duration-300 group-hover:scale-110">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-3.5 w-3.5"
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

      {/* Fullscreen Lightbox */}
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