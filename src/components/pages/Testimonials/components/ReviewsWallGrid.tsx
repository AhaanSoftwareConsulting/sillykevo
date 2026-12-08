import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import Icon from "@/components/common/Icon";
import { TESTIMONIALS } from "@/data/site";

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
  strokeWidth: 2,
  vectorEffect: "non-scaling-stroke",
} as const;

function GlyphI({ outline }: { outline: boolean }) {
  return (
    <svg viewBox="0 0 24 70" className={GLYPH} style={{ margin: "0 .03em" }} aria-hidden="true">
      <rect x="6" y="28" width="12" height="42" {...(outline ? OUTLINE : { fill: "currentColor" })} />
      <path d={SPARK} transform="translate(12 11) scale(10)" fill="#f8d000" />
    </svg>
  );
}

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
        if (c === "I") return <GlyphI key={i} outline={outline} />;
        if (c === "O") return <GlyphO key={i} />;
        if (c === "T") return <GlyphT key={i} outline={outline} />;
        return <span key={i}>{c}</span>;
      })}
    </>
  );
}

function ButtonPaintedMaskDef() {
  return (
    <svg width="0" height="0" className="absolute pointer-events-none" aria-hidden="true">
      <defs>
        <clipPath id="reviewWallBtnMask" clipPathUnits="objectBoundingBox">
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

export default function ReviewsWallGrid() {
  const headlineSize = "text-3xl leading-none tracking-wide sm:text-4xl lg:text-5xl";

  return (
    <section className="relative overflow-hidden bg-[#0c0819] py-16 text-white lg:py-20">
      <ButtonPaintedMaskDef />

      {/* Atmospheric Background Ambience */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          background:
            "radial-gradient(ellipse at 50% 60%, rgba(160,72,216,.28), transparent 60%)",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-5">
        <div className="mb-14 text-left">
          <p className="mb-2.5 inline-flex items-center gap-2 font-display text-xs font-semibold uppercase tracking-[0.25em] text-cyan sm:text-sm">
            <Spark className="hero-twinkle h-3 w-3 text-cyan" /> WORDS FROM GUESTS
          </p>

          <h2 aria-label="More Client Stories" className="font-normal uppercase" style={DISPLAY}>
            <span aria-hidden="true" className={`inline-flex flex-wrap items-baseline gap-x-3 sm:gap-x-4 ${headlineSize}`}>
              <span className="text-transparent" style={{ WebkitTextStroke: "1.8px rgba(255,255,255,.9)" }}>
                <Word text="MORE" outline />
              </span>
              <span className="text-[#fed700]">
                <Word text="KIND" />
              </span>
              <span className="text-white">
                <Word text="WORDS" />
                <Spark className="hero-twinkle relative -top-[.42em] ml-2 inline-block h-[.34em] w-[.34em] align-baseline text-cyan sm:ml-3" />
              </span>
            </span>
          </h2>

          <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#c3bdd8] sm:text-base">
            Read comprehensive notes from family reunions, school auditoriums, and holiday banquets.
          </p>
        </div>

        {/* 3-Column Reviews Card Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((t, idx) => (
            <article
              key={idx}
              className="group relative flex flex-col justify-between overflow-hidden rounded-[26px] border border-white/10 bg-[#160f2e]/80 p-7 shadow-[0_14px_30px_rgba(0,0,0,0.5)] transition duration-300 hover:-translate-y-1 hover:border-gold/50 hover:bg-[#1a1236]"
            >
              <div>
                {/* 5 Gold Stars */}
                <div className="flex items-center gap-1 text-[#fed700]">
                  {[0, 1, 2, 3, 4].map((star) => (
                    <Icon
                      key={star}
                      name="star"
                      solid
                      className="h-4 w-4 drop-shadow-[0_0_6px_rgba(254,215,0,0.5)]"
                    />
                  ))}
                </div>

                {/* Review Text */}
                <blockquote className="mt-4 text-sm leading-relaxed text-[#c3bdd8] sm:text-[15px]">
                  “{t.text}”
                </blockquote>
              </div>

              {/* Reviewer Details */}
              <div className="mt-6 flex items-center gap-3 border-t border-white/10 pt-4">
                <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-cyan/15 text-cyan">
                  <Spark className="h-3.5 w-3.5" />
                </div>
                <div>
                  <div className="font-display text-base font-bold text-white">
                    {t.name}
                  </div>
                  <div className="text-xs uppercase tracking-wider text-cyan/90">
                    {t.event}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

       
      </div>
    </section>
  );
}