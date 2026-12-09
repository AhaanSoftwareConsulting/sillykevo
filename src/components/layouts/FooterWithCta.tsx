import { useState, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import Icon, { type IconName } from "../common/Icon";
import { NAV } from "@/data/site";

/* ───────────── Typography & Hero Exact Letter Glyphs ───────────── */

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

/** I → short stem with sparkle as the dot */
function GlyphI({ outline }: { outline: boolean }) {
  return (
    <svg viewBox="0 0 24 70" className={GLYPH} style={{ margin: "0 .03em" }} aria-hidden="true">
      <rect x="6" y="28" width="12" height="42" {...(outline ? OUTLINE : { fill: "currentColor" })} />
      <path d={SPARK} transform="translate(12 11) scale(10)" fill="#f8d000" />
    </svg>
  );
}

/** O → crystal ball with sparkle inside */
function GlyphO() {
  return (
    <svg viewBox="0 0 40 70" className={GLYPH} style={{ margin: "0 .03em" }} aria-hidden="true">
      <ellipse cx="20" cy="35" rx="16" ry="31" fill="#70e0f8" fillOpacity=".28" stroke="#f8d000" strokeWidth="7" />
      <path d="M11 25q2-9 9-12" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" fill="none" opacity=".9" />
      <path d={SPARK} transform="translate(21 40) scale(8)" fill="#fff" />
    </svg>
  );
}

/** T → wand crossbar with sparkle tip */
function GlyphT({ outline = false }: { outline?: boolean }) {
  return (
    <svg viewBox="0 0 40 70" className={GLYPH} style={{ margin: "0 .12em 0 .03em" }} aria-hidden="true">
      <rect x="14" y="10" width="12" height="60" {...(outline ? OUTLINE : { fill: "currentColor" })} />
      <g transform="rotate(-10 20 7)">
        <rect x="0" y="1" width="36" height="12" rx="6" {...(outline ? OUTLINE : { fill: "currentColor" })} />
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
        if (c === "T") return <GlyphT key={i} outline={outline} />;
        return <span key={i}>{c}</span>;
      })}
    </>
  );
}

/* ───────────── Scaled-Down SILLY KEVO EVENTS Brand Header ───────────── */

function BrandLogo({ scale = "normal" }: { scale?: "normal" | "compact" }) {
  const isCompact = scale === "compact";
  const line1Class = isCompact
    ? "text-lg tracking-wide leading-none"
    : "text-3xl sm:text-4xl leading-[0.95] tracking-wide";
  const line2Class = isCompact
    ? "text-base tracking-wide leading-none"
    : "text-2xl sm:text-3xl leading-[0.95] tracking-wide mt-1";

  return (
    <span aria-hidden="true" className="inline-block uppercase select-none" style={DISPLAY}>
      <span className={`block font-normal ${line1Class}`}>
        <span
          className="mr-2 text-transparent"
          style={{ WebkitTextStroke: isCompact ? "1px rgba(255,255,255,.85)" : "1.8px rgba(255,255,255,.9)" }}
        >
          <Word text="SILLY" outline />
        </span>
        <span className="text-[#fed700]">
          <Word text="KEVO" />
        </span>
      </span>
      <span className={`block font-normal text-white ${line2Class}`}>
        <Word text="EVENTS" />
        <Spark
          className={`hero-twinkle relative -top-[.42em] ml-1.5 inline-block align-baseline text-cyan ${
            isCompact ? "h-2 w-2" : "h-3 w-3"
          }`}
        />
      </span>
    </span>
  );
}

/* ───────────── Painted Button Clip-Path ───────────── */

