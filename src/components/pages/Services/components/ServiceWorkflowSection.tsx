import type { CSSProperties } from "react";
import { STEPS } from "@/data/site";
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
  strokeWidth: 2.2,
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

export default function ServiceWorkflowSection() {
  const headlineSize = "text-3xl leading-none tracking-wide sm:text-4xl lg:text-5xl";

  return (
    <section className="relative overflow-hidden bg-[#0c081a] py-20 text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          background:
            "radial-gradient(ellipse at 50% 20%, rgba(160,72,216,.28), transparent 60%)",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-5">
        <div className="mb-14 text-left">
          <p className="mb-3 inline-flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-[0.25em] text-cyan">
            <Spark className="hero-twinkle h-3.5 w-3.5 text-cyan" /> HOW IT WORKS
          </p>

          <h2 aria-label="Simple Steps" className="font-normal uppercase" style={DISPLAY}>
            <span aria-hidden="true" className={`inline-flex flex-wrap items-baseline gap-x-3 sm:gap-x-4 ${headlineSize}`}>
              <span className="text-transparent" style={{ WebkitTextStroke: "2px rgba(255,255,255,.9)" }}>
                <Word text="THREE" outline />
              </span>
              <span className="text-[#fed700]">
                <Word text="EASY" />
              </span>
              <span className="text-white">
                <Word text="STEPS" />
                <Spark className="hero-twinkle relative -top-[.42em] ml-2 inline-block h-[.34em] w-[.34em] align-baseline text-cyan sm:ml-3" />
              </span>
            </span>
          </h2>
        </div>

        <ol className="grid gap-6 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <li
              key={s.title}
              className="group relative overflow-hidden rounded-[28px] border-2 border-gold/30 bg-[#160f2e]/90 p-8 text-left shadow-[0_16px_36px_rgba(0,0,0,0.5)] transition duration-300 hover:border-gold/60 hover:-translate-y-1"
            >
              <span className="absolute right-6 top-5 select-none font-display text-5xl font-black text-white/10 group-hover:text-gold/20">
                0{i + 1}
              </span>

              <span className="mb-6 grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-[#fed700] to-[#f59e0b] text-[#100b24] shadow-[0_4px_14px_rgba(254,215,0,0.35)]">
                <Icon name={s.icon} className="h-7 w-7" />
              </span>

              <span className="inline-flex items-center gap-1.5 font-display text-xs font-bold uppercase tracking-widest text-cyan">
                <Spark className="h-2.5 w-2.5 text-[#fed700]" /> Step 0{i + 1}
              </span>

              <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-white">
                {s.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#c3bdd8]">
                {s.text}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}