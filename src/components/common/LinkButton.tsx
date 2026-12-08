import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import Icon from "./Icon";

const V = {
  purple: "bg-gradient-to-br from-purple to-deep text-white shadow-[0_4px_0_#3a2c78] hover:from-amber hover:to-gold hover:text-ink hover:shadow-[0_4px_0_#b8860b]",
  gold: "bg-gradient-to-br from-gold to-amber text-ink shadow-[0_4px_0_#b8860b] hover:-translate-y-0.5",
  ghost: "border-[1.5px] border-gold-deep/40 text-deep hover:bg-gold/15",
};

interface Props { to: string; variant?: keyof typeof V; arrow?: boolean; children: ReactNode }

export default function LinkButton({ to, variant = "purple", arrow = false, children }: Props) {
  return (
    <Link to={to} className={`inline-flex items-center gap-2 rounded-full px-8 py-3.5 font-display text-lg font-semibold transition ${V[variant]}`}>
      {children}
      {arrow && <Icon name="arrow" className="h-5 w-5" />}
    </Link>
  );
}
