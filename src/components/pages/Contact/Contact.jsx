import { useState } from "react";

/**
 * Silly Kevo Events – Contact page (React + Tailwind CSS v3)
 *
 * Setup:
 *  1. Add the fonts to your index.html <head>:
 *     <link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=Nunito:wght@400;600;700&display=swap" rel="stylesheet">
 *  2. Tailwind dark mode uses the default "media" strategy (follows the device).
 *  3. Use it:  import ContactPage from "./ContactPage";  <ContactPage />
 *
 * Palette: gold #f8d000 · amber #f89800 · purple #a048d8 · deep purple #504098 · cyan #70e0f8
 */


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

const INFO = [
  {
    title: "Our phone",
    text: "(913) 202-0806",
    box: "bg-[#a048d8]/[.12] border-[#a048d8]/60",
    icon: "text-[#a048d8]",
    delay: "0s",
    path: (
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
    ),
  },
  {
    title: "Email us",
    text: "sillykevo@yahoo.com",
    box: "bg-[#f89800]/[.12] border-[#f89800]/60",
    icon: "text-[#f89800]",
    delay: "0.5s",
    path: (
      <>
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 7-10 6L2 7" />
      </>
    ),
  },
  {
    title: "Our location",
    text: "Overland Park, KS",
    box: "bg-[#70e0f8]/[.15] border-[#70e0f8]/70",
    icon: "text-[#1ea3c4]",
    delay: "1s",
    path: (
      <>
        <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z" />
        <circle cx="12" cy="10" r="3" />
      </>
    ),
  },
];

/* ---------- shared class strings ---------- */
const inputCls =
  "w-full rounded-xl border-[1.5px] border-[#b8860b]/30 bg-[#70e0f8]/[.14] dark:bg-[#70e0f8]/10 " +
  "px-3 py-2.5 text-[#2e2458] dark:text-[#f4efff] font-[Nunito] " +
  "focus:outline focus:outline-[3px] focus:outline-[#70e0f8] focus:border-[#f89800]";
const labelCls =
  "mb-1.5 block font-[Fredoka] text-sm font-semibold text-[#2e2458] dark:text-[#f4efff]";

/* ---------- small pieces ---------- */
function Field({ id, label, type = "text", span = "md:col-span-3", textarea = false, required = false }) {
  return (
    <div className={`col-span-6 ${span}`}>
      <label htmlFor={id} className={labelCls}>
        {label}
        {required && "*"}
      </label>
      {textarea ? (
        <textarea id={id} name={id} className={`${inputCls} min-h-[90px] resize-y`} />
      ) : (
        <input
          id={id}
          name={id}
          type={type}
          required={required}
          className={`${inputCls} ${type === "date" ? "date-field" : ""}`}
        />
      )}
    </div>
  );
}

