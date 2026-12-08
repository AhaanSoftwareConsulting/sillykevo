import type { CSSProperties } from "react";
import { Link, useLocation } from "react-router-dom";

/* ───────────── Typography & Sparkle Glyphs (Brand System) ───────────── */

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

/* ───────────── Route-Specific Unique Visual Theme ───────────── */

interface PageThemeConfig {
  eyebrow: string;
  glowColor: string;
  badgeAccent: string;
  bgTexture: string;
}

const PAGE_THEMES: Record<string, PageThemeConfig> = {
  "/portfolio": {
    eyebrow: "Moments In Action",
    glowColor: "rgba(112,224,248,0.22)",
    badgeAccent: "text-cyan",
    bgTexture:
      "radial-gradient(circle at 85% 20%, rgba(112,224,248,0.25), transparent 45%), radial-gradient(circle at 15% 85%, rgba(160,72,216,0.3), transparent 50%)",
  },
  "/services": {
    eyebrow: "What We Offer",
    glowColor: "rgba(248,208,0,0.22)",
    badgeAccent: "text-gold",
    bgTexture:
      "radial-gradient(circle at 80% 25%, rgba(248,208,0,0.2), transparent 45%), radial-gradient(circle at 20% 75%, rgba(160,72,216,0.35), transparent 50%)",
  },
  "/testimonials": {
    eyebrow: "Client Love & Reviews",
    glowColor: "rgba(175,90,242,0.28)",
    badgeAccent: "text-[#d896ff]",
    bgTexture:
      "radial-gradient(circle at 75% 30%, rgba(175,90,242,0.3), transparent 50%), radial-gradient(circle at 20% 80%, rgba(112,224,248,0.18), transparent 45%)",
  },
  "/about": {
    eyebrow: "Behind The Wand",
    glowColor: "rgba(245,158,11,0.22)",
    badgeAccent: "text-[#fed700]",
    bgTexture:
      "radial-gradient(circle at 85% 35%, rgba(245,158,11,0.25), transparent 45%), radial-gradient(circle at 15% 65%, rgba(160,72,216,0.28), transparent 50%)",
  },
  "/contact": {
    eyebrow: "Get In Touch",
    glowColor: "rgba(112,224,248,0.25)",
    badgeAccent: "text-cyan",
    bgTexture:
      "radial-gradient(circle at 70% 20%, rgba(112,224,248,0.25), transparent 45%), radial-gradient(circle at 25% 80%, rgba(248,208,0,0.2), transparent 45%)",
  },
};

/* ───────────── Component ───────────── */

interface Props {
  title: string;
  subtitle?: string;
  eyebrow?: string;
}

export default function PageBanner({ title, subtitle, eyebrow }: Props) {
  const { pathname } = useLocation();
  const theme = PAGE_THEMES[pathname] ?? {
    eyebrow: "Magical Experience",
    glowColor: "rgba(160,72,216,0.25)",
    badgeAccent: "text-cyan",
    bgTexture:
      "radial-gradient(circle at 80% 30%, rgba(160,72,216,0.3), transparent 50%), radial-gradient(circle at 20% 70%, rgba(112,224,248,0.18), transparent 45%)",
  };

  const words = title.trim().split(" ");
  const firstWord = words[0] ?? "";
  const remainingWords = words.slice(1).join(" ");

  return (
    <header className="relative isolate overflow-hidden bg-[#100b24] text-white">
      {/* 1. Dynamic Per-Page Atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40 transition-opacity duration-500"
        style={{ background: theme.bgTexture }}
      />

      {/* 2. Top Theater Velvet Curtains for consistency across site */}
      <svg
        viewBox="0 0 1440 140"
        preserveAspectRatio="none"
        className="pointer-events-none absolute left-0 top-0 h-28 w-full opacity-60"
        aria-hidden="true"
      >
        <path
          d="M0,0 L1440,0 L1440,30 C1200,90 980,20 720,70 C460,120 240,40 0,65 Z"
          fill="#321042"
        />
        <path
          d="M0,0 C320,65 520,10 720,45 C920,80 1140,20 1440,40 L1440,0 Z"
          fill="#4a1558"
          opacity="0.5"
        />
      </svg>

      {/* 3. Floating Brand Sparkles */}
      <Spark className="hero-twinkle pointer-events-none absolute left-8 top-32 h-5 w-5 text-gold drop-shadow-[0_0_8px_rgba(248,208,0,0.8)]" />
      <Spark className="hero-twinkle pointer-events-none absolute right-16 top-28 h-4 w-4 text-cyan drop-shadow-[0_0_8px_rgba(112,224,248,0.8)]" />
      <Spark className="hero-twinkle pointer-events-none absolute right-1/4 top-16 h-3 w-3 text-gold/80" />

      {/* 4. Content Area (Top padding accommodates fixed transparent header: 80px mobile / 96px desktop) */}
      <div className="relative z-10 mx-auto max-w-6xl px-5 pb-16 pt-32 sm:pb-20 sm:pt-36 lg:pt-40">
        
        {/* Eyebrow & Breadcrumb Trail */}
        <div className="mb-4 flex flex-wrap items-center gap-3">
          <p className={`inline-flex items-center gap-2 font-display text-xs font-semibold uppercase tracking-[0.25em] sm:text-sm ${theme.badgeAccent}`}>
            <Spark className="hero-twinkle h-3.5 w-3.5" />
            <span>{eyebrow || theme.eyebrow}</span>
          </p>
          <span className="text-white/20">/</span>
          <nav aria-label="Breadcrumb" className="font-display text-xs uppercase tracking-wider text-white/50">
            <Link to="/" className="transition hover:text-gold">Home</Link>
            <span className="mx-2 text-white/30">›</span>
            <span className="text-white/90">{title}</span>
          </nav>
        </div>

        {/* Headline: Outline 1st word + Gold/White remaining words + Cyan Sparkle */}
        <h1
          aria-label={title}
          className="font-normal uppercase leading-[0.92] tracking-wide"
          style={DISPLAY}
        >
          <span aria-hidden="true" className="inline-flex flex-wrap items-baseline gap-x-3 text-5xl sm:text-7xl lg:text-8xl">
            {firstWord && (
              <span
                className="text-transparent"
                style={{ WebkitTextStroke: "2.2px rgba(255,255,255,0.92)" }}
              >
                <Word text={firstWord} outline />
              </span>
            )}
            {remainingWords && (
              <span className="text-[#fed700]">
                <Word text={remainingWords} />
              </span>
            )}
            <Spark className="hero-twinkle relative -top-[.42em] ml-1.5 inline-block h-[.32em] w-[.32em] align-baseline text-cyan sm:ml-2.5" />
          </span>
        </h1>

        {/* Subtitle */}
        {subtitle && (
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#c3bdd8] sm:text-lg">
            {subtitle}
          </p>
        )}
      </div>

      {/* 5. Bottom Draped Arch: Seamlessly bridges directly into sections (No cream line) */}
      <div className="relative -mb-px w-full overflow-hidden leading-none">
        <svg
          viewBox="0 0 1440 60"
          fill="none"
          preserveAspectRatio="none"
          className="block h-8 w-full sm:h-12"
          aria-hidden="true"
        >
          <path
            d="M0,35 C380,0 1060,0 1440,35 L1440,60 L0,60 Z"
            fill="#0c0819"
            opacity="0.4"
          />
          <path
            d="M0,48 C340,15 1100,15 1440,48 L1440,60 L0,60 Z"
            fill="#100b24"
          />
        </svg>
      </div>
    </header>
  );
}