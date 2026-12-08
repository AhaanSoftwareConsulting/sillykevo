import Icon from "@/components/common/Icon";
import { SITE } from "@/data/site";

const SPARK =
  "M0 -1 C .1 -.3 .3 -.1 1 0 C .3 .1 .1 .3 0 1 C -.1 .3 -.3 .1 -1 0 C -.3 -.1 -.1 -.3 0 -1 Z";

function Spark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="-1 -1 2 2" className={className} aria-hidden="true">
      <path d={SPARK} fill="currentColor" />
    </svg>
  );
}

export default function InfoCards() {
  const cards = [
    {
      title: "Direct Phone",
      text: SITE.phone || "(913) 202-0806",
      href: `tel:${SITE.phone || "9132020806"}`,
      icon: "phone" as const,
      color: "text-[#fed700]",
    },
    {
      title: "Email Support",
      text: SITE.email || "sillykevo@yahoo.com",
      href: `mailto:${SITE.email || "sillykevo@yahoo.com"}`,
      icon: "mail" as const,
      color: "text-cyan",
    },
    {
      title: "Service Area",
      text: SITE.city || "Overland Park, KS & Greater KC",
      href: null,
      icon: "pin" as const,
      color: "text-[#d896ff]",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      {cards.map((c) => (
        <div
          key={c.title}
          className="group relative flex items-center gap-4 rounded-2xl border border-white/10 bg-[#170f36]/70 p-4 backdrop-blur-sm transition-all duration-300 hover:border-gold/40 hover:bg-[#1c1242]"
        >
          <span
            className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-white/5 ${c.color}`}
          >
            <Icon name={c.icon} className="h-5 w-5" />
          </span>
          <div className="min-w-0 flex-1">
            <span className="block font-display text-xs font-semibold uppercase tracking-wider text-[#d8d0f5]/70">
              {c.title}
            </span>
            {c.href ? (
              <a
                href={c.href}
                className="mt-0.5 block truncate text-sm font-semibold text-white transition hover:text-[#fed700]"
              >
                {c.text}
              </a>
            ) : (
              <span className="mt-0.5 block truncate text-sm font-semibold text-white">
                {c.text}
              </span>
            )}
          </div>
          <Spark className="h-3 w-3 text-gold/30 opacity-0 transition group-hover:opacity-100" />
        </div>
      ))}
    </div>
  );
}