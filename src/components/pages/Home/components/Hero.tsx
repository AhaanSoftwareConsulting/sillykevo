import { useState, useRef, type CSSProperties, type ReactNode } from "react";
import { Link } from "react-router-dom";
import heroImg from "@/assets/magic.png";
import bgImg from "@/assets/circus-bg.png";

const BRAND = {
  tagline: "Magic experience.",
  intro:
    "Professional magician for weddings, corporate events and private parties. Close-up and stage magic your guests take part in.",
};

const delay = (seconds: number): CSSProperties =>
  ({ "--d": `${seconds}s` }) as CSSProperties;

const DISPLAY = {
  fontFamily:
    "'Bebas Neue', 'Oswald', 'Anton', Impact, 'Arial Narrow Bold', sans-serif",
} satisfies CSSProperties;

/* ───────────── Sparkle + Letter Glyphs ───────────── */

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
  stroke: "rgba(255,255,255,.75)",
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

function GlyphT() {
  return (
    <svg viewBox="0 0 40 70" className={GLYPH} style={{ margin: "0 .12em 0 .03em" }} aria-hidden="true">
      <rect x="14" y="10" width="12" height="60" fill="currentColor" />
      <g transform="rotate(-10 20 7)">
        <rect x="0" y="1" width="36" height="12" rx="6" fill="currentColor" />
        <rect x="0" y="1" width="9" height="12" rx="4" fill="#504098" stroke="#f8d000" strokeWidth="2" />
      </g>
      <path d={SPARK} transform="translate(38 3) scale(10)" fill="#f8d000" />
    </svg>
  );
}

function Word({ text, outline = false }: { text: string; outline?: boolean }) {
  return (
    <>
      {text.split("").map((c, i) => {
        if (c === "I") return <GlyphI key={i} outline={outline} />;
        if (c === "O") return <GlyphO key={i} />;
        if (c === "T") return <GlyphT key={i} />;
        return <span key={i}>{c}</span>;
      })}
    </>
  );
}

function Headline() {
  const size = "text-6xl leading-[.95] tracking-wide sm:text-7xl lg:text-[5.5rem]";
  return (
    <h1 id="hero-title" aria-label="Silly Kevo Events" className="font-normal uppercase" style={DISPLAY}>
      <span aria-hidden="true">
        <span className={`hero-rise block ${size}`} style={delay(0)}>
          <span className="mr-3 text-transparent" style={{ WebkitTextStroke: "2px rgba(255,255,255,.75)" }}>
            <Word text="SILLY" outline />
          </span>
          <span className="text-gold">
            <Word text="KEVO" />
          </span>
        </span>
        <span className={`hero-rise mt-2 block text-white ${size}`} style={delay(0.1)}>
          <Word text="EVENTS" />
          <Spark className="hero-twinkle relative -top-[.42em] ml-3 inline-block h-[.34em] w-[.34em] align-baseline text-cyan" />
        </span>
      </span>
    </h1>
  );
}

/* ───────────── Painted Button Clip-Path Definition ───────────── */

function HeroPaintedBtnMask() {
  return (
    <svg width="0" height="0" className="pointer-events-none absolute" aria-hidden="true">
      <defs>
        <clipPath id="heroPaintedBtnMask" clipPathUnits="objectBoundingBox">
          <path
            d="
              M 0.04,0.12
              C 0.16,0.02 0.35,0.09 0.52,0.04
              C 0.68,0.02 0.84,0.10 0.95,0.06
              C 0.99,0.18 0.97,0.40 0.99,0.58
              C 0.96,0.76 0.99,0.88 0.94,0.94
              C 0.82,0.98 0.65,0.92 0.50,0.96
              C 0.32,0.92 0.18,0.99 0.06,0.92
              C 0.01,0.82 0.04,0.64 0.01,0.50
              C 0.04,0.34 0.01,0.22 0.04,0.12 Z
            "
          />
        </clipPath>
      </defs>
    </svg>
  );
}

/* ───────────── Magic Wand Cursor & Subtle Sparkle Trail ───────────── */

interface TrailSpark {
  id: number;
  x: number;
  y: number;
  color: string;
  size: number;
}

const SPARK_COLORS = ["#fed700", "#70e0f8", "#ffffff"];