function ButtonPaintedMaskDef() {
  return (
    <svg width="0" height="0" className="absolute pointer-events-none" aria-hidden="true">
      <defs>
        <clipPath id="footerCtaBtnMask" clipPathUnits="objectBoundingBox">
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

/* ───────────── Real Links & Contact Data ───────────── */

const FEATURED_SERVICES = [
  { label: "Magicians & Stage Shows", to: "/service/magicians" },
  { label: "Balloon Artistry & Décor", to: "/service/balloon-artists" },
  { label: "Facepainting", to: "/service/facepainters" },
  { label: "Strolling Close-Up Magic", to: "/service/strolling-close-up-magic" },
  { label: "Kevo the Klown", to: "/service/clowns-and-caricature-artists" },
];

const CONTACT_INFO: [IconName, string, string | null][] = [
  ["phone", "(913) 202-0806", "tel:+19132020806"],
  ["mail", "sillykevo@yahoo.com", "mailto:sillykevo@yahoo.com"],
  ["pin", "Overland Park, KS", null],
];

type FooterSectionKey = "explore" | "entertainment" | "contact";

export default function FooterWithCta() {
  const [openSections, setOpenSections] = useState<Record<FooterSectionKey, boolean>>({
    explore: false,
    entertainment: false,
    contact: false,
  });

  const toggleSection = (key: FooterSectionKey) => {
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const ctaHeadlineSize = "text-3xl leading-none tracking-wide sm:text-4xl lg:text-5xl";

  return (
    <footer className="relative w-full overflow-hidden bg-[#100b24] text-white">
      <ButtonPaintedMaskDef />

      {/* Sparkle Burst & Twinkle Keyframes for Mobile Dropdowns */}
      <style>{`
        @keyframes footer-sparkle-pop {
          0% { transform: scale(0.7) rotate(0deg); }
          50% { transform: scale(1.35) rotate(68deg); }
          100% { transform: scale(1.1) rotate(45deg); }
        }
        .footer-sparkle-active {
          animation: footer-sparkle-pop 0.45s cubic-bezier(0.32, 0.72, 0, 1) forwards;
        }
        @media (prefers-reduced-motion: reduce) {
          .footer-sparkle-active { animation: none; }
        }
      `}</style>

      {/* Theatrical Curtain Crest Transition */}
      <div className="relative w-full overflow-hidden leading-none">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          preserveAspectRatio="none"
          className="block h-14 w-full text-[#1b123d] sm:h-20 lg:h-24"
          aria-hidden="true"
        >
          <path
            d="M0,0 C380,80 1060,80 1440,0 L1440,120 L0,120 Z"
            fill="currentColor"
            opacity="0.3"
          />
          <path
            d="M0,25 C340,110 1100,110 1440,25 L1440,120 L0,120 Z"
            fill="#170f36"
          />
        </svg>
      </div>

      <div className="relative bg-[#170f36] px-5 pb-8 pt-2">
        <div className="mx-auto max-w-6xl">
          
          {/* ───────────── Compact Slim CTA Strip ───────────── */}
          <div className="relative mb-12 overflow-hidden rounded-[24px] border border-gold/30 bg-gradient-to-r from-[#26174d] via-[#1f1342] to-[#26174d] px-6 py-6 shadow-[0_12px_30px_rgba(0,0,0,0.5)] sm:mb-14 sm:px-10 sm:py-7">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-cyan/15 blur-2xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-16 -left-16 h-40 w-40 rounded-full bg-gold/15 blur-2xl"
            />

            <div className="relative z-10 flex flex-col items-center justify-between gap-5 text-center md:flex-row md:text-left">
              <div>
                <p className="mb-1.5 inline-flex items-center gap-1.5 font-display text-xs font-semibold uppercase tracking-[0.2em] text-cyan">
                  <Spark className="hero-twinkle h-3 w-3 text-cyan" /> Book Your Celebration
                </p>
                <h3 aria-label="Ready To Create Magic" className="font-normal uppercase" style={DISPLAY}>
                  <span aria-hidden="true" className={`inline-flex flex-wrap items-baseline justify-center gap-x-2.5 md:justify-start ${ctaHeadlineSize}`}>
                    <span className="text-transparent" style={{ WebkitTextStroke: "1.8px rgba(255,255,255,0.9)" }}>
                      <Word text="READY" outline />
                    </span>
                    <span className="text-transparent" style={{ WebkitTextStroke: "1.8px rgba(255,255,255,0.9)" }}>
                      <Word text="TO" outline />
                    </span>
                    <span className="text-[#fed700]">
                      <Word text="CREATE" />
                    </span>
                    <span className="text-white">
                      <Word text="MAGIC" />
                      <Spark className="hero-twinkle relative -top-[.42em] ml-1.5 inline-block h-[.34em] w-[.34em] align-baseline text-cyan" />
                    </span>
                  </span>
                </h3>
              </div>

              <div
                className="shrink-0 transition-transform duration-300 hover:scale-105 active:scale-95"
                style={{ filter: "drop-shadow(0 4px 14px rgba(254, 215, 0, 0.4))" }}
              >
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-gold via-amber to-gold px-7 py-3 font-display text-base font-extrabold uppercase tracking-wider text-[#100b24]"
                  style={{
                    clipPath: "url(#footerCtaBtnMask)",
                    WebkitClipPath: "url(#footerCtaBtnMask)",
                  }}
                >
                  <span>Book Event</span>
                  <span className="text-lg leading-none">→</span>
                </Link>
              </div>
            </div>
          </div>

          {/* ───────────── 4-Column Footer Content (Sparkle Accordions on Mobile) ───────────── */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-10 lg:grid-cols-12 lg:gap-8">
            
            {/* Col 1: Hero Logo + Stay in Touch */}
            <div className="mb-4 sm:mb-0 lg:col-span-4">
              <Link to="/" aria-label="Silly Kevo Events" className="inline-block transition-transform duration-300 hover:opacity-95">
                <BrandLogo scale="normal" />
              </Link>

              <p className="mt-4 max-w-xs text-xs leading-relaxed text-[#c3bdd8]">
                Bringing magic, balloon artistry, comedy clowning, and unforgettable smiles to celebrations across Kansas City.
              </p>

              <div className="mt-5">
                <p className="font-display text-xs font-bold uppercase tracking-wider text-white">
                  Stay In Touch
                </p>
                <div className="mt-2.5 flex items-center gap-2.5">
                  <a
                    href="https://www.facebook.com"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Silly Kevo Events on Facebook"
                    className="grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-white/5 text-white transition-all duration-200 hover:scale-110 hover:border-gold hover:bg-gold hover:text-[#100b24]"
                  >
                    <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                      <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>

            {/* Col 2: Navigation Pages (Mobile Sparkle Accordion) */}
            <div className="rounded-2xl border border-white/10 bg-[#120b2b]/60 px-4 py-3 sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0 lg:col-span-2">
              <button
                type="button"
                onClick={() => toggleSection("explore")}
                aria-expanded={openSections.explore}
                className="flex w-full items-center justify-between text-left sm:pointer-events-none sm:mb-4"
              >
                <span className="inline-flex items-center gap-2 text-base font-bold uppercase tracking-wider text-cyan" style={DISPLAY}>
                  <Spark className="h-3 w-3 text-gold" /> Explore
                </span>
                {/* Mobile Sparkle Dropdown Trigger */}
                <span
                  aria-hidden="true"
                  className={`relative grid h-7 w-7 place-items-center rounded-full border transition-all duration-300 sm:hidden ${
                    openSections.explore
                      ? "border-[#fed700] bg-[#fed700]/15 text-[#fed700] shadow-[0_0_12px_rgba(254,215,0,0.45)]"
                      : "border-white/15 bg-white/5 text-cyan"
                  }`}
                >
                  <Spark
                    className={`h-3.5 w-3.5 transition-transform duration-300 ${
                      openSections.explore ? "footer-sparkle-active" : ""
                    }`}
                  />
                </span>
              </button>

              <div
                className={`grid transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] sm:grid-rows-[1fr] sm:opacity-100 ${
                  openSections.explore
                    ? "mt-3 grid-rows-[1fr] opacity-100"
                    : "grid-rows-[0fr] opacity-0 sm:mt-0"
                }`}
              >
                <ul className="space-y-2.5 overflow-hidden text-sm text-[#c3bdd8]">
                  {NAV.map((item, i) => (
                    <li
                      key={item.to}
                      style={{
                        transitionDelay: openSections.explore ? `${i * 40}ms` : "0ms",
                      }}
                      className={`transition-all duration-300 sm:translate-x-0 sm:opacity-100 ${
                        openSections.explore ? "translate-x-0 opacity-100" : "-translate-x-2 opacity-0"
                      }`}
                    >
                      <Link
                        to={item.to}
                        className="inline-block py-0.5 transition duration-200 hover:translate-x-1 hover:text-[#fed700]"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Col 3: Entertainment Services (Mobile Sparkle Accordion) */}
            <div className="rounded-2xl border border-white/10 bg-[#120b2b]/60 px-4 py-3 sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0 lg:col-span-3">
              <button
                type="button"
                onClick={() => toggleSection("entertainment")}
                aria-expanded={openSections.entertainment}
                className="flex w-full items-center justify-between text-left sm:pointer-events-none sm:mb-4"
              >
                <span className="inline-flex items-center gap-2 text-base font-bold uppercase tracking-wider text-cyan" style={DISPLAY}>
                  <Spark className="h-3 w-3 text-gold" /> Entertainment
                </span>
                {/* Mobile Sparkle Dropdown Trigger */}
                <span
                  aria-hidden="true"
                  className={`relative grid h-7 w-7 place-items-center rounded-full border transition-all duration-300 sm:hidden ${
                    openSections.entertainment
                      ? "border-[#fed700] bg-[#fed700]/15 text-[#fed700] shadow-[0_0_12px_rgba(254,215,0,0.45)]"
                      : "border-white/15 bg-white/5 text-cyan"
                  }`}
                >
                  <Spark
                    className={`h-3.5 w-3.5 transition-transform duration-300 ${
                      openSections.entertainment ? "footer-sparkle-active" : ""
                    }`}
                  />
                </span>
              </button>

              <div
                className={`grid transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] sm:grid-rows-[1fr] sm:opacity-100 ${
                  openSections.entertainment
                    ? "mt-3 grid-rows-[1fr] opacity-100"
                    : "grid-rows-[0fr] opacity-0 sm:mt-0"
                }`}
              >
                <ul className="space-y-2.5 overflow-hidden text-sm text-[#c3bdd8]">
                  {FEATURED_SERVICES.map((item, i) => (
                    <li
                      key={item.label}
                      style={{
                        transitionDelay: openSections.entertainment ? `${i * 40}ms` : "0ms",
                      }}
                      className={`transition-all duration-300 sm:translate-x-0 sm:opacity-100 ${
                        openSections.entertainment ? "translate-x-0 opacity-100" : "-translate-x-2 opacity-0"
                      }`}
                    >
                      <Link
                        to={item.to}
                        className="inline-block py-0.5 transition duration-200 hover:translate-x-1 hover:text-[#fed700]"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Col 4: Real Contact Info (Mobile Sparkle Accordion) */}
            <div className="rounded-2xl border border-white/10 bg-[#120b2b]/60 px-4 py-3 sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0 lg:col-span-3">
              <button
                type="button"
                onClick={() => toggleSection("contact")}
                aria-expanded={openSections.contact}
                className="flex w-full items-center justify-between text-left sm:pointer-events-none sm:mb-4"
              >
                <span className="inline-flex items-center gap-2 text-base font-bold uppercase tracking-wider text-cyan" style={DISPLAY}>
                  <Spark className="h-3 w-3 text-gold" /> Contact
                </span>
                {/* Mobile Sparkle Dropdown Trigger */}
                <span
                  aria-hidden="true"
                  className={`relative grid h-7 w-7 place-items-center rounded-full border transition-all duration-300 sm:hidden ${
                    openSections.contact
                      ? "border-[#fed700] bg-[#fed700]/15 text-[#fed700] shadow-[0_0_12px_rgba(254,215,0,0.45)]"
                      : "border-white/15 bg-white/5 text-cyan"
                  }`}
                >
                  <Spark
                    className={`h-3.5 w-3.5 transition-transform duration-300 ${
                      openSections.contact ? "footer-sparkle-active" : ""
                    }`}
                  />
                </span>
              </button>

              <div
                className={`grid transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] sm:grid-rows-[1fr] sm:opacity-100 ${
                  openSections.contact
                    ? "mt-3 grid-rows-[1fr] opacity-100"
                    : "grid-rows-[0fr] opacity-0 sm:mt-0"
                }`}
              >
                <ul className="space-y-3 overflow-hidden text-sm text-[#c3bdd8]">
                  {CONTACT_INFO.map(([ic, text, href], i) => (
                    <li
                      key={text}
                      style={{
                        transitionDelay: openSections.contact ? `${i * 45}ms` : "0ms",
                      }}
                      className={`flex items-start gap-2.5 transition-all duration-300 sm:translate-x-0 sm:opacity-100 ${
                        openSections.contact ? "translate-x-0 opacity-100" : "-translate-x-2 opacity-0"
                      }`}
                    >
                      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-lg bg-white/5 text-[#fed700]">
                        <Icon name={ic} className="h-3.5 w-3.5" />
                      </span>
                      {href ? (
                        <a href={href} className="transition hover:text-[#fed700]">
                          {text}
                        </a>
                      ) : (
                        <span>{text}</span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

          </div>

          {/* ───────────── Dividerless Copyright Section ───────────── */}
          <div className="mt-10 flex flex-col items-center justify-between gap-3 text-center sm:mt-12 sm:flex-row sm:text-left">
            <p className="text-xs text-[#8e85ad]">
              © {new Date().getFullYear()} Silly Kevo Events. All rights reserved.
            </p>

            <p className="text-xs text-white/30">
              Professional magic, balloon artistry &amp; interactive entertainment
            </p>
          </div>

        </div>
      </div>
    </footer>
  );
}