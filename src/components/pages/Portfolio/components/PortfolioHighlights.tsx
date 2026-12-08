import type { CSSProperties } from "react";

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

const HIGHLIGHTS = [
  {
    title: "STAGE ILLUSIONS",
    subtitle: "High-Energy Assemblies & Shows",
    desc: "From 30 to 45 minutes of fast-paced family magic, comedy mentalism, and audience engagement tailored to schools, libraries, and corporate venues.",
    accent: "text-[#fed700]",
  },
  {
    title: "BALLOON SCULPTING",
    subtitle: "Fresh From The Balloon Garden",
    desc: "Interactive balloon twisting creating zoo animals, fairytale characters, and wearable balloon headbands live in front of cheering crowds.",
    accent: "text-cyan",
  },
  {
    title: "FACE & CLOWN ART",
    subtitle: "Transformative Colorful Magic",
    desc: "Professional water-based theatrical paints, superhero designs, and Kevo the Klown interactive comedy bringing instant smiles.",
    accent: "text-[#d896ff]",
  },
];

export default function PortfolioHighlights() {
  const headlineSize = "text-3xl leading-none tracking-wide sm:text-4xl lg:text-5xl";

  return (
    <section className="relative overflow-hidden bg-[#0c0819] py-16 text-white lg:py-20">
      <div className="relative mx-auto max-w-6xl px-5">
        <div className="mb-12 text-left">
          <p className="mb-2.5 inline-flex items-center gap-2 font-display text-xs font-semibold uppercase tracking-[0.25em] text-cyan sm:text-sm">
            <Spark className="hero-twinkle h-3 w-3 text-cyan" /> WHAT TO EXPECT
          </p>

          <h2 aria-label="Event Highlights" className="font-normal uppercase" style={DISPLAY}>
            <span aria-hidden="true" className={`inline-flex flex-wrap items-baseline gap-x-3 ${headlineSize}`}>
              <span className="text-transparent" style={{ WebkitTextStroke: "1.8px rgba(255,255,255,.9)" }}>
                <Word text="EVENT" outline />
              </span>
              <span className="text-[#fed700]">
                <Word text="HIGHLIGHTS" />
              </span>
              <Spark className="hero-twinkle relative -top-[.42em] ml-2 inline-block h-[.34em] w-[.34em] align-baseline text-cyan sm:ml-3" />
            </span>
          </h2>
        </div>

        {/* 3 Pillars */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {HIGHLIGHTS.map((h, i) => (
            <div
              key={i}
              className="rounded-[24px] border border-white/10 bg-[#160f2e]/70 p-7 backdrop-blur-sm transition-all duration-300 hover:border-gold/40 hover:bg-[#1a1236]/90"
            >
              <span className={`font-display text-xs font-bold uppercase tracking-[0.2em] ${h.accent}`}>
                0{i + 1} · {h.subtitle}
              </span>
              <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-white">
                {h.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#c3bdd8]">
                {h.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}