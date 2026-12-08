import type { CSSProperties } from "react";
import { Link } from "react-router-dom";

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
  stroke: "rgba(255,255,255,.85)",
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

/** T matching W-H-A outline style with clear baseline & bar */
function GlyphT({ outline = false }: { outline?: boolean }) {
  return (
    <svg viewBox="0 0 40 70" className={GLYPH} style={{ margin: "0 .04em" }} aria-hidden="true">
      <path
        d="M2 12 H38 V24 H26 V68 H14 V24 H2 Z"
        {...(outline ? OUTLINE : { fill: "currentColor" })}
      />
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

/* ───────────── Header: Left-Aligned Single Row "WHAT WE OFFER" ───────────── */

function ServicesHeadline() {
  const size = "text-3xl leading-none tracking-wide sm:text-4xl lg:text-5xl";
  return (
    <div className="mb-14 text-left">
      <p className="mb-3 inline-flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-[.25em] text-cyan">
        <Spark className="hero-twinkle h-3.5 w-3.5" /> Our Services
      </p>
      <h2 aria-label="What We Offer" className="font-normal uppercase" style={DISPLAY}>
        <span aria-hidden="true" className={`inline-flex flex-wrap items-baseline gap-x-3 sm:gap-x-4 ${size}`}>
          {/* WHAT: hollow white outline */}
          <span className="text-transparent" style={{ WebkitTextStroke: "2px rgba(255,255,255,.85)" }}>
            <Word text="WHAT" outline />
          </span>
          {/* WE: solid gold */}
          <span className="text-gold">
            <Word text="WE" />
          </span>
          {/* OFFER: solid white + cyan sparkle */}
          <span className="text-white">
            <Word text="OFFER" />
            <Spark className="hero-twinkle relative -top-[.42em] ml-2 inline-block h-[.34em] w-[.34em] align-baseline text-cyan sm:ml-3" />
          </span>
        </span>
      </h2>
    </div>
  );
}

/* ───────────── Theme Configuration ───────────── */

type ServiceTheme = "gold" | "purple" | "cyan" | "orange";

interface HomeService {
  slug: string;
  title: string;
  text: string;
  theme: ServiceTheme;
  spanLg?: boolean;
  bgImage: string;
}

const THEMES: Record<
  ServiceTheme,
  {
    border: string;
    cardBg: string;
    enquireColor: string;
    sparkleColor: string;
  }
> = {
  gold: {
    border: "border-[#f7c844]/40 hover:border-[#f7c844]/80",
    cardBg: "bg-[#211b33]/90 hover:bg-[#251e3b]",
    enquireColor: "text-[#f5c332] group-hover:text-[#fed964]",
    sparkleColor: "text-[#f5c332]",
  },
  purple: {
    border: "border-[#a855f7]/40 hover:border-[#a855f7]/80",
    cardBg: "bg-[#23173d]/90 hover:bg-[#2a1a4a]",
    enquireColor: "text-[#af5af2] group-hover:text-[#d896ff]",
    sparkleColor: "text-[#af5af2]",
  },
  cyan: {
    border: "border-[#38bdf8]/40 hover:border-[#38bdf8]/80",
    cardBg: "bg-[#18233d]/90 hover:bg-[#1c2c4d]",
    enquireColor: "text-[#5de2ff] group-hover:text-[#92edff]",
    sparkleColor: "text-[#5de2ff]",
  },
  orange: {
    border: "border-[#f97316]/40 hover:border-[#f97316]/80",
    cardBg: "bg-[#251b2f]/90 hover:bg-[#2e203b]",
    enquireColor: "text-[#f59e0b] group-hover:text-[#ffbe5b]",
    sparkleColor: "text-[#f59e0b]",
  },
};

/* ───────────── 6 Unique Services with Background Images ───────────── */

export const HOME_SERVICES: HomeService[] = [
  {
    slug: "magicians",
    theme: "gold",
    spanLg: true,
    title: "We Offer Magicians",
    text: "For Children's Birthday Parties you may want to book Kevo the Magic Klown, who is perfect for children aged 3–7. A high-energy show along with an animated Clown is sure to be a hit with the youngsters! We…",
    bgImage: "https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "balloon-artists",
    theme: "purple",
    spanLg: false,
    title: "Balloon Artists",
    text: "We offer skilled Balloon Artists or Balloon Twisters, as they are sometimes called. This can make any event “pop”! Kids and adults alike love having their own balloon creation made right in front of them. We do…",
    bgImage: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "facepainters",
    theme: "cyan",
    spanLg: false,
    title: "Facepainters",
    text: "We offer Facepainters to any event when you want to have something special. Using only hypo-allergenic, water-based paints, we offer a gentle, smooth and friendly face-paint product that will delight kids of all ages! From Spiderman, Butterflies,…",
    bgImage: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "strolling-close-up-magic",
    theme: "orange",
    spanLg: true,
    title: "Strolling Close-Up Magic",
    text: "We offer Strolling Close-Up Magic for any event where guests are talking and hanging out, such as cocktail parties, and where they interact in a more casual manner in small groups. As the Walk-Around Magician goes from table to table…",
    bgImage: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "visual-storytellers",
    theme: "purple",
    spanLg: true,
    title: "Visual Storytellers",
    text: "We offer Visual Storytelling for events such as Birthday Parties, Libraries, Daycares, Schools and Churches. We tell our stories through the medium of large balloons, combining the visual of magic effects to create a unique Balloon Magic…",
    bgImage: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "clowns-and-caricature-artists",
    theme: "gold",
    spanLg: false,
    title: "Clowns and Caricature Artists",
    text: "We offer Clowns for Children's Parties or any special event such as circus-themed events at companies, picnics, libraries, schools or daycares. His zany, interactive shows delight kids of all ages…",
    bgImage: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=80",
  },
];

/* ───────────── Main Section Component ───────────── */

export default function HomeServices() {
  return (
    <section className="relative overflow-hidden bg-[#100b24] py-20 text-white">
      {/* Background Ambience */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          background:
            "radial-gradient(circle at 10% 20%, rgba(112,224,248,.12), transparent 40%), radial-gradient(circle at 90% 80%, rgba(160,72,216,.15), transparent 45%)",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-5">
        {/* Left-Aligned "WHAT WE OFFER" Single Row Header */}
        <ServicesHeadline />

        {/* 2-col / 1-col Staggered Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {HOME_SERVICES.map((s) => {
            const t = THEMES[s.theme];
            return (
              <article
                key={s.slug}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-[28px] border-2 p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl ${t.border} ${t.cardBg} ${
                  s.spanLg ? "lg:col-span-2" : "lg:col-span-1"
                }`}
              >
                {/* Individual Card Background Image */}
                <div
                  className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-10 mix-blend-luminosity transition-all duration-500 group-hover:scale-105 group-hover:opacity-20"
                  style={{ backgroundImage: `url(${s.bgImage})` }}
                  aria-hidden="true"
                />

                {/* Vignette Shadow Overlay */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#100b24]/90 via-transparent to-transparent" />

                {/* Card Body */}
                <div className="relative z-10">
                  {/* Title with Sparkle Prefix */}
                  <h3 className="inline-flex items-center gap-2.5 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                    <Spark className={`h-4 w-4 shrink-0 transition-transform duration-300 group-hover:scale-125 ${t.sparkleColor}`} />
                    <span>{s.title}</span>
                  </h3>

                  {/* Description */}
                  <p className="mt-4 max-w-xl text-[15px] font-normal leading-relaxed text-[#c3bdd8]">
                    {s.text}
                  </p>
                </div>

                {/* Bottom Corner Link: Enquire -> Redirecting to /service/:slug */}
                <div className="relative z-10 mt-8 pt-2">
                  <Link
                    to={`/service/${s.slug}`}
                    className={`inline-flex items-center gap-2 font-display text-base font-semibold tracking-wide transition duration-200 hover:gap-3 ${t.enquireColor}`}
                  >
                    <span>Enquire</span>
                    <span aria-hidden="true" className="text-lg leading-none">
                      →
                    </span>
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}