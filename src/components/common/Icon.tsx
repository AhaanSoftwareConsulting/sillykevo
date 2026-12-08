import type { SVGProps } from "react";

const P = {
  wand: <><path d="M4 20 16 8" /><path d="M18 2l1.3 3L22 6.3l-2.7 1.3L18 10.5l-1.3-2.9L14 6.3l2.7-1.3z" /></>,
  hat: <><rect x="7" y="4" width="10" height="12" rx="1.5" /><path d="M3 18h18M7 12h10" /></>,
  cards: <><rect x="3" y="5" width="10" height="14" rx="2" transform="rotate(-10 8 12)" /><rect x="11" y="5" width="10" height="14" rx="2" transform="rotate(8 16 12)" /></>,
  ball: <><circle cx="12" cy="9" r="6" /><path d="M12 15l-1 2h2zM12 17c0 2 2 2 2 5" /></>,
  spark: <path d="M12 2c.7 5 3 7.3 8 8-5 .7-7.3 3-8 8-.7-5-3-7.3-8-8 5-.7 7.3-3 8-8z" />,
  star: <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" />,
  phone: <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />,
  mail: <><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-10 6L2 7" /></>,
  pin: <><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z" /><circle cx="12" cy="10" r="3" /></>,
  arrow: <path d="M5 12h14m-6-6 6 6-6 6" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  quote: <path d="M9 7H5v6h4c0 2-1 3-3 3v2c3 0 5-2 5-5V7zm9 0h-4v6h4c0 2-1 3-3 3v2c3 0 5-2 5-5V7z" />,
};

export type IconName = keyof typeof P;
interface Props extends SVGProps<SVGSVGElement> { name: IconName; solid?: boolean }

export default function Icon({ name, solid = false, className = "h-6 w-6", ...rest }: Props) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill={solid ? "currentColor" : "none"} stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...rest}>
      {P[name]}
    </svg>
  );
}
