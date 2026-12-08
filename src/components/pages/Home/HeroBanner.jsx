import { NavLink } from "react-router-dom";
import magicianImage from "../../../assets/magician.png";

const HeroBanner = () => {
  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-br from-white via-[#F9F5FF] to-[#EFFBFF] text-[#1B1035]">

      {/* Animated Background Gradients */}
      <div className="pointer-events-none absolute -left-40 top-10 h-96 w-96 animate-pulse rounded-full bg-purple-300/30 blur-[120px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 animate-pulse rounded-full bg-cyan-300/30 blur-[120px] [animation-delay:1s]" />

      <div className="pointer-events-none absolute right-[35%] top-20 h-64 w-64 animate-pulse rounded-full bg-yellow-200/40 blur-[100px] [animation-delay:2s]" />

      {/* Additional Gradient Glow */}
      <div className="pointer-events-none absolute bottom-[15%] left-[35%] h-56 w-56 animate-pulse rounded-full bg-pink-200/30 blur-[100px] [animation-delay:1.5s]" />

      {/* Top Gradient Border */}
      <div className="absolute left-0 top-0 h-[3px] w-full bg-gradient-to-r from-[#A855F7] via-[#FFD43B] to-[#67E8F9]" />

      {/* Main Container */}
      <div className="relative mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-14 px-5 py-20 sm:px-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-12 lg:px-12 lg:py-20 xl:gap-20">

        {/* LEFT CONTENT */}
        <div className="relative z-10">

          {/* Eyebrow */}
          <div className="mb-7 flex items-center gap-3">
            <span className="h-[2px] w-10 bg-gradient-to-r from-[#A855F7] to-[#FFD43B]" />

            <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#8B6A00] sm:text-xs">
              Magic • Entertainment • Celebration
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="max-w-[680px] text-4xl font-extrabold leading-[1.15] tracking-tight text-[#1B1035] sm:text-5xl lg:text-[56px] xl:text-[64px]">

            Silly Kevo Events

            <span className="mt-2 block">
              Makes Your Events
            </span>

            <span className="mt-2 block bg-gradient-to-r from-[#D99B00] via-[#F5B800] via-[#A855F7] to-[#0891B2] bg-clip-text text-transparent">
              Special!
            </span>

          </h1>

          {/* Subheading */}
          <h2 className="mt-7 max-w-[560px] bg-gradient-to-r from-[#0891B2] to-[#A855F7] bg-clip-text text-xl font-bold leading-snug text-transparent sm:text-2xl">
            Bringing Magic, Wonder & Unforgettable Moments to Every Celebration.
          </h2>

          {/* Description */}
          <p className="mt-5 max-w-[540px] text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
            Make your special occasions extraordinary with amazing magical
            entertainment and unforgettable experiences. Let's create
            moments your guests will remember forever.
          </p>

          {/* CTA */}
          <div className="mt-9 flex flex-wrap items-center gap-5">

            <NavLink
              to="/contact"
              className="group relative inline-flex overflow-hidden items-center gap-4 rounded-lg bg-gradient-to-r from-[#FFD43B] via-[#F5B800] to-[#F59E0B] px-7 py-4 text-xs font-extrabold uppercase tracking-[0.15em] text-[#1B1035] shadow-[0_8px_25px_rgba(255,212,59,0.25)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_35px_rgba(245,174,32,0.40)]"
            >

              {/* Button Shine */}
              <span className="absolute inset-0 -translate-x-full skew-x-12 bg-gradient-to-r from-transparent via-white/50 to-transparent transition-transform duration-700 group-hover:translate-x-full" />

              <span className="relative">
                Request a Quote
              </span>

              <svg
                className="relative h-5 w-5 transition-transform duration-300 group-hover:translate-x-2"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 12h14m-6-6 6 6-6 6"
                />
              </svg>

            </NavLink>

            <span className="flex items-center gap-2 text-xs font-semibold text-slate-500">

              <span className="h-2 w-2 animate-pulse rounded-full bg-[#0891B2]" />

              Let's Make Your Event Magical

            </span>

          </div>

          {/* Bottom Highlights */}
          <div className="mt-11 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-purple-100 pt-7">

            <div className="flex items-center gap-2">
              <span className="bg-gradient-to-r from-[#F59E0B] to-[#A855F7] bg-clip-text text-xl text-transparent">
                ✦
              </span>

              <span className="text-xs font-medium text-slate-600">
                Memorable Experiences
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="bg-gradient-to-r from-[#0891B2] to-[#A855F7] bg-clip-text text-xl text-transparent">
                ✦
              </span>

              <span className="text-xs font-medium text-slate-600">
                Magical Entertainment
              </span>
            </div>

          </div>

        </div>

        {/* RIGHT IMAGE SECTION */}
        <div className="relative mx-auto w-full max-w-[420px] lg:ml-auto">

          {/* Animated Outer Glow */}
          <div className="absolute -inset-5 animate-pulse rounded-[35px] bg-gradient-to-br from-[#A855F7]/20 via-[#FFD43B]/20 to-[#67E8F9]/30 blur-2xl" />

          {/* Top Decorative Frame */}
          <div className="absolute -left-4 -top-4 h-24 w-24 border-l-2 border-t-2 border-[#A855F7]/70 sm:-left-5 sm:-top-5" />

          {/* Bottom Decorative Frame */}
          <div className="absolute -bottom-4 -right-4 h-24 w-24 border-b-2 border-r-2 border-[#FFD43B] sm:-bottom-5 sm:-right-5" />

          {/* Image Wrapper */}
          <div className="group relative overflow-hidden border border-white bg-white p-2 shadow-[0_15px_50px_rgba(27,16,53,0.12)]">

            <div className="relative aspect-[4/5] overflow-hidden">

              <img
                src={magicianImage}
                alt="Silly Kevo Events Magician"
                className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />

              {/* Image Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#1B1035]/25 via-transparent to-[#A855F7]/10" />

              {/* Left Image Accent */}
              <div className="absolute left-0 top-0 h-full w-[3px] bg-gradient-to-b from-[#FFD43B] via-[#A855F7] to-[#67E8F9]" />

            </div>

          </div>

          {/* Floating Magic Icon */}
          <div className="absolute -right-4 top-10 flex h-12 w-12 animate-bounce items-center justify-center rounded-full border border-purple-200 bg-gradient-to-br from-white to-purple-50 text-xl shadow-lg sm:-right-6">
            ✨
          </div>

          {/* Floating Golden Circle */}
          <div className="absolute -bottom-5 left-10 h-4 w-4 animate-pulse rounded-full bg-gradient-to-r from-[#FFD43B] to-[#F59E0B] shadow-[0_0_20px_rgba(255,212,59,0.6)]" />

          {/* Floating Cyan Circle */}
          <div className="absolute -left-5 top-1/2 h-3 w-3 animate-pulse rounded-full bg-[#67E8F9] shadow-[0_0_20px_rgba(103,232,249,0.7)]" />

        </div>

      </div>

      {/* Bottom Gradient Border */}
      <div className="h-[3px] w-full bg-gradient-to-r from-transparent via-[#A855F7]/50 to-[#67E8F9]/50" />

    </section>
  );
};

export default HeroBanner;