import { Link } from "react-router-dom";

const SPARK =
  "M0 -1 C .1 -.3 .3 -.1 1 0 C .3 .1 .1 .3 0 1 C -.1 .3 -.3 .1 -1 0 C -.3 -.1 -.1 -.3 0 -1 Z";

function Spark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="-1 -1 2 2" className={className} aria-hidden="true">
      <path d={SPARK} fill="currentColor" />
    </svg>
  );
}

function ButtonPaintedMaskDef() {
  return (
    <svg width="0" height="0" className="absolute pointer-events-none" aria-hidden="true">
      <defs>
        <clipPath id="portfolioCtaBtnMask" clipPathUnits="objectBoundingBox">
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

export default function PortfolioBookingPrompt() {
  return (
    <section className="relative overflow-hidden bg-[#100b24] py-14 text-white">
      <ButtonPaintedMaskDef />

      <div className="relative mx-auto max-w-6xl px-5">
        <div className="flex flex-col items-center justify-between gap-6 rounded-[24px] border border-gold/30 bg-[#170e30]/90 p-8 text-center sm:flex-row sm:text-left">
          <div>
            <p className="inline-flex items-center gap-1.5 font-display text-xs font-semibold uppercase tracking-[0.2em] text-cyan">
              <Spark className="h-3 w-3 text-gold" /> READY FOR LIVE ENTERTAINMENT?
            </p>
            <h3 className="mt-1 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Bring These Moments To Your Next Event
            </h3>
            <p className="mt-1 text-sm text-[#c3bdd8]">
              Birthday parties, fairs, banquets, and school assemblies throughout Kansas City and beyond.
            </p>
          </div>

          <div
            className="shrink-0 transition-transform duration-200 hover:scale-105 active:scale-95"
            style={{ filter: "drop-shadow(0 4px 14px rgba(254, 215, 0, 0.4))" }}
          >
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-gold via-amber to-gold px-7 py-3.5 font-display text-sm font-extrabold uppercase tracking-wider text-[#100b24]"
              style={{
                clipPath: "url(#portfolioCtaBtnMask)",
                WebkitClipPath: "url(#portfolioCtaBtnMask)",
              }}
            >
              <span>Check Availability</span>
              <span className="text-base leading-none">→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}