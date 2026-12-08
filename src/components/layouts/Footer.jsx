
import { NavLink } from "react-router-dom";
import logo from "../../assets/sillykevo.png";

const Footer = () => {
  const siteMap = [
    { name: "Balloon Décor", path: "/services" },
    { name: "Services", path: "/services" },
    { name: "Gallery", path: "/portfolio" },
    { name: "News", path: "/news" },
    { name: "About Us", path: "/about" },
    { name: "Contact Us", path: "/contact" },
  ];

  return (
    <footer className="relative overflow-hidden bg-[#1B1035] text-white"> 

      {/* Top Gradient Border */}
      <div className="h-[3px] w-full bg-gradient-to-r from-[#A855F7] via-[#FFD43B] to-[#67E8F9]" />

      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">

        {/* Main Footer */}
        <div className="grid grid-cols-1 gap-12 py-14 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.3fr] lg:gap-10 lg:py-16">

          {/* Brand Section */}
          <div>
            <NavLink to="/" className="inline-flex">
              <img
                src={logo}
                alt="Silly Kevo Events"
                className="h-[85px] w-auto object-contain"
              />
            </NavLink>

            <h3 className="mt-7 text-2xl font-bold">
              Stay in touch
              <span className="ml-2 text-[#FFD43B]">✦</span>
            </h3>

            <p className="mt-3 max-w-[260px] text-sm leading-7 text-white/60">
              Let's make every celebration magical and unforgettable!
            </p>

            {/* Facebook */}
            <div className="mt-6">
              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white/70 transition-all duration-300 hover:-translate-y-1 hover:border-[#FFD43B] hover:bg-[#FFD43B] hover:text-[#1B1035]"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-5 w-5"
                >
                  <path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.2V10H7.7v3h2.7v8h3.1Z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Site Map */}
          <div>
            <h3 className="mb-7 text-lg font-bold">
              Site Map
              <span className="ml-2 text-[#FFD43B]">✦</span>
            </h3>

            <ul className="space-y-4">
              {siteMap.map((item) => (
                <li key={item.name}>
                  <NavLink
                    to={item.path}
                    className="group flex w-fit items-center gap-2 text-sm text-white/60 transition-all duration-300 hover:translate-x-1 hover:text-[#FFD43B]"
                  >
                    <span className="text-[#67E8F9] opacity-0 transition-opacity group-hover:opacity-100">
                      →
                    </span>
                    {item.name}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-7 text-lg font-bold">
              Quick Links
              <span className="ml-2 text-[#FFD43B]">✦</span>
            </h3>

            <ul className="space-y-4">
              <li>
                <a
                  href="#privacy"
                  className="group flex w-fit items-center gap-2 text-sm text-white/60 transition-all duration-300 hover:translate-x-1 hover:text-[#FFD43B]"
                >
                  <span className="text-[#67E8F9] opacity-0 transition-opacity group-hover:opacity-100">
                    →
                  </span>
                  Privacy & Policy
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-7 text-lg font-bold">
              Contact
              <span className="ml-2 text-[#FFD43B]">✦</span>
            </h3>

            <div className="space-y-5">

              {/* Phone */}
              <a
                href="tel:+19132020806"
                className="group flex items-center gap-3 text-sm text-white/60 transition-colors hover:text-[#FFD43B]"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFD43B]/10 text-[#FFD43B] transition-all group-hover:bg-[#FFD43B] group-hover:text-[#1B1035]">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    className="h-5 w-5"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2Z"
                    />
                  </svg>
                </span>
                <span>(913) 202-0806</span>
              </a>

              {/* Email */}
              <a
                href="mailto:sillykevo@yahoo.com"
                className="group flex items-center gap-3 text-sm text-white/60 transition-colors hover:text-[#FFD43B]"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#A855F7]/15 text-[#C084FC] transition-all group-hover:bg-[#FFD43B] group-hover:text-[#1B1035]">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    className="h-5 w-5"
                  >
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="m3 7 9 6 9-6" />
                  </svg>
                </span>
                <span className="break-all">sillykevo@yahoo.com</span>
              </a>

              {/* Location */}
              <div className="flex items-center gap-3 text-sm text-white/60">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#67E8F9]/10 text-[#67E8F9]">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    className="h-5 w-5"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"
                    />
                    <circle cx="12" cy="10" r="2.5" />
                  </svg>
                </span>
                <span>Overland Park, KS</span>
              </div>

            </div>
          </div>

        </div>

        {/* Bottom Section */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-6 text-center sm:flex-row sm:text-left">

          <p className="text-xs text-white/50 sm:text-sm">
            © Copyright {new Date().getFullYear()}{" "}
            <span className="font-semibold text-[#FFD43B]">
              Silly Kevo Events.
            </span>{" "}
            All Rights Reserved.
          </p>

          <p className="text-xs text-white/50 sm:text-sm">
            Made with <span className="text-[#FFD43B]">♥</span> for magical celebrations
            <span className="ml-1 text-[#67E8F9]">✦</span>
          </p>

        </div>

      </div>
    </footer>
  );
};

export default Footer;
