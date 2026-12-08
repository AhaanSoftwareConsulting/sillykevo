import { useState, type CSSProperties } from "react";
import Icon from "@/components/common/Icon";
import { TESTIMONIALS } from "@/data/site";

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

/* ───────────── Caret Icons ───────────── */

function CaretLeft({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M15 18l-6-6 6-6" />
    </svg>
  );
}

function CaretRight({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M9 18l6-6-6-6" />
    </svg>
  );
}

/* ───────────── Pure Home Testimonial Component ───────────── */

export default function HomeTestimonials() {
  const [i, setI] = useState(0);
  const t = TESTIMONIALS[i];

  const go = (direction: number) =>
    setI((i + direction + TESTIMONIALS.length) % TESTIMONIALS.length);

  const headlineSize = "text-3xl leading-none tracking-wide sm:text-4xl lg:text-5xl";

  return (
    <section className="relative overflow-hidden bg-[#100b24] py-20 text-white">
      {/* Background Ambience */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          background:
            "radial-gradient(ellipse at 85% 20%, rgba(160,72,216,.25), transparent 50%), radial-gradient(ellipse at 15% 85%, rgba(112,224,248,.18), transparent 50%)",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-5">
        {/* Header Block + Integrated 5.0 Rating Badge */}
        <div className="mb-12 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          {/* Left-Aligned Headline */}
          <div className="max-w-2xl text-left">
            <p className="mb-3 inline-flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-[.25em] text-cyan">
              <Spark className="hero-twinkle h-3.5 w-3.5 text-cyan" /> MOMENTS IN ACTION
            </p>

            <h2 aria-label="Moments That Sparkle" className="font-normal uppercase" style={DISPLAY}>
              <span aria-hidden="true" className={`inline-flex flex-wrap items-baseline gap-x-3 sm:gap-x-4 ${headlineSize}`}>
                <span className="text-transparent" style={{ WebkitTextStroke: "2px rgba(255,255,255,.9)" }}>
                  <Word text="MOMENTS" outline />
                </span>
                <span className="text-[#fed700]">
                  <Word text="THAT" />
                </span>
                <span className="text-white">
                  <Word text="SPARKLE" />
                  <Spark className="hero-twinkle relative -top-[.42em] ml-2 inline-block h-[.34em] w-[.34em] align-baseline text-cyan sm:ml-3" />
                </span>
              </span>
            </h2>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
              Hear directly from hosts, families, and organizers about their unforgettable experiences.
            </p>
          </div>

          {/* 5.0 Rating Badge */}
          <div className="inline-flex w-fit items-center gap-6 rounded-[22px] border border-white/15 bg-[#1b1436]/90 px-6 py-4 shadow-[0_12px_28px_rgba(0,0,0,0.45)] backdrop-blur-md">
            <div>
              <div className="font-display text-4xl font-extrabold leading-none text-white sm:text-5xl">
                5.0
              </div>
              <div className="mt-2 flex items-center gap-1 text-[#fed700]">
                {[0, 1, 2, 3, 4].map((star) => (
                  <Icon
                    key={star}
                    name="star"
                    solid
                    className="h-4 w-4 drop-shadow-[0_0_6px_rgba(254,215,0,0.6)]"
                  />
                ))}
              </div>
            </div>

            <div className="h-12 w-px bg-white/20" aria-hidden="true" />

            <div>
              <div className="font-display text-base font-bold tracking-tight text-white sm:text-lg">
                Wonderful Experiences
              </div>
              <div className="text-xs text-cyan/90 sm:text-sm">
                Making every celebration magical!
              </div>
            </div>
          </div>
        </div>

        {/* Testimonial Card */}
        <figure
          key={t.name}
          className="group relative overflow-hidden rounded-[28px] border-2 border-gold/30 bg-[#1a1236]/90 p-8 pt-10 text-left shadow-[0_20px_45px_rgba(0,0,0,0.55)] transition-all duration-300 hover:border-gold/60 sm:p-12"
        >
          {/* Subtle Ambient Radial Highlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-purple/20 blur-3xl"
          />

          {/* Top Star Rating & Badge */}
          <div className="flex items-center gap-1.5 text-gold" aria-label="5 out of 5 stars">
            {[0, 1, 2, 3, 4].map((star) => (
              <Icon
                key={star}
                name="star"
                solid
                className="h-5 w-5 drop-shadow-[0_0_6px_rgba(248,208,0,0.5)]"
              />
            ))}
            <span className="ml-2 font-display text-xs font-semibold uppercase tracking-widest text-cyan">
              Verified Review
            </span>
          </div>

          {/* Testimonial Quote */}
          <blockquote
            className="mt-6 text-lg font-normal leading-relaxed text-white/90 sm:text-xl md:text-2xl"
            aria-live="polite"
          >
            “{t.text}”
          </blockquote>

          {/* Author Details */}
          <figcaption className="mt-8 flex items-center gap-3 border-t border-white/10 pt-6">
            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-cyan/15 text-cyan">
              <Spark className="h-4 w-4" />
            </div>
            <div>
              <div className="font-display text-lg font-bold tracking-wide text-white">
                {t.name}
              </div>
              <div className="text-xs font-semibold uppercase tracking-wider text-cyan/90">
                {t.event}
              </div>
            </div>
          </figcaption>
        </figure>

        {/* Carousel Progress & Caret Action Buttons */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          {/* Pagination Indicators */}
          <div className="flex items-center gap-2">
            {TESTIMONIALS.map((x, n) => (
              <button
                key={x.name}
                type="button"
                onClick={() => setI(n)}
                aria-label={`Review from ${x.name}`}
                aria-pressed={n === i}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  n === i
                    ? "w-9 bg-gradient-to-r from-gold to-amber shadow-[0_0_10px_rgba(248,208,0,0.6)]"
                    : "w-2.5 bg-white/20 hover:bg-white/40"
                }`}
              />
            ))}
          </div>

          {/* Styled Caret Buttons */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous review"
              className="group grid h-12 w-12 place-items-center rounded-2xl border border-gold/30 bg-[#1b1436] text-[#fed700] shadow-[0_4px_14px_rgba(0,0,0,0.4)] transition-all duration-300 hover:scale-105 hover:border-gold hover:bg-gradient-to-br hover:from-[#fed700] hover:to-[#f59e0b] hover:text-[#100b24] hover:shadow-[0_0_18px_rgba(254,215,0,0.5)] active:scale-95"
            >
              <CaretLeft className="h-5 w-5 transition-transform duration-200 group-hover:-translate-x-0.5" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next review"
              className="group grid h-12 w-12 place-items-center rounded-2xl border border-gold/30 bg-[#1b1436] text-[#fed700] shadow-[0_4px_14px_rgba(0,0,0,0.4)] transition-all duration-300 hover:scale-105 hover:border-gold hover:bg-gradient-to-br hover:from-[#fed700] hover:to-[#f59e0b] hover:text-[#100b24] hover:shadow-[0_0_18px_rgba(254,215,0,0.5)] active:scale-95"
            >
              <CaretRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}