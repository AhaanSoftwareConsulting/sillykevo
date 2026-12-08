interface Props { eyebrow: string; title: string; accent: string; dark?: boolean; center?: boolean }

export default function SectionTitle({ eyebrow, title, accent, dark = false, center = false }: Props) {
  return (
    <div className={`mb-12 max-w-xl ${center ? "mx-auto text-center" : ""}`}>
      <p className={`mb-3 text-xs font-bold uppercase tracking-[.2em] ${dark ? "text-gold" : "text-purple"}`}>{eyebrow}</p>
      <h2 className={`font-display text-4xl font-bold sm:text-5xl ${dark ? "text-white" : "text-ink"}`}>
        {title} <span className={dark ? "text-cyan" : "text-amber"}>{accent}</span>
      </h2>
    </div>
  );
}
