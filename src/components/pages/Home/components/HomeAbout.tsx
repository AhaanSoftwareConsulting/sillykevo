import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import aboutBg from "@/assets/about-bg.png"; // Replace with your background image path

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

/* ───────────── Home About Section ───────────── */

export default function HomeAbout() {
  const headlineSize = "text-3xl leading-none tracking-wide sm:text-4xl lg:text-5xl";

  return (
    <section className="relative min-h-[580px] w-full overflow-hidden bg-black text-white lg:min-h-[640px]">
      {/* SVG Mask Definition for the Painted-Edge Button */}
      <svg width="0" height="0" className="absolute pointer-events-none" aria-hidden="true">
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
        </defs>
      </svg>

      {/* Full-width Background Image at 70% Opacity */}
      <div
        className="pointer-events-none absolute inset-0 w-full bg-cover bg-right bg-no-repeat opacity-70"
        style={{ backgroundImage: `url(${aboutBg})` }}
        aria-hidden="true"
      />

      {/* Dark Vignette Overlay on the Left for High Text Contrast */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black via-black/85 to-transparent sm:via-black/75 lg:w-3/4"
        aria-hidden="true"
      />

      {/* Content Container constrained to max-w-6xl */}
      <div className="relative z-10 mx-auto flex min-h-[580px] max-w-6xl items-center px-5 py-16 sm:px-6 lg:min-h-[640px]">
        <div className="max-w-xl text-left">
          {/* Eyebrow */}
          <p className="mb-3 inline-flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-[0.25em] text-cyan">
            <Spark className="hero-twinkle h-3.5 w-3.5 text-cyan" /> BIOGRAPHY
          </p>

          {/* Heading using Brand Logo Colors (White Outline + Gold Accent) */}
          <h2 aria-label="Who We Are" className="font-normal uppercase" style={DISPLAY}>
            <span aria-hidden="true" className={`inline-flex flex-wrap items-baseline gap-x-3.5 sm:gap-x-5 ${headlineSize}`}>
              <span className="text-transparent" style={{ WebkitTextStroke: "2.5px rgba(255,255,255,0.95)" }}>
                <Word text="WHO" outline />
              </span>
              <span className="text-gold">
                <Word text="WE" />
              </span>
              <span className="text-gold">
                <Word text="ARE" />
              </span>
              <Spark className="hero-twinkle relative -top-[.42em] ml-1 inline-block h-[.32em] w-[.32em] align-baseline text-cyan" />
            </span>
          </h2>

          {/* Subheading */}
          <p className="mt-4 font-display text-lg font-semibold tracking-wide text-white sm:text-xl">
            Bringing Magic, Laughter &amp; Unforgettable Memories to Every Celebration.
          </p>

          {/* Body Paragraphs */}
          <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#c3bdd8] sm:text-[15px]">
            <p>
              Silly Kevo, aka Kevin Emerson, started out in the entertainment field at a very young age.
              In the 5th grade and only 10 years old, he witnessed a magician present a magic show at his
              school assembly. Intrigued and fascinated by the magic being presented, he heard the
              magician say something at the end of his show that would forever change his life.
            </p>
            <p>
              Since then, his passion for magic and entertainment has grown into a journey of creating
              wonderful experiences, bringing smiles and making every celebration truly special.
            </p>
          </div>

          {/* Action Row with Painted-Shape Button */}
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <div
              className="relative inline-block transition-transform duration-300 hover:scale-105 active:scale-95"
              style={{ filter: "drop-shadow(0 4px 12px rgba(248, 208, 0, 0.35))" }}
            >
              <Link
                to="/about"
                className="relative inline-flex items-center justify-center bg-gradient-to-r from-gold via-amber to-gold px-8 py-3.5 font-display text-base font-extrabold uppercase tracking-wider text-ink"
                style={{
                  clipPath: "url(#paintedBtnMask)",
                  WebkitClipPath: "url(#paintedBtnMask)",
                }}
              >
                Read More
              </Link>
            </div>

            <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-white/60">
              <Spark className="h-3 w-3 text-cyan" /> Let&apos;s Make Your Event Magical
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}