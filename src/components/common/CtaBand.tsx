import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import LinkButton from "./LinkButton";

/* ───────────── Typography & Magic Glyphs ───────────── */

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

/* ───────────── Painted Button Shape Clip-Path ───────────── */

function PaintedMaskSvgDef() {
  return (
    <svg width="0" height="0" className="absolute pointer-events-none" aria-hidden="true">
      <defs>
        <clipPath id="ctaPaintedMask" clipPathUnits="objectBoundingBox">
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
      </defs>
    </svg>
  );
}

export default function CtaBand() {
  const headlineSize = "text-4xl leading-none tracking-wide sm:text-6xl lg:text-7xl";

  return (
    <section className="relative overflow-hidden bg-[#100b24] py-16 lg:py-24">
      <PaintedMaskSvgDef />

      {/* Atmospheric Stage Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          background:
            "radial-gradient(ellipse at 50% 50%, rgba(160,72,216,.35), transparent 65%), radial-gradient(circle at 15% 20%, rgba(112,224,248,.2), transparent 45%)",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-5">
        <div className="group relative overflow-hidden rounded-[32px] border-2 border-gold/35 bg-[#170e30]/95 p-8 text-center shadow-[0_24px_60px_rgba(0,0,0,0.65)] backdrop-blur-md transition-all duration-300 hover:border-gold/60 sm:p-14 lg:p-16">
          
          {/* Subtle Ambient Radial Highlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-purple/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-cyan/15 blur-3xl"
          />

          {/* Floating Atmospheric Sparkles */}
          <Spark className="hero-twinkle pointer-events-none absolute left-8 top-8 h-6 w-6 text-gold drop-shadow-[0_0_8px_rgba(248,208,0,0.7)]" />
          <Spark className="hero-twinkle pointer-events-none absolute right-10 top-12 h-4 w-4 text-cyan drop-shadow-[0_0_8px_rgba(112,224,248,0.7)]" />
          <Spark className="hero-twinkle pointer-events-none absolute bottom-8 left-12 h-4 w-4 text-cyan" />
          <Spark className="hero-twinkle pointer-events-none absolute bottom-10 right-8 h-5 w-5 text-gold drop-shadow-[0_0_8px_rgba(248,208,0,0.7)]" />

          {/* Eyebrow */}
          <p className="mb-4 inline-flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-[0.25em] text-cyan">
            <Spark className="hero-twinkle h-3.5 w-3.5 text-cyan" /> LET&apos;S CELEBRATE
          </p>

          {/* Headline matching Bebas Neue layout */}
          <h2 aria-label="Ready To Create Magical Moments?" className="font-normal uppercase" style={DISPLAY}>
            <span aria-hidden="true" className={`inline-flex flex-wrap items-baseline justify-center gap-x-3.5 sm:gap-x-5 ${headlineSize}`}>
              <span className="text-transparent" style={{ WebkitTextStroke: "2px rgba(255,255,255,0.9)" }}>
                <Word text="READY" outline />
              </span>
              <span className="text-transparent" style={{ WebkitTextStroke: "2px rgba(255,255,255,0.9)" }}>
                <Word text="TO" outline />
              </span>
              <span className="text-[#fed700]">
                <Word text="CREATE" />
              </span>
              <span className="text-white">
                <Word text="MAGIC" />
                <Spark className="hero-twinkle relative -top-[.42em] ml-2 inline-block h-[.34em] w-[.34em] align-baseline text-cyan sm:ml-3" />
              </span>
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#c3bdd8] sm:text-lg">
            Tell me about your celebration, audience size, and venue. I&apos;ll be in touch within 24 hours to create an unforgettable show.
          </p>

          {/* Action Row */}
          <div className="mt-9 flex flex-wrap items-center justify-center gap-5">
            {/* Painted Organic Button */}
            <div
              className="relative inline-block transition-transform duration-300 hover:scale-105 active:scale-95"
              style={{ filter: "drop-shadow(0 6px 18px rgba(248, 208, 0, 0.4))" }}
            >
              <Link
                to="/contact"
                className="relative inline-flex items-center justify-center gap-2 bg-gradient-to-r from-gold via-amber to-gold px-9 py-4 font-display text-lg font-black uppercase tracking-wider text-[#100b24]"
                style={{
                  clipPath: "url(#ctaPaintedMask)",
                  WebkitClipPath: "url(#ctaPaintedMask)",
                }}
              >
                <span>Book your event</span>
                <span className="text-xl leading-none">→</span>
              </Link>
            </div>

            {/* Outlined Complementary Button */}
            <Link
              to="/portfolio"
              className="inline-flex items-center rounded-full border-[1.5px] border-cyan/60 px-8 py-3.5 font-display text-base font-semibold uppercase tracking-wider text-white transition hover:bg-cyan/15 hover:border-cyan"
            >
              Watch the show
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}