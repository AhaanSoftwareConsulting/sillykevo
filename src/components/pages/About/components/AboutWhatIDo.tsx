import type { CSSProperties, ReactNode } from "react";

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

interface DisciplineItem {
  title: string;
  desc: string;
  icon: ReactNode;
  color: string;
}

const DISCIPLINES: DisciplineItem[] = [
  {
    title: "Magic Shows",
    desc: "Creating magical moments",
    color: "text-purple",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
        <path d="m19 5-3-3L4 14l3 3L19 5z" />
        <path d="m14 2 2 2" /><path d="m20 8 2 2" />
      </svg>
    ),
  },
  {
    title: "Balloon Artistry",
    desc: "Creative balloon designs",
    color: "text-[#fed700]",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
        <path d="M12 2a7 7 0 0 0-7 7c0 5 7 11 7 11s7-6 7-11a7 7 0 0 0-7-7z" />
        <circle cx="12" cy="9" r="2" />
      </svg>
    ),
  },
  {
    title: "Facepainting",
    desc: "Colorful artistic experiences",
    color: "text-cyan",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
        <circle cx="12" cy="12" r="9" />
        <path d="M8 14s1.5 2 4 2 4-2 4-2" />
      </svg>
    ),
  },
  {
    title: "Author",
    desc: "Sharing creative inspiration",
    color: "text-[#d896ff]",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
      </svg>
    ),
  },
];

export default function AboutWhatIDo() {
  const headlineSize = "text-3xl leading-none tracking-wide sm:text-4xl lg:text-5xl";

  return (
    <section className="relative overflow-hidden bg-[#0c0819] py-14 text-white">
      <div className="relative mx-auto max-w-6xl px-5 text-center">
        {/* Eyebrow */}
        <p className="mb-2 inline-flex items-center gap-2 font-display text-xs font-semibold uppercase tracking-[0.25em] text-cyan sm:text-sm">
          <Spark className="hero-twinkle h-3 w-3 text-cyan" /> WHAT I DO
        </p>

        {/* Headline with Decreased Size */}
        <h2 aria-label="Creativity Meets Entertainment" className="font-normal uppercase" style={DISPLAY}>
          <span aria-hidden="true" className={`inline-flex flex-wrap items-baseline justify-center gap-x-2.5 sm:gap-x-3.5 ${headlineSize}`}>
            <span className="text-white">CREATIVITY</span>
            <span className="text-transparent" style={{ WebkitTextStroke: "1.8px rgba(255,255,255,.9)" }}>
              <Word text="MEETS" outline />
            </span>
            <span className="text-[#fed700]">
              <Word text="ENTERTAINMENT" />
            </span>
            <Spark className="hero-twinkle relative -top-[.42em] ml-1.5 inline-block h-[.32em] w-[.32em] align-baseline text-cyan" />
          </span>
        </h2>

        {/* 4 Borderless Columns with Standalone Big Sparkle Dividers */}
        <div className="mt-12 grid grid-cols-2 gap-y-8 sm:grid-cols-4 sm:gap-y-0">
          {DISCIPLINES.map((d, idx) => (
            <div key={d.title} className="relative flex flex-col items-center p-2 text-center">
              {/* Standalone Bigger Floating Sparkle Divider (no boxes, no borders) */}
              {idx < DISCIPLINES.length - 1 && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-3 top-1/2 hidden -translate-y-1/2 sm:block"
                >
                  <Spark className="hero-twinkle h-5 w-5 text-gold drop-shadow-[0_0_8px_rgba(248,208,0,0.65)]" />
                </div>
              )}

              <div className={`mb-3 grid h-12 w-12 place-items-center rounded-2xl bg-white/5 shadow-inner ${d.color}`}>
                {d.icon}
              </div>
              <h3 className="font-display text-lg font-bold text-white sm:text-xl">{d.title}</h3>
              <p className="mt-1 text-xs text-[#c3bdd8]">{d.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}