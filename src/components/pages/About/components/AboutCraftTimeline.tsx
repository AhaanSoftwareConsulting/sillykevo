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

// All 6 distinct timeline milestones covering the complete biography without omission
const JOURNEY_STEPS = [
  {
    tag: "Mid 90's",
    title: "Professional Magic & Magic Clubs Leadership",
    text: "Kevin kept studying the art form and in the mid 90's started performing Magic Professionally. He is a member of three magic clubs: The International Brotherhood of Magicians (IBM), The Society of American Magicians (SAM), and Co-Leader/Teacher of the Society of Young Magicians (SYM). He also was the Newsletter Editor of all three clubs at the same time! Later on he liked adding Comedy to his Magic Shows and joined several clown clubs: The World Association of Clowns (WCA), and the Clowns of America International (COAI). He created his clown character Kevo the Klown and performs for Children's Birthday Parties which are a hit with the younger ones!",
  },
  {
    tag: "Shows & Recognition",
    title: "Diverse Stages, Strolling Magic & Best Performer Award",
    text: "Kevin has done Birthday Party Magic Shows, Gospel Themed Magic Shows, Library Magic Shows, or any Magic Show that can be placed where an audience can watch! With his Strolling Magic Close-Up he has entertained at cocktail/snack parties, the KC Zoo and even did Walk-Around Magic for Helzberg during their employee recognition dinner! He has his Silly Kevo the Magician character which is a hit with kids of all ages and Kevo the Magic Klown that is animated and full of hi-energy! Specializing in Children's Entertainment he was awarded as Best Performer in Children's Magic amongst his peers!",
  },
  {
    tag: "6th Grade & Early 2000's",
    title: "Balloon Twisting & The Balloon Jam Community",
    text: "In the 6th Grade Kevin learned basic Balloon Twisting creating all kinds of fun animals. In the late 90's and early 2000's he saw an explosion of requests for Balloon Artistry and Balloon Twisting and thus filled the void with his own style of Balloon Creations! In 2007 he produced his own tutorial DVD on basic balloon twisting called \"Kevo's Wacky Wubber Wascals\" in collaboration with his Balloon Workshops to students willing to learn! Noticing a void of a Balloon Club he started The Greater Kansas City Balloon Jam to share with other Balloon Artists in 2012 and currently going! The balloon art form is ever expanding and growing - pun intentional!",
  },
  {
    tag: "Early 2000's",
    title: "Facepainting & The Facepainters Guild",
    text: "In the early 2000's Kevin was approached about his skills in Facepainting. At the time, he had none. Through the encouraging words of his booking agents he began to learn and is now considered and hired as a quality Facepainter. For a brief period of time there was even a Facepainters Guild that he joined to share with other artists.",
  },
  {
    tag: "Mid 2000's",
    title: "Balloon Décor & Free-Flowing Latex Art",
    text: "Around the mid 2000's Kevin started to be interested in Balloon Decor' with their Balloon Arches, Balloon Towers, and helium filled balloons which seemed to coalesce with Balloon Twisting! Now he is able to combine the two different fields to create symbiotic free-flowing works of aesthetic colorful works of latex art! Oh the spaces that he will create!",
  },
  {
    tag: "2012 Milestone",
    title: "Published Book: \"Kevo's Kool Kat Routines\"",
    text: "In 2012 Kevin became an author. He wrote his book, \"Kevo's Kool Kat Routines\" for magicians, balloon twisters, and a few mimes thrown in (they were my 'silent partners') to help them in their quest for new ideas and thoughts about their craft and hopefully inspire them to continue to pursue the magic art form.",
  },
];

export default function AboutCraftTimeline() {
  const headlineSize = "text-3xl leading-none tracking-wide sm:text-4xl lg:text-5xl";

  return (
    <section className="relative overflow-hidden bg-[#100b24] py-16 text-white lg:py-20">
      {/* Background Ambience */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          background:
            "radial-gradient(ellipse at 50% 50%, rgba(160,72,216,.28), transparent 60%)",
        }}
      />

      <div className="relative mx-auto max-w-5xl px-5">
        
        {/* Left Aligned Heading */}
        <div className="mb-14 text-left">
          <p className="mb-2.5 inline-flex items-center gap-2 font-display text-xs font-semibold uppercase tracking-[0.25em] text-cyan sm:text-sm">
            <Spark className="hero-twinkle h-3 w-3 text-cyan" /> THE JOURNEY
          </p>

          <h2 aria-label="More Than Just Magic" className="font-normal uppercase" style={DISPLAY}>
            <span aria-hidden="true" className={`inline-flex flex-wrap items-baseline gap-x-3 sm:gap-x-4 ${headlineSize}`}>
              <span className="text-transparent" style={{ WebkitTextStroke: "1.8px rgba(255,255,255,.9)" }}>
                <Word text="MORE" outline />
              </span>
              <span className="text-white">
                <Word text="THAN" />
              </span>
              <span className="text-transparent" style={{ WebkitTextStroke: "1.8px rgba(255,255,255,.9)" }}>
                <Word text="JUST" outline />
              </span>
              <span className="text-[#fed700]">
                <Word text="MAGIC" />
                <Spark className="hero-twinkle relative -top-[.42em] ml-2 inline-block h-[.34em] w-[.34em] align-baseline text-cyan sm:ml-3" />
              </span>
            </span>
          </h2>

          <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#c3bdd8] sm:text-base">
            Every chapter of learning, teaching, and expanding the craft over three decades.
          </p>
        </div>

        {/* ───────────── Timeline Layout: Standalone Sparkles Centered On Line ───────────── */}
        <div className="relative pl-10 sm:pl-14">
          
          {/* Vertical Guide Line centered precisely at 16px (left-4) */}
          <div className="absolute bottom-6 left-4 top-5 w-[2px] -translate-x-1/2 bg-gradient-to-b from-purple via-[#70e0f8]/50 to-[#fed700]/60" />

          <div className="space-y-8 sm:space-y-10">
            {JOURNEY_STEPS.map((step, idx) => (
              <div key={idx} className="relative group">
                
                {/* Standalone Sparkle directly centered on the vertical line (No border box around it) */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-[-24px] top-4 z-10 flex h-6 w-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center bg-[#100b24] sm:left-[-40px]"
                >
                  <Spark className="h-4 w-4 text-[#fed700] drop-shadow-[0_0_8px_rgba(254,215,0,0.85)] transition-transform duration-300 group-hover:scale-125" />
                </div>

                {/* Content Box with Clean Minimal Styling (No "Milestone 01" tag) */}
                <div className="rounded-[22px] border border-white/10 bg-[#160f2e]/70 p-6 backdrop-blur-sm transition-all duration-300 hover:border-gold/40 hover:bg-[#1a1236]/90 sm:p-7">
                  <span className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#fed700]">
                    {step.tag}
                  </span>

                  <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-white sm:text-2xl">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#c3bdd8] sm:text-[15px]">
                    {step.text}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}