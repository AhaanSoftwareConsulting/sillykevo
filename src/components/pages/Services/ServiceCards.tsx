import { Link } from "react-router-dom";
import Icon from "@/components/common/Icon";
import { SERVICES, type Tone } from "@/data/site";

const TONES: Record<Tone, { box: string; icon: string }> = {
  gold: { box: "border-gold/40 bg-gold/10", icon: "bg-gold text-ink" },
  purple: { box: "border-purple/50 bg-purple/15", icon: "bg-purple text-white" },
  cyan: { box: "border-cyan/40 bg-cyan/10", icon: "bg-cyan text-ink" },
  amber: { box: "border-amber/45 bg-amber/10", icon: "bg-amber text-ink" },
};

/** Bento grid of services – designed for a dark (bg-night) section. */
export default function ServiceCards() {
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {SERVICES.map((s, i) => {
        const t = TONES[s.tone];
        return (
          <article key={s.title} className={`group relative overflow-hidden rounded-3xl border-[1.5px] p-7 transition duration-200 hover:-translate-y-1 ${s.span} ${t.box}`}>
            <span className="absolute right-6 top-5 font-display text-5xl font-bold text-white/10">0{i + 1}</span>
            <span className={`mb-6 grid h-14 w-14 place-items-center rounded-2xl transition group-hover:rotate-6 ${t.icon}`}>
              <Icon name={s.icon} className="h-7 w-7" />
            </span>
            <h3 className="font-display text-2xl font-semibold text-white">{s.title}</h3>
            <p className="mt-2 max-w-md leading-relaxed text-[#d8d0f5]">{s.text}</p>
            <Link to="/contact" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-gold">
              Enquire <Icon name="arrow" className="h-4 w-4 transition group-hover:translate-x-1" />
            </Link>
          </article>
        );
      })}
    </div>
  );
}