function Chips({ legend, name, options }) {
  return (
    <fieldset className="col-span-6">
      <legend className={labelCls}>{legend}*</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o, i) => (
          <label key={o} className="cursor-pointer text-sm font-semibold font-[Nunito]">
            <input type="radio" name={name} value={o} defaultChecked={i === 0} className="peer sr-only" />
            <span
              className="inline-block rounded-full border-[1.5px] border-[#b8860b]/30 bg-[#70e0f8]/[.14] dark:bg-[#70e0f8]/10
                         px-3.5 py-1.5 text-[#2e2458] dark:text-[#f4efff] transition
                         peer-checked:border-[#b8860b] peer-checked:bg-gradient-to-br peer-checked:from-[#f8d000] peer-checked:to-[#f89800]
                         peer-checked:text-[#2e2458]
                         peer-focus-visible:outline peer-focus-visible:outline-[3px] peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#70e0f8]"
            >
              {o}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/* Faint magic icons for the page background (max 18% opacity) */
const MAGIC = [
  { id: "wand", pos: "left-[3%] top-[6%]", color: "#a048d8" },
  { id: "hat", pos: "right-[4%] top-[9%]", color: "#f89800" },
  { id: "star", pos: "left-[6%] top-[30%]", color: "#f8d000" },
  { id: "spark", pos: "right-[7%] top-[36%]", color: "#70e0f8" },
  { id: "ball", pos: "left-[4%] top-[55%]", color: "#504098" },
  { id: "wand", pos: "right-[5%] top-[62%]", color: "#a048d8" },
  { id: "spark", pos: "left-[8%] top-[80%]", color: "#f89800" },
  { id: "star", pos: "right-[8%] top-[88%]", color: "#f8d000" },
];

function MagicSymbols() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true">
      <defs>
        <symbol id="m-star" viewBox="0 0 48 48">
          <path d="M24 4l6 13 14 2-10 10 3 14-13-7-13 7 3-14L4 19l14-2z" fill="currentColor" />
        </symbol>
        <symbol id="m-wand" viewBox="0 0 48 48">
          <path d="M6 42L30 18" stroke="currentColor" strokeWidth="5" strokeLinecap="round" fill="none" />
          <path d="M34 4l3 7 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1z" fill="currentColor" />
        </symbol>
        <symbol id="m-hat" viewBox="0 0 48 48">
          <rect x="12" y="8" width="24" height="28" rx="3" fill="currentColor" />
          <rect x="4" y="34" width="40" height="7" rx="3.5" fill="currentColor" />
        </symbol>
        <symbol id="m-ball" viewBox="0 0 48 48">
          <circle cx="24" cy="21" r="14" fill="none" stroke="currentColor" strokeWidth="4" />
          <path d="M12 44h24l-5-9H17z" fill="currentColor" />
        </symbol>
        <symbol id="m-spark" viewBox="0 0 48 48">
          <path d="M24 4c1 11 5 15 16 20-11 5-15 9-16 20-1-11-5-15-16-20 11-5 15-9 16-20z" fill="currentColor" />
        </symbol>
      </defs>
    </svg>
  );
}

/* ---------- banner ---------- */
function Banner() {
  return (
    <header className="relative h-[300px] overflow-hidden bg-gradient-to-br from-[#504098] to-[#a048d8] text-white md:h-[340px]">
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 1440 340"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        {/* wand */}
        <g transform="translate(150 190) rotate(-35)">
          <rect x="-6" y="-70" width="12" height="140" rx="6" fill="#fff" />
          <rect x="-6" y="-70" width="12" height="36" rx="6" fill="#504098" stroke="#f8d000" strokeWidth="2" />
          <path d="M0-110l9 22 24 2-18 16 6 24-21-13-21 13 6-24-18-16 24-2z" fill="#f8d000" stroke="#f89800" strokeWidth="3" />
        </g>
        {/* top hat + rabbit */}
        <g transform="translate(1250 200)">
          <ellipse cx="0" cy="60" rx="62" ry="14" fill="#2e2458" />
          <rect x="-38" y="-20" width="76" height="80" rx="6" fill="#2e2458" />
          <rect x="-38" y="30" width="76" height="14" fill="#f89800" />
          <ellipse cx="0" cy="-20" rx="38" ry="9" fill="#1d1840" />
          <ellipse cx="-12" cy="-52" rx="7" ry="22" fill="#fff" />
          <ellipse cx="12" cy="-52" rx="7" ry="22" fill="#fff" />
          <ellipse cx="-12" cy="-52" rx="3" ry="14" fill="#f8b0d0" />
          <ellipse cx="12" cy="-52" rx="3" ry="14" fill="#f8b0d0" />
        </g>
        {/* crystal ball */}
        <g transform="translate(980 230)">
          <path d="M-30 60h60l-10-18h-40z" fill="#f89800" />
          <circle cx="0" cy="10" r="38" fill="#70e0f8" opacity=".85" />
          <path d="M-18-6q8-14 22-12" stroke="#fff" strokeWidth="5" fill="none" strokeLinecap="round" />
          <path d="M6 14l4 9 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1z" fill="#fff" />
        </g>
        {/* cards */}
        <g transform="translate(420 215) rotate(-14)">
          <rect x="-26" y="-38" width="52" height="76" rx="7" fill="#fff" />
          <path d="M0-18c14 12 14 24 0 30-14-6-14-18 0-30z" fill="#a048d8" />
        </g>
        <g transform="translate(470 220) rotate(10)">
          <rect x="-26" y="-38" width="52" height="76" rx="7" fill="#fff" />
          <path d="M0-20l8 16 16 2-12 11 3 16-15-8-15 8 3-16-12-11 16-2z" fill="#f89800" />
        </g>
        {/* twinkles */}
        <g fill="#f8d000" className="twinkle">
          <path d="M300 70l5 14 14 5-14 5-5 14-5-14-14-5 14-5z" />
          <path d="M820 60l4 11 11 4-11 4-4 11-4-11-11-4 11-4z" />
          <path d="M1120 80l5 14 14 5-14 5-5 14-5-14-14-5 14-5z" />
        </g>
        <g fill="#70e0f8" className="twinkle">
          <circle cx="620" cy="110" r="5" />
          <circle cx="1380" cy="90" r="4" />
          <circle cx="60" cy="110" r="4" />
          <circle cx="880" cy="140" r="3" />
        </g>
      </svg>

     

      <h1 className="absolute inset-x-0 top-[48%] z-10 m-0 text-center font-[Fredoka] text-[clamp(34px,6vw,52px)] font-bold text-white [text-shadow:0_3px_0_rgba(80,64,152,.6)]">
        Contact Us
      </h1>

      <svg
        className="absolute -bottom-px left-0 z-[1] h-[70px] w-full fill-[#fffdf6] dark:fill-[#1d1840]"
        viewBox="0 0 1440 70"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0 40C200 0 380 10 620 35s480 30 820-25V70H0z" />
      </svg>
    </header>
  );
}

/* ---------- page ---------- */
export default function ContactPage() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e) => {
    e.preventDefault();
    if (!e.currentTarget.checkValidity()) {
      e.currentTarget.reportValidity();
      return;
    }
    // TODO: send the form data to your backend / email service here.
    setSent(true);
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#fffdf6] font-[Nunito] text-[15px] text-[#2e2458] dark:bg-[#1d1840] dark:text-[#f4efff]">
      {/* component-scoped CSS Tailwind can't express */}
      <style>{`
        @media (prefers-reduced-motion: no-preference) {
          .twinkle { animation: tw 3s ease-in-out infinite; }
          .bob { animation: bob 3.4s ease-in-out infinite; }
        }
        @keyframes tw { 50% { opacity: .35; } }
        @keyframes bob { 50% { transform: translateY(-4px) rotate(-6deg); } }
        input[type=date].date-field {
          background-color: rgba(248,152,0,.14);
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23a048d8' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect x='3' y='4' width='18' height='18' rx='3' fill='%23f8d000' fill-opacity='.35'/%3E%3Cpath d='M16 2v4M8 2v4M3 10h18'/%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 12px center;
          background-size: 22px;
        }
        input[type=date].date-field::-webkit-calendar-picker-indicator { opacity: 0; cursor: pointer; width: 26px; }
        input { accent-color: #a048d8; }
      `}</style>

      <MagicSymbols />
      <Banner />

      {/* faint magic icons, max 18% opacity */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 top-[340px] z-0 overflow-hidden opacity-[.18]" aria-hidden="true">
        {MAGIC.map((m, i) => (
          <svg key={i} className={`absolute h-14 w-14 ${m.pos}`} style={{ color: m.color }}>
            <use href={`#m-${m.id}`} />
          </svg>
        ))}
      </div>

      <main className="relative z-[1] mx-auto max-w-[900px] px-5 pb-16 pt-2.5">
        {/* info cards */}
        <section className="-mt-1.5 grid grid-cols-1 gap-5 md:grid-cols-3" aria-label="Contact details">
          {INFO.map((c) => (
            <div
              key={c.title}
              className={`rounded-2xl border-[1.5px] p-5 text-center transition-transform duration-200 hover:-translate-y-0.5 ${c.box}`}
            >
              <svg
                viewBox="0 0 24 24"
                className={`bob mx-auto h-8 w-8 fill-none stroke-current stroke-2 ${c.icon}`}
                style={{ animationDelay: c.delay, strokeLinecap: "round", strokeLinejoin: "round" }}
                aria-hidden="true"
              >
                {c.path}
              </svg>
              <b className="mb-1 mt-2 block font-[Fredoka] text-[#504098] dark:text-[#70e0f8]">{c.title}</b>
              <span className="text-sm text-[#6b6290] dark:text-[#bdb2e6]">{c.text}</span>
            </div>
          ))}
        </section>

        {/* form */}
        <form onSubmit={onSubmit} noValidate className="mt-11 grid grid-cols-6 gap-x-5 gap-y-[18px]">
          <Field id="firstName" label="First name" required />
          <Field id="lastName" label="Last name" required />
          <Field id="email" type="email" label="Email" span="md:col-span-3" required />
          <Field id="phone" type="tel" label="Phone number" span="md:col-span-3" required />
          <Field id="eventDate" type="date" label="Event date" span="md:col-span-3" required />
          <Field id="theme" label="Colors / theme" span="md:col-span-6" textarea />

          <Chips legend="Budget" name="budget" options={BUDGETS} />
          <Field id="otherBudget" label="If other, what's the budget?" span="md:col-span-6" textarea />

          <Field id="eventLocation" label="Event location" span="md:col-span-2" required />
          <Field id="eventAddress" label="Event street address" span="md:col-span-4" required />
          <Field id="eventCity" label="Event city" span="md:col-span-2" required />
          <Field id="eventState" label="Event state" span="md:col-span-2" required />
          <Field id="eventZip" label="Event zip" span="md:col-span-2" required />

          <Chips legend="Where is the event?" name="environment" options={ENVIRONMENTS} />
          <Chips legend="Which entertainment services do you need?" name="service" options={SERVICES} />

          <Field id="heardFrom" label="How did you hear about us?" span="md:col-span-6" textarea />

          <p className="col-span-6 text-[13.5px] text-[#6b6290] dark:text-[#bdb2e6]">
            Have specific décor pieces in mind? Email photos to sillykevo@yahoo.com with your event date in the subject line.
          </p>

          <div className="col-span-6 text-center">
            <button
              type="submit"
              className="rounded-full bg-gradient-to-br from-[#a048d8] to-[#504098] px-10 py-3 font-[Fredoka] text-[17px] font-semibold text-white
                         shadow-[0_4px_0_#3a2c78] transition hover:from-[#f89800] hover:to-[#f8d000] hover:text-[#2e2458] hover:shadow-[0_4px_0_#b8860b]
                         focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-[#70e0f8]"
            >
              Send request
            </button>
            {sent && (
              <p role="status" className="mt-3.5 font-bold text-[#504098] dark:text-[#70e0f8]">
                Thanks! We'll be in touch soon.
              </p>
            )}
          </div>
        </form>
      </main>
    </div>
  );
}