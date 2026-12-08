import { useState } from "react";
import Icon from "@/components/common/Icon";
import { TESTIMONIALS } from "@/data/site";

export default function TestimonialSlider() {
  const [i, setI] = useState(0);
  const t = TESTIMONIALS[i];
  const go = (d: number) => setI((i + d + TESTIMONIALS.length) % TESTIMONIALS.length);
  const arrowBtn = "grid h-11 w-11 place-items-center rounded-full border-[1.5px] border-gold-deep/40 text-deep hover:bg-gold/20";

  return (
    <div>
      <figure className="relative rounded-3xl border-[1.5px] border-gold-deep/30 bg-purple/10 p-8 sm:p-12">
        <span className="absolute -top-6 left-1/2 grid h-12 w-12 -translate-x-1/2 place-items-center rounded-2xl bg-gradient-to-br from-purple to-deep text-white">
          <Icon name="quote" solid />
        </span>
        <div className="flex justify-center gap-1 text-gold" aria-label="5 out of 5 stars">
          {[0, 1, 2, 3, 4].map((n) => <Icon key={n} name="star" solid className="h-5 w-5" />)}
        </div>
        <blockquote className="mt-5 text-xl leading-relaxed text-ink sm:text-2xl" aria-live="polite">“{t.text}”</blockquote>
        <figcaption className="mt-6 font-bold text-deep">
          {t.name} <span className="font-normal text-muted">· {t.event}</span>
        </figcaption>
      </figure>

      <div className="mt-8 flex items-center justify-center gap-3">
        <button onClick={() => go(-1)} aria-label="Previous review" className={arrowBtn}><Icon name="arrow" className="h-5 w-5 rotate-180" /></button>
        {TESTIMONIALS.map((x, n) => (
          <button key={x.name} onClick={() => setI(n)} aria-label={`Review from ${x.name}`} aria-pressed={n === i}
            className={`h-2.5 rounded-full transition-all ${n === i ? "w-9 bg-amber" : "w-2.5 bg-purple/40"}`} />
        ))}
        <button onClick={() => go(1)} aria-label="Next review" className={arrowBtn}><Icon name="arrow" className="h-5 w-5" /></button>
      </div>
    </div>
  );
}
