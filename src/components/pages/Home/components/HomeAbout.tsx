import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import aboutBg from "@/assets/about-bg.png";

/* ───────────── Typography & Sparkle Glyphs ───────────── */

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

/* ───────────── Painted Edge Masks ───────────── */

function AboutPaintedMasks() {
  return (
    <svg width="0" height="0" className="pointer-events-none absolute" aria-hidden="true">
      <defs>
        <clipPath id="paintedBtnMask" clipPathUnits="objectBoundingBox">
          <path
            d="
              M 0.05,0.12
              C 0.16,0.02 0.35,0.10 0.52,0.04
              C 0.68,0.02 0.84,0.12 0.94,0.06
              C 0.99,0.18 0.97,0.40 0.99,0.58
              C 0.96,0.76 0.99,0.88 0.94,0.94
              C 0.82,0.98 0.65,0.92 0.50,0.96
              C 0.32,0.92 0.18,0.99 0.06,0.92
              C 0.01,0.82 0.04,0.64 0.01,0.50
              C 0.04,0.34 0.01,0.22 0.05,0.12 Z
            "
          />
        </clipPath>

        <clipPath id="paintedCardMask" clipPathUnits="objectBoundingBox">
          <path
            d="
              M 0.03,0.04
              C 0.18,0.01 0.36,0.03 0.52,0.01
              C 0.70,0.00 0.85,0.02 0.97,0.04
              C 0.99,0.18 0.97,0.36 0.99,0.52
              C 0.97,0.70 0.99,0.86 0.96,0.96
              C 0.80,0.99 0.64,0.97 0.48,0.99
              C 0.30,1.00 0.15,0.98 0.03,0.95
              C 0.01,0.80 0.03,0.64 0.01,0.48
              C 0.03,0.30 0.01,0.16 0.03,0.04 Z
            "
          />
        </clipPath>
      </defs>
    </svg>
  );
}

/* ───────────── Static Visual Badges ───────────── */

const STAGE_BADGES = [
  { suit: "♠", title: "25+ Years", sub: "Live Magic & Comedy", color: "text-[#fed700]" },
  { suit: "♥", title: "All Ages", sub: "Kids, Families & Galas", color: "text-cyan" },
  { suit: "♦", title: "5 Guilds", sub: "IBM · SAM · SYM · WCA", color: "text-[#d896ff]" },
  { suit: "♣", title: "Kansas City", sub: "Award-Winning Showman", color: "text-[#fed700]" },
];

/* ───────────── Home About Section (Clean, Static & Visual) ───────────── */

export default function HomeAbout() {
  const headlineSize = "text-3xl leading-none tracking-wide sm:text-4xl lg:text-5xl";

  return (
    <section className="relative w-full overflow-hidden bg-[#0c0819] text-white">
      <AboutPaintedMasks />

      {/* Full-width Background Image */}
      <div
        className="pointer-events-none absolute inset-0 w-full bg-cover bg-[center_20%] bg-no-repeat opacity-40 sm:bg-right sm:opacity-70"
        style={{ backgroundImage: `url(${aboutBg})` }}
        aria-hidden="true"
      />

      {/* Dark Theatrical Vignette */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0c0819]/90 via-[#0c0819]/80 to-[#0c0819]/95 lg:bg-gradient-to-r lg:from-[#0c0819] lg:via-[#0c0819]/85 lg:to-transparent"
        aria-hidden="true"
      />

      {/* Content Container */}
      <div className="relative z-10 mx-auto max-w-6xl px-5 py-16 sm:px-6 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          
          {/* Left Column (7 Cols): Short Bio + Painted Button */}
          <div className="text-left lg:col-span-7">
            <p className="mb-3 inline-flex items-center gap-2 font-display text-xs font-semibold uppercase tracking-[0.25em] text-cyan sm:text-sm">
              <Spark className="hero-twinkle h-3.5 w-3.5 text-cyan" /> BIOGRAPHY
            </p>

            <h2 aria-label="Who We Are" className="font-normal uppercase" style={DISPLAY}>
              <span aria-hidden="true" className={`inline-flex flex-wrap items-baseline gap-x-3 sm:gap-x-4 ${headlineSize}`}>
                <span className="text-transparent" style={{ WebkitTextStroke: "2px rgba(255,255,255,0.95)" }}>
                  <Word text="WHO" outline />
                </span>
                <span className="text-[#fed700]">
                  <Word text="WE" />
                </span>
                <span className="text-white">
                  <Word text="ARE" />
                  <Spark className="hero-twinkle relative -top-[.42em] ml-2 inline-block h-[.32em] w-[.32em] align-baseline text-cyan" />
                </span>
              </span>
            </h2>

            <p className="mt-4 font-display text-lg font-semibold tracking-wide text-white sm:text-xl">
              Bringing Magic, Laughter &amp; Unforgettable Memories to Every Celebration.
            </p>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#c3bdd8] sm:text-[15px]">
              Silly Kevo, aka Kevin Emerson, discovered magic at age 10 during a 5th-grade school assembly. Over 25 years later, that spark lives on through interactive magic shows, custom balloon artistry, and family comedy across Kansas City.
            </p>

            {/* Painted Button */}
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <div
                className="relative inline-block transition-transform duration-300 hover:scale-105 active:scale-95"
                style={{ filter: "drop-shadow(0 4px 14px rgba(248, 208, 0, 0.35))" }}
              >
                <Link
                  to="/about"
                  className="relative inline-flex items-center gap-2 bg-gradient-to-r from-[#fed700] via-amber to-[#fed700] px-8 py-3.5 font-display text-sm font-extrabold uppercase tracking-wider text-[#100b24] sm:text-base"
                  style={{
                    clipPath: "url(#paintedBtnMask)",
                    WebkitClipPath: "url(#paintedBtnMask)",
                  }}
                >
                  <span>Read More</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </div>

              <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-white/65">
                <Spark className="h-3 w-3 text-cyan" /> Let&apos;s Make Your Event Magical
              </span>
            </div>
          </div>

          {/* Right Column (5 Cols): Static Painted Magician Card */}
          <div
            className="lg:col-span-5"
            style={{ filter: "drop-shadow(0 18px 32px rgba(0,0,0,0.75))" }}
          >
            <div
              className="relative overflow-hidden bg-[#160f2e]/85 p-6 backdrop-blur-md sm:p-7"
              style={{
                clipPath: "url(#paintedCardMask)",
                WebkitClipPath: "url(#paintedCardMask)",
              }}
            >
              {/* Subtle Playing-Card Suit Watermark */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-2 -top-4 select-none font-serif text-7xl text-white/[0.04]"
              >
                ♠
              </span>

              <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
                <span className="font-display text-xs font-bold uppercase tracking-[0.22em] text-cyan">
                  SILLY KEVO · STAGE HIGHLIGHTS
                </span>
                <Spark className="h-3.5 w-3.5 text-[#fed700]" />
              </div>

              {/* Clean 2x2 Visual Stat Grid */}
              <div className="mt-4 grid grid-cols-2 gap-3">
                {STAGE_BADGES.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-white/10 bg-[#100b24]/70 p-3.5"
                  >
                    <span className={`block font-serif text-lg leading-none ${item.color}`}>
                      {item.suit}
                    </span>
                    <div className="mt-2 font-display text-base font-bold tracking-wide text-white">
                      {item.title}
                    </div>
                    <div className="mt-0.5 text-[11px] text-[#c3bdd8]">
                      {item.sub}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}