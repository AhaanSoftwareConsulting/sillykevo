import { useState, type FormEvent, type CSSProperties } from "react";
import PageBanner from "@/components/common/PageBanner";

import Field from "./Field";
import Chips from "./Chips";
import InfoCards from "./InfoCards";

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

function ButtonPaintedMaskDef() {
  return (
    <svg width="0" height="0" className="absolute pointer-events-none" aria-hidden="true">
      <defs>
        <clipPath id="contactBtnMask" clipPathUnits="objectBoundingBox">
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

const BUDGETS = ["$100–$299", "$300–$499", "$500–$999", "Over $1000", "Other"];
const ENVIRONMENTS = ["Inside", "Outside", "Both"];
const SERVICES = [
  "Balloon artist",
  "Face painting",
  "Juggler",
  "Magician",
  "Clown",
  "Caricature artist",
  "No entertainment",
];

export default function Contact() {
  const [sent, setSent] = useState(false);
  const headlineSize = "text-3xl leading-none tracking-wide sm:text-4xl lg:text-5xl";

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!e.currentTarget.checkValidity()) {
      e.currentTarget.reportValidity();
      return;
    }
    setSent(true);
  };

  return (
    <div className="bg-[#100b24] text-white">
      <ButtonPaintedMaskDef />

      {/* Page Banner */}
      <PageBanner
        title="Contact Us"
        subtitle="Let's make your celebration magical. Reach out directly or send us an inquiry."
        eyebrow="Get In Touch"
      />

      <section className="relative overflow-hidden py-16 lg:py-20">
        {/* Ambient Stage Lights */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            background:
              "radial-gradient(ellipse at 85% 15%, rgba(160,72,216,.25), transparent 50%), radial-gradient(ellipse at 15% 85%, rgba(112,224,248,.18), transparent 50%)",
          }}
        />

        <div className="relative mx-auto max-w-4xl px-5">
          {/* Contact Direct Cards */}
          <InfoCards />

          {/* Form Header */}
          <div className="mt-14 mb-8 text-left">
            <p className="mb-2.5 inline-flex items-center gap-2 font-display text-xs font-semibold uppercase tracking-[0.25em] text-cyan sm:text-sm">
              <Spark className="hero-twinkle h-3 w-3 text-cyan" /> EVENT INQUIRY
            </p>

            <h2 aria-label="Book Your Date" className="font-normal uppercase" style={DISPLAY}>
              <span
                aria-hidden="true"
                className={`inline-flex flex-wrap items-baseline gap-x-3 sm:gap-x-4 ${headlineSize}`}
              >
                <span
                  className="text-transparent"
                  style={{ WebkitTextStroke: "1.8px rgba(255,255,255,.9)" }}
                >
                  <Word text="BOOK" outline />
                </span>
                <span className="text-[#fed700]">
                  <Word text="YOUR" />
                </span>
                <span className="text-white">
                  <Word text="DATE" />
                  <Spark className="hero-twinkle relative -top-[.42em] ml-2 inline-block h-[.34em] w-[.34em] align-baseline text-cyan sm:ml-3" />
                </span>
              </span>
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-[#c3bdd8] sm:text-base">
              Fill in your event details below and Kevin will typically get back to you within 24 hours.
            </p>
          </div>

          {/* Booking Form */}
          <form
            onSubmit={onSubmit}
            noValidate
            className="rounded-[28px] border border-white/10 bg-[#160f2e]/70 p-6 shadow-[0_20px_50px_rgba(0,0,0,0.55)] backdrop-blur-md sm:p-10"
          >
            <div className="grid grid-cols-6 gap-x-5 gap-y-5">
              <Field id="firstName" label="First name" required />
              <Field id="lastName" label="Last name" required />
              <Field id="email" type="email" label="Email" required />
              <Field id="phone" type="tel" label="Phone number" required />
              <Field id="eventDate" type="date" label="Event date" required span="col-span-6 md:col-span-6" />
              <Field
                id="theme"
                label="Colors / Theme / Special Requests"
                span="col-span-6"
                textarea
              />

              <Chips legend="Estimated Budget" name="budget" options={BUDGETS} />
              <Field
                id="otherBudget"
                label="If other, what is your budget?"
                span="col-span-6"
              />

              <Field
                id="eventLocation"
                label="Venue name / Location type"
                span="col-span-6 md:col-span-2"
                required
              />
              <Field
                id="eventAddress"
                label="Street address"
                span="col-span-6 md:col-span-4"
                required
              />
              <Field
                id="eventCity"
                label="City"
                span="col-span-6 md:col-span-2"
                required
              />
              <Field
                id="eventState"
                label="State"
                span="col-span-6 md:col-span-2"
                required
              />
              <Field
                id="eventZip"
                label="Zip code"
                span="col-span-6 md:col-span-2"
                required
              />

              <Chips
                legend="Where is the event held?"
                name="environment"
                options={ENVIRONMENTS}
              />
              <Chips
                legend="Which entertainment services do you need?"
                name="service"
                options={SERVICES}
                multiple
              />

              <Field
                id="heardFrom"
                label="How did you hear about us?"
                span="col-span-6"
                textarea
              />

              <p className="col-span-6 text-xs leading-relaxed text-[#c3bdd8]/80">
                Have specific balloon décor ideas or event invitations? Feel free to email photos directly with your event date in the subject line.
              </p>

              {/* Submit Row with Organic Painted CTA */}
              <div className="col-span-6 mt-4 flex flex-col items-center justify-center">
                <div
                  className="transition-transform duration-200 hover:scale-105 active:scale-95"
                  style={{ filter: "drop-shadow(0 4px 16px rgba(254, 215, 0, 0.45))" }}
                >
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 bg-gradient-to-r from-gold via-amber to-gold px-10 py-4 font-display text-base font-extrabold uppercase tracking-wider text-[#100b24]"
                    style={{
                      clipPath: "url(#contactBtnMask)",
                      WebkitClipPath: "url(#contactBtnMask)",
                    }}
                  >
                    <span>Send Request</span>
                    <span className="text-lg leading-none">→</span>
                  </button>
                </div>

                {sent && (
                  <p
                    role="status"
                    className="mt-4 inline-flex items-center gap-2 font-display text-sm font-bold uppercase tracking-wider text-[#70e0f8]"
                  >
                    <Spark className="h-4 w-4 text-[#fed700]" />
                    <span>Thanks! We&apos;ll be in touch shortly.</span>
                  </p>
                )}
              </div>
            </div>
          </form>
        </div>
      </section>

      
    </div>
  );
}