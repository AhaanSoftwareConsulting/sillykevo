import type { CSSProperties } from "react";
import Icon from "@/components/common/Icon";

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

const STAT_CARDS = [
  {
    score: "5.0",
    label: "Average Rating",
    detail: "Over 250+ Verified Events",
    accent: "text-[#fed700]",
  },
  {
    score: "25+",
    label: "Years Entertaining",
    detail: "Professional Magic & Clowning",
    accent: "text-cyan",
  },
  {
    score: "100%",
    label: "Smiles Guaranteed",
    detail: "Tailored to Every Age Group",
    accent: "text-[#d896ff]",
  },
  {
    score: "3",
    label: "Magic Guilds",
    detail: "IBM, SAM & SYM Leader",
    accent: "text-[#fed700]",
  },
];

export default function ReviewsStatsOverview() {
  const headlineSize = "text-3xl leading-none tracking-wide sm:text-4xl lg:text-5xl";

  return (
    <section className="relative overflow-hidden bg-[#100b24] py-16 text-white lg:py-20">
      {/* Background Ambience */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          background:
            "radial-gradient(ellipse at 80% 20%, rgba(160,72,216,.25), transparent 50%), radial-gradient(ellipse at 15% 85%, rgba(112,224,248,.18), transparent 50%)",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-5">
        <div className="mb-12 text-left">
          <p className="mb-2.5 inline-flex items-center gap-2 font-display text-xs font-semibold uppercase tracking-[0.25em] text-cyan sm:text-sm">
            <Spark className="hero-twinkle h-3 w-3 text-cyan" /> REAL REPUTATION
          </p>

          <h2 aria-label="Loved By Every Crowd" className="font-normal uppercase" style={DISPLAY}>
            <span aria-hidden="true" className={`inline-flex flex-wrap items-baseline gap-x-3 sm:gap-x-4 ${headlineSize}`}>
              <span className="text-transparent" style={{ WebkitTextStroke: "1.8px rgba(255,255,255,.9)" }}>
                <Word text="LOVED" outline />
              </span>
              <span className="text-[#fed700]">
                <Word text="BY" />
              </span>
              <span className="text-white">
                <Word text="EVERY CROWD" />
                <Spark className="hero-twinkle relative -top-[.42em] ml-2 inline-block h-[.34em] w-[.34em] align-baseline text-cyan sm:ml-3" />
              </span>
            </span>
          </h2>

          <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#c3bdd8] sm:text-base">
            From backyard birthday celebrations to Kansas City corporate galas, our audience reactions speak for themselves.
          </p>
        </div>

        {/* 4 Performance Metric Cards */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 sm:gap-6">
          {STAT_CARDS.map((stat, idx) => (
            <div
              key={idx}
              className="group relative overflow-hidden rounded-[24px] border border-white/10 bg-[#160f2e]/70 p-6 backdrop-blur-sm transition-all duration-300 hover:border-gold/40 hover:bg-[#1a1236]/90"
            >
              <div className="flex items-center justify-between">
                <span className={`font-display text-4xl font-extrabold sm:text-5xl ${stat.accent}`}>
                  {stat.score}
                </span>
                <Spark className="h-4 w-4 text-white/20 transition-transform duration-300 group-hover:scale-125 group-hover:text-gold" />
              </div>

              <div className="mt-4">
                <h3 className="font-display text-base font-bold uppercase tracking-wide text-white">
                  {stat.label}
                </h3>
                <p className="mt-1 text-xs text-[#c3bdd8]/80">
                  {stat.detail}
                </p>
              </div>

              {/* Bottom Subtle Indicator Bar */}
              <div className="mt-4 h-1 w-8 rounded-full bg-white/10 transition-all duration-300 group-hover:w-16 group-hover:bg-[#fed700]" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}