// Custom crisp magic-wand cursor SVG encoded as data URI (hotspot at the glowing tip: 4, 4)
const WAND_CURSOR = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='32' height='32' viewBox='0 0 32 32'%3E%3Cg transform='rotate(-45 16 16)'%3E%3Crect x='13.5' y='6' width='5' height='22' rx='2.5' fill='%23100b24' stroke='%23fed700' stroke-width='1.5'/%3E%3Crect x='13.5' y='6' width='5' height='6' rx='2' fill='%23ffffff'/%3E%3C/g%3E%3Cpath d='M5 1 C5.4 3.6 6.4 4.6 9 5 C6.4 5.4 5.4 6.4 5 9 C4.6 6.4 3.6 5.4 1 5 C3.6 4.6 4.6 3.6 5 1 Z' fill='%23fed700'/%3E%3Ccircle cx='10' cy='2' r='1.2' fill='%2370e0f8'/%3E%3C/svg%3E") 5 5, pointer`;

/* ───────────── Occasions ───────────── */

function OccIcon({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-6 w-6"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

const OCCASIONS: { label: string; to: string; icon: ReactNode }[] = [
  {
    label: "Corporate event",
    to: "/contact?occasion=corporate",
    icon: (
      <OccIcon>
        <rect x="3" y="7" width="18" height="13" rx="2" />
        <path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18" />
      </OccIcon>
    ),
  },
  {
    label: "Adult party or gala",
    to: "/contact?occasion=gala",
    icon: (
      <OccIcon>
        <path d="M8 3h8l-1 7a3 3 0 0 1-6 0z" />
        <path d="M12 13v7M8 21h8" />
      </OccIcon>
    ),
  },
  {
    label: "School or youth group",
    to: "/contact?occasion=school",
    icon: (
      <OccIcon>
        <path d="M2 9l10-5 10 5-10 5z" />
        <path d="M6 11.5V16c0 1.5 3 3 6 3s6-1.5 6-3v-4.5M22 9v6" />
      </OccIcon>
    ),
  },
  {
    label: "Kids' birthday",
    to: "/contact?occasion=birthday",
    icon: (
      <OccIcon>
        <circle cx="12" cy="9" r="6" />
        <path d="M12 15l-1 2h2zM12 17c0 2 2 2 2 5" />
      </OccIcon>
    ),
  },
];

function Occasions() {
  return (
    <div className="hero-rise pb-10 pt-5" style={delay(0.45)}>
      <div className="flex items-center gap-3 sm:gap-4">
        <span className="h-px flex-1 bg-gradient-to-r from-transparent to-cyan/60" />
        <Spark className="hero-twinkle h-4 w-4 text-cyan" />
        <h2 className="font-display text-sm font-semibold uppercase tracking-[.2em] text-white sm:text-lg">
          What's the occasion?
        </h2>
        <Spark className="hero-twinkle h-4 w-4 text-cyan" />
        <span className="h-px flex-1 bg-gradient-to-l from-transparent to-cyan/60" />
      </div>

      <ul className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
        {OCCASIONS.map((o) => (
          <li key={o.label}>
            <Link
              to={o.to}
              className="group flex h-full items-center gap-3 rounded-2xl border-[1.5px] border-cyan/30 bg-cyan/[.06] p-3 pr-4 backdrop-blur-sm transition duration-300 hover:-translate-y-0.5 hover:border-cyan hover:bg-cyan/15 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-cyan"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-cyan/40 bg-cyan/10 text-cyan transition duration-300 group-hover:bg-cyan group-hover:text-[#100b24]">
                {o.icon}
              </span>
              <span className="text-sm font-bold leading-tight text-white">{o.label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ───────────── Hero Component ───────────── */

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const lastSpawnRef = useRef(0);
  const sparkIdRef = useRef(0);
  const [sparks, setSparks] = useState<TrailSpark[]>([]);

  // Lightweight throttled sparkle trail (spawns at most 1 tiny sparkle every 75ms)
  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const now = performance.now();
    if (now - lastSpawnRef.current < 75) return;
    lastSpawnRef.current = now;

    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;

    const id = ++sparkIdRef.current;
    const newSpark: TrailSpark = {
      id,
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      color: SPARK_COLORS[id % SPARK_COLORS.length],
      size: id % 2 === 0 ? 11 : 8,
    };

    setSparks((prev) => [...prev.slice(-7), newSpark]);

    window.setTimeout(() => {
      setSparks((prev) => prev.filter((s) => s.id !== id));
    }, 650);
  };

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-[#100b24] text-white"
      style={{ cursor: WAND_CURSOR }}
    >
      <HeroPaintedBtnMask />

      {/* Background image @ 20% + readability overlay + soft purple glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
        style={{ backgroundImage: `url(${bgImg})` }}
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-black/20" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: "radial-gradient(circle at 72% 62%, rgba(160,72,216,.38), transparent 55%)",
        }}
      />

      {/* Lightweight Magic Wand Sparkle Trail Layer */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-30 overflow-hidden">
        {sparks.map((s) => (
          <span
            key={s.id}
            className="wand-spark-fade absolute -translate-x-1/2 -translate-y-1/2"
            style={{
              left: s.x,
              top: s.y,
              width: s.size,
              height: s.size,
              color: s.color,
            }}
          >
            <Spark className="h-full w-full drop-shadow-[0_0_6px_currentColor]" />
          </span>
        ))}
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&display=swap');
        @keyframes hero-rise { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: none; } }
        @keyframes hero-twinkle { 50% { opacity: .35; transform: scale(.8) rotate(20deg); } }
        @keyframes wand-spark-fade {
          0% { opacity: 0.95; transform: translate(-50%, -50%) scale(0.6) rotate(0deg); }
          50% { opacity: 0.75; transform: translate(-50%, -85%) scale(1.1) rotate(25deg); }
          100% { opacity: 0; transform: translate(-50%, -135%) scale(0.3) rotate(45deg); }
        }
        .hero-rise { animation: hero-rise .7s cubic-bezier(.2,.7,.2,1) both; animation-delay: var(--d, 0s); }
        .hero-twinkle { animation: hero-twinkle 2.8s ease-in-out infinite; }
        .wand-spark-fade { animation: wand-spark-fade 0.65s ease-out forwards; }
        @media (prefers-reduced-motion: reduce) {
          .hero-rise, .hero-twinkle { animation: none; }
          .wand-spark-fade { display: none; }
        }
      `}</style>

      {/* Top padding clears fixed transparent header */}
      <div className="relative z-10 mx-auto max-w-6xl px-5 pt-28 sm:pt-32 lg:pt-36">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
          
          {/* Left Column: Text & Updated Painted / Sparkle Buttons */}
          <div className="self-center lg:py-8">
            <p
              className="hero-rise mb-4 inline-flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-[.25em] text-cyan"
              style={delay(0)}
            >
              <Spark className="hero-twinkle h-3.5 w-3.5" /> {BRAND.tagline}
            </p>
            <Headline />
            <p
              className="hero-rise mt-5 max-w-lg text-base leading-relaxed text-white/80 sm:text-lg"
              style={delay(0.2)}
            >
              {BRAND.intro}
            </p>

            {/* New Painted Primary CTA + Sparkling Secondary Button */}
            <div className="hero-rise mt-8 flex flex-wrap items-center gap-4" style={delay(0.3)}>
              {/* Primary Painted Gold Button */}
              <div
                className="transition-transform duration-300 hover:scale-105 active:scale-95"
                style={{ filter: "drop-shadow(0 6px 18px rgba(254, 215, 0, 0.4))" }}
              >
                <Link
                  to="/contact"
                  className="group relative inline-flex items-center gap-2.5 bg-gradient-to-r from-[#fed700] via-amber to-[#fed700] px-8 py-4 font-display text-lg font-extrabold uppercase tracking-wider text-[#100b24]"
                  style={{
                    clipPath: "url(#heroPaintedBtnMask)",
                    WebkitClipPath: "url(#heroPaintedBtnMask)",
                    cursor: WAND_CURSOR,
                  }}
                >
                  <Spark className="h-3.5 w-3.5 text-[#100b24] transition-transform duration-300 group-hover:rotate-45" />
                  <span>Book Your Event</span>
                  <span className="text-xl leading-none transition-transform duration-200 group-hover:translate-x-1">
                    →
                  </span>
                </Link>
              </div>

              {/* Secondary Frosted Cyan-Sparkle Button */}
              {/* <Link
                to="/portfolio"
                className="group inline-flex items-center gap-2 rounded-full border border-cyan/50 bg-cyan/10 px-7 py-3.5 font-display text-base font-bold uppercase tracking-wider text-white backdrop-blur-sm transition-all duration-300 hover:border-cyan hover:bg-cyan/20 hover:shadow-[0_0_20px_rgba(112,224,248,0.3)]"
                style={{ cursor: WAND_CURSOR }}
              >
                <Spark className="h-3.5 w-3.5 text-cyan transition-transform duration-300 group-hover:scale-125 group-hover:text-gold" />
                <span>Watch The Show</span>
              </Link> */}
            </div>
          </div>

          {/* Right Column: Magician Image */}
          <div className="hero-rise flex justify-end lg:justify-end" style={delay(0.15)}>
            <img
              src={heroImg}
              alt="Magician with a top hat, rabbit and playing cards"
              width={800}
              height={1000}
              fetchPriority="high"
              className="block h-[22rem] w-auto max-w-full object-contain drop-shadow-[0_18px_30px_rgba(0,0,0,.55)] sm:h-[26rem] lg:h-[32rem]"
            />
          </div>
        </div>

        <Occasions />
      </div>
    </section>
  );
}