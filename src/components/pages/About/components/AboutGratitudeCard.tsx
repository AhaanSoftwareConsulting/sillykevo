import type { CSSProperties } from "react";
import { Link } from "react-router-dom";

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

function ButtonPaintedMaskDef() {
  return (
    <svg width="0" height="0" className="absolute pointer-events-none" aria-hidden="true">
      <defs>
        <clipPath id="aboutGratitudeBtnMask" clipPathUnits="objectBoundingBox">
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

export default function AboutGratitudeCard() {
  return (
    <section className="relative overflow-hidden bg-[#100b24] py-16 lg:py-24 text-white">
      <ButtonPaintedMaskDef />

      {/* Background Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          background:
            "radial-gradient(ellipse at 50% 50%, rgba(160,72,216,.28), transparent 60%)",
        }}
      />

      <div className="relative mx-auto max-w-5xl px-5">
        
        {/* Exact Layout matching image_379ba0.jpg with rounded corners, quote mark, headline, text, and centered gold star separator */}
        <div
          className="relative overflow-hidden rounded-[32px] border-2 border-gold/30 bg-gradient-to-br from-[#241347] via-[#1b1038] to-[#120a26] p-8 text-center shadow-[0_20px_50px_rgba(0,0,0,0.65)] sm:p-14"
        >
          {/* Subtle Ambient Radial Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 -top-20 h-48 w-96 -translate-x-1/2 rounded-full bg-purple/20 blur-3xl"
          />

          {/* Yellow Quote Icon */}
          <div className="mx-auto flex h-10 w-10 items-center justify-center text-[#fed700]">
            <svg
              className="h-8 w-8 fill-current drop-shadow-[0_0_8px_rgba(254,215,0,0.5)]"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
            </svg>
          </div>

          {/* Exact Title */}
          <h3 className="mt-4 font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl md:text-4xl">
            A Little Wonder Goes A Long Way!
          </h3>

          {/* Exact Thank You & Faith Statement */}
          <p className="mx-auto mt-6 max-w-3xl text-sm leading-relaxed text-[#dcd6f7] sm:text-base md:text-lg">
            I am grateful for all the talents, skills, and gifts that I have been given to by my Lord God who reigns in Heaven and on Earth and my hope and pleasure is that I may share a small piece of the wonder with YOU![cite: 22]
          </p>

          {/* Centered Accent Separator with Star */}
          <div className="mt-8 flex items-center justify-center gap-3">
            <span className="h-[2px] w-12 bg-[#fed700]/70 sm:w-16" />
            <Spark className="h-4 w-4 text-[#fed700] drop-shadow-[0_0_6px_rgba(254,215,0,0.7)]" />
            <span className="h-[2px] w-12 bg-purple-500/70 sm:w-16" />
          </div>

          {/* Connect Action Button */}
          <div className="mt-10 flex justify-center">
            <div
              className="transition-transform duration-200 hover:scale-105 active:scale-95"
              style={{ filter: "drop-shadow(0 4px 14px rgba(254, 215, 0, 0.4))" }}
            >
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-gold via-amber to-gold px-9 py-3.5 font-display text-base font-extrabold uppercase tracking-wider text-[#100b24]"
                style={{
                  clipPath: "url(#aboutGratitudeBtnMask)",
                  WebkitClipPath: "url(#aboutGratitudeBtnMask)",
                }}
              >
                <span>Share The Wonder</span>
                <span className="text-lg leading-none">→</span>
              </Link>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}