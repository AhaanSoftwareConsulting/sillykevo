import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import Icon, { type IconName } from "../common/Icon";
import { NAV, SITE } from "@/data/site";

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

const CONTACT: [IconName, string, string | null][] = [
  ["phone", SITE.phone, `tel:${SITE.phone}`],
  ["mail", SITE.email, `mailto:${SITE.email}`],
  ["pin", SITE.city, null],
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#0c0819] pb-8 pt-14 text-white">
      {/* Seamless Soft Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-48 w-96 -translate-x-1/2 rounded-full bg-purple/15 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-3">
        {/* Brand Column */}
        <div>
          <div className="flex items-center gap-2 text-2xl font-normal uppercase text-white" style={DISPLAY}>
            <Spark className="hero-twinkle h-4 w-4 text-cyan" />
            <span>{SITE.name}</span>
            <span className="text-gold">Events</span>
          </div>

          <p className="mt-3.5 max-w-xs text-sm leading-relaxed text-[#c3bdd8]">
            {SITE.role}. Making every celebration, birthday, and special gathering a little more magical.
          </p>

          <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-[#fed700]">
            <Spark className="h-2.5 w-2.5 text-cyan" />
            <span>Ready for booking</span>
          </div>
        </div>

        {/* Navigation Column */}
        <nav aria-label="Footer Navigation">
          <h3 className="mb-4 inline-flex items-center gap-2 text-lg font-bold uppercase tracking-wider text-cyan" style={DISPLAY}>
            <Spark className="h-3 w-3 text-gold" /> Quick Links
          </h3>
          <ul className="grid grid-cols-2 gap-2.5 text-sm text-[#c3bdd8]">
            {NAV.map((n) => (
              <li key={n.to}>
                <Link
                  to={n.to}
                  className="transition duration-200 hover:translate-x-0.5 hover:text-[#fed700]"
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Contact Column */}
        <div>
          <h3 className="mb-4 inline-flex items-center gap-2 text-lg font-bold uppercase tracking-wider text-cyan" style={DISPLAY}>
            <Spark className="h-3 w-3 text-gold" /> Contact Info
          </h3>
          <ul className="space-y-3 text-sm text-[#c3bdd8]">
            {CONTACT.map(([ic, text, href]) => (
              <li key={text} className="flex items-center gap-3">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/5 text-[#fed700]">
                  <Icon name={ic} className="h-4 w-4" />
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

      {/* Footer Bottom Bar */}
      <div className="relative mx-auto mt-12 flex max-w-6xl flex-col items-center justify-between gap-3 px-5 pt-4 text-xs text-[#9d93be] sm:flex-row">
        <p className="flex items-center gap-1.5">
          <Spark className="h-3 w-3 text-cyan" />
          <span>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</span>
        </p>
        <p className="text-white/40">
          Professional entertainment &amp; magical experiences
        </p>
      </div>
    </footer>
  );
}