import Icon, { type IconName } from "./Icon";

const ITEMS: [IconName, string, string][] = [
  ["wand", "left-[3%] top-[6%]", "text-purple"],
  ["hat", "right-[4%] top-[9%]", "text-amber"],
  ["star", "left-[6%] top-[30%]", "text-gold"],
  ["spark", "right-[7%] top-[36%]", "text-cyan"],
  ["ball", "left-[4%] top-[55%]", "text-deep"],
  ["wand", "right-[5%] top-[62%]", "text-purple"],
  ["spark", "left-[8%] top-[80%]", "text-amber"],
  ["star", "right-[8%] top-[88%]", "text-gold"],
];

/** Faint magic icons (max 18% opacity). Put inside a `relative` parent. */
export default function MagicBg() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-[.18]" aria-hidden="true">
      {ITEMS.map(([n, pos, color], i) => (
        <Icon key={i} name={n} solid className={`absolute h-14 w-14 ${pos} ${color}`} />
      ))}
    </div>
  );
}
