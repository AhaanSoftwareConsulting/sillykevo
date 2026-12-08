import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import Icon from "../common/Icon";
import { NAV } from "@/data/site";

const LOGO = "/sillykevo.png"; // file lives in /public

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  // transparent at the top → solid once the page scrolls
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // close the mobile menu on route change / Esc
  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const solid = scrolled || open;

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* background layers cross-fade (gradients can't be transitioned directly) */}
      <div aria-hidden className={`absolute inset-0 -z-10 bg-gradient-to-b from-night/70 to-transparent transition-opacity duration-500 ${solid ? "opacity-0" : "opacity-100"}`} />
      <div aria-hidden className={`absolute inset-0 -z-10 bg-deep/95 shadow-lg shadow-night/30 backdrop-blur-md transition-opacity duration-500 ${solid ? "opacity-100" : "opacity-0"}`} />
      <div aria-hidden className={`absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-purple via-gold to-cyan transition-opacity duration-500 ${solid ? "opacity-100" : "opacity-0"}`} />

      <div className={`mx-auto flex max-w-6xl items-center justify-between px-5 transition-all duration-300 ${scrolled ? "h-[68px]" : "h-20 md:h-24"}`}>
        {/* Logo – image only */}
        <Link to="/" aria-label="Silly Kevo Events – home" className="shrink-0">
          <img
            src={LOGO}
            alt="Silly Kevo Events"
            className={`w-auto object-contain drop-shadow-[0_2px_6px_rgba(29,24,64,.45)] transition-all duration-300 ${scrolled ? "h-11 md:h-12" : "h-14 md:h-16"}`}
          />
        </Link>

        {/* Desktop navigation */}
        <div className="ml-auto hidden items-center gap-9 md:flex">
          <nav className="flex items-center gap-8" aria-label="Main">
            {NAV.map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                end={n.to === "/"}
                className={({ isActive }) =>
                  `group relative px-1 py-2 text-sm font-bold tracking-wide transition-colors duration-300 ${
                    isActive ? "text-gold" : "text-white hover:text-cyan"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{n.label}</span>
                    {/* spark + line, exactly as wide as the label */}
                    <span
                      aria-hidden
                      className={`pointer-events-none absolute inset-x-0 -bottom-1.5 flex items-center justify-center gap-1 transition-all duration-300 ${
                        isActive ? "opacity-100" : "scale-x-50 opacity-0 group-hover:scale-x-100 group-hover:opacity-60"
                      }`}
                    >
                      <span className="h-px flex-1 bg-gradient-to-l from-gold to-transparent" />
                      <Icon name="spark" solid className="h-3 w-3 shrink-0 text-gold motion-safe:animate-pulse" />
                      <span className="h-px flex-1 bg-gradient-to-r from-gold to-transparent" />
                    </span>
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <Link
            to="/contact"
            className="rounded-full bg-gradient-to-br from-gold to-amber px-6 py-2.5 font-display text-sm font-semibold text-ink shadow-[0_3px_0_#b8860b] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_5px_0_#b8860b]"
          >
            Book now
          </Link>
        </div>

        {/* Mobile toggle – sparkle ✦ turns into ✕ */}
        <button
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-nav"
          className={`relative grid h-12 w-12 place-items-center rounded-full border-[1.5px] transition-all duration-300 md:hidden ${
            open ? "border-gold bg-gradient-to-br from-gold to-amber text-ink" : "border-gold/50 bg-gradient-to-br from-purple to-deep text-gold"
          }`}
        >
          <Icon name="spark" solid className={`absolute h-6 w-6 transition-all duration-300 ${open ? "rotate-90 scale-0 opacity-0" : "scale-100 opacity-100 motion-safe:animate-pulse"}`} />
          <Icon name="close" className={`absolute h-5 w-5 transition-all duration-300 ${open ? "scale-100 opacity-100" : "-rotate-90 scale-0 opacity-0"}`} />
        </button>
      </div>

      {/* Mobile navigation */}
      <div
        id="mobile-nav"
        className={`absolute inset-x-0 top-full origin-top overflow-hidden rounded-b-3xl border-b-2 border-gold/60 bg-deep/95 backdrop-blur-xl transition-all duration-500 md:hidden ${
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-3 opacity-0"
        }`}
      >
        <Icon name="spark" solid aria-hidden className="pointer-events-none absolute -right-5 -top-5 h-28 w-28 text-purple/20" />
        <Icon name="wand" aria-hidden className="pointer-events-none absolute -bottom-4 -left-3 h-24 w-24 text-cyan/15" />

        <nav className="relative flex flex-col gap-2 px-5 py-5" aria-label="Mobile">
          {NAV.map((n, i) => (
            <NavLink
              key={n.to}
              to={n.to}
              end={n.to === "/"}
              className={({ isActive }) =>
                `flex items-center justify-between rounded-2xl border px-4 py-3.5 font-bold transition-colors duration-300 hover:bg-white/10 ${
                  isActive ? "border-gold/40 bg-gold/10 text-gold" : "border-white/10 text-white"
                }`
              }
              style={{
                opacity: open ? 1 : 0,
                transform: open ? "translateX(0)" : "translateX(30px)",
                transition: "opacity 350ms ease, transform 350ms ease, background-color 300ms, color 300ms",
                transitionDelay: open ? `${i * 70}ms` : "0ms",
              }}
            >
              {({ isActive }) => (
                <>
                  <span>{n.label}</span>
                  {isActive && <Icon name="spark" solid className="h-4 w-4 text-gold motion-safe:animate-pulse" />}
                </>
              )}
            </NavLink>
          ))}

          <Link
            to="/contact"
            className="mt-2 rounded-full bg-gradient-to-br from-gold to-amber px-5 py-3 text-center font-display text-sm font-bold text-ink shadow-[0_3px_0_#b8860b]"
            style={{
              opacity: open ? 1 : 0,
              transform: open ? "translateX(0)" : "translateX(30px)",
              transition: "opacity 350ms ease, transform 350ms ease",
              transitionDelay: open ? `${NAV.length * 70}ms` : "0ms",
            }}
          >
            Book now
          </Link>
        </nav>
      </div>
    </header>
  );
}