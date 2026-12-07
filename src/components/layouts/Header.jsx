import { useState } from "react";
import { NavLink } from "react-router-dom";
import logo from "../../assets/sillykevo.png";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Portfolio", path: "/portfolio" },
    { name: "Testimonial", path: "/testimonial" },
    { name: "Contact", path: "/contact" },
  ];

  const linkClass = ({ isActive }) =>
    `relative text-sm lg:text-[15px] font-semibold tracking-wide transition-all duration-300
    ${
      isActive
        ? "text-[#FFD43B]"
        : "text-white/85 hover:text-[#FFD43B]"
    }
    after:absolute after:left-0 after:-bottom-2 after:h-[2px]
    after:bg-[#FFD43B] after:transition-all after:duration-300
    ${
      isActive
        ? "after:w-full"
        : "after:w-0 hover:after:w-full"
    }`;

  return (
    <header className="sticky top-0 z-50 w-full bg-[#1B1035] shadow-[0_4px_25px_rgba(0,0,0,0.25)]">

      {/* Top Gradient Border */}
      <div className="h-[3px] w-full bg-gradient-to-r from-[#A855F7] via-[#FFD43B] to-[#67E8F9]" />

      <nav className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-3 sm:px-8 lg:px-12">

        {/* Logo */}
        <NavLink
          to="/"
          onClick={() => setIsOpen(false)}
          className="relative z-50 flex shrink-0 items-center"
        >
          <img
            src={logo}
            alt="Silly Kevo"
            className="h-[72px] w-auto object-contain sm:h-[82px]"
          />
        </NavLink>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-7 lg:flex xl:gap-9">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={linkClass}
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden lg:block">
          <NavLink
            to="/contact"
            className="rounded-full bg-gradient-to-r from-[#FFD43B] to-[#F59E0B] px-6 py-3 text-sm font-bold text-[#26143F] shadow-[0_4px_20px_rgba(255,212,59,0.2)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_6px_25px_rgba(255,212,59,0.4)]"
          >
            Let's Talk ✨
          </NavLink>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          className="relative z-50 flex h-11 w-11 items-center justify-center rounded-xl border border-[#A855F7]/40 bg-[#321D55] text-[#FFD43B] transition-all duration-300 hover:bg-[#43256D] lg:hidden"
        >
          {isOpen ? (
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 6l12 12M18 6L6 18"
              />
            </svg>
          ) : (
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 7h16M4 12h16M4 17h16"
              />
            </svg>
          )}
        </button>

        {/* Mobile Navigation */}
        <div
          className={`absolute left-0 top-full w-full overflow-hidden border-t border-[#A855F7]/20 bg-[#1B1035] shadow-xl transition-all duration-300 ease-in-out lg:hidden ${
            isOpen
              ? "visible max-h-[500px] opacity-100"
              : "invisible max-h-0 opacity-0"
          }`}
        >
          <div className="flex flex-col px-6 py-5">

            {navLinks.map((link, index) => (
              <NavLink
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `border-b border-white/10 py-4 text-[15px] font-semibold transition-all duration-300 ${
                    isActive
                      ? "pl-3 text-[#FFD43B]"
                      : "text-white/85 hover:pl-3 hover:text-[#FFD43B]"
                  }`
                }
                style={{
                  transitionDelay: isOpen
                    ? `${index * 40}ms`
                    : "0ms",
                }}
              >
                {link.name}
              </NavLink>
            ))}

            <NavLink
              to="/contact"
              onClick={() => setIsOpen(false)}
              className="mt-5 rounded-full bg-gradient-to-r from-[#FFD43B] to-[#F59E0B] px-6 py-3.5 text-center text-sm font-bold text-[#26143F] transition-all duration-300 hover:shadow-lg hover:shadow-yellow-400/20"
            >
              Let's Talk ✨
            </NavLink>

          </div>
        </div>

      </nav>
    </header>
  );
};

export default Header;