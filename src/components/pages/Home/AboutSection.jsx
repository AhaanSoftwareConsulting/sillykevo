import { NavLink } from "react-router-dom";

import {
  ArrowRight,
  Sparkle,
  MagicWand,
  Star,
} from "@phosphor-icons/react";

// Replace with your actual magician image
import kevoImage from "../../../assets/magician.png";

const AboutSection = () => {
  return (
    <section className="relative isolate overflow-hidden bg-white py-20 sm:py-24 lg:py-28">

      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-purple-200/30 blur-[120px]" />

      <div className="pointer-events-none absolute -right-40 bottom-10 h-80 w-80 rounded-full bg-cyan-200/30 blur-[120px]" />

      <div className="pointer-events-none absolute right-1/3 top-10 h-40 w-40 rounded-full bg-yellow-100/40 blur-[80px]" />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">

          {/* ================= LEFT IMAGE ================= */}

          <div className="about-image relative mx-auto w-full max-w-[540px] lg:mx-0">

            {/* Decorative Border */}
            <div className="absolute -left-3 -top-3 h-full w-full rounded-2xl border-2 border-[#A855F7]/30 sm:-left-5 sm:-top-5" />

            <div className="absolute -bottom-4 -right-4 h-28 w-28 rounded-full bg-[#FFD43B]/30 blur-2xl" />

            {/* Image Container */}
            <div className="group relative overflow-hidden rounded-2xl border-4 border-white bg-purple-50 shadow-[0_20px_60px_rgba(27,16,53,0.15)]">

              <img
                src={kevoImage}
                alt="Silly Kevo - Professional Magician and Entertainer"
                className="h-[320px] w-full object-cover object-center transition-transform duration-700 group-hover:scale-105 sm:h-[420px] lg:h-[470px]"
              />

              {/* Image Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#1B1035]/50 via-transparent to-transparent opacity-60" />

              {/* Image Bottom Label */}
              <div className="absolute bottom-5 left-5 flex items-center gap-3 rounded-xl border border-white/20 bg-[#1B1035]/70 px-4 py-3 backdrop-blur-md sm:bottom-7 sm:left-7">

                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#FFD43B] text-[#1B1035]">

                  <MagicWand size={23} weight="duotone" />

                </div>

                <div>
                  <p className="text-sm font-bold text-white">
                    Silly Kevo
                  </p>

                  <p className="text-[11px] text-white/70">
                    Magician & Entertainer
                  </p>
                </div>

              </div>

            </div>

            {/* Floating Sparkle */}
            <div className="absolute -right-5 top-10 flex h-14 w-14 animate-bounce items-center justify-center rounded-full bg-gradient-to-br from-[#FFD43B] to-[#F5AE20] text-[#1B1035] shadow-lg sm:-right-7 sm:h-16 sm:w-16">

              <Sparkle size={29} weight="fill" />

            </div>

            {/* Small Decorative Star */}
            <Star
              size={27}
              weight="fill"
              className="absolute -bottom-8 left-10 animate-pulse text-[#A855F7]"
            />

            {/* Experience Badge */}
            <div className="absolute -left-2 top-8 rounded-lg border border-white/30 bg-white px-4 py-3 shadow-xl sm:-left-8">

              <div className="flex items-center gap-2">

                <Sparkle
                  size={18}
                  weight="fill"
                  className="text-[#F5B800]"
                />

                <span className="text-xs font-bold text-[#1B1035]">
                  Making Magic Happen
                </span>

              </div>

            </div>

          </div>


          {/* ================= RIGHT CONTENT ================= */}

          <div className="about-content">

            {/* Section Label */}
            <div className="mb-5 flex items-center gap-3">

              <span className="h-[2px] w-9 bg-[#FFD43B]" />

              <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#8B5CF6]">
                Biography
              </span>

              <Sparkle
                size={17}
                weight="fill"
                className="text-[#FFD43B]"
              />

            </div>

            {/* Heading */}
            <h2 className="text-4xl font-extrabold leading-tight tracking-tight text-[#1B1035] sm:text-5xl lg:text-[58px]">

              Who We{" "}

              <span className="relative inline-block">

                <span className="bg-gradient-to-r from-[#A855F7] via-[#8B5CF6] to-[#0891B2] bg-clip-text text-transparent">
                  Are
                </span>

                <span className="absolute -bottom-2 left-0 h-1 w-2/3 rounded-full bg-[#FFD43B]" />

              </span>

            </h2>

            {/* Subheading */}
            <h3 className="mt-8 max-w-lg text-xl font-semibold leading-relaxed text-[#1B1035] sm:text-2xl">

              Bringing Magic, Laughter & Unforgettable Memories to Every Celebration.

            </h3>

            {/* Description */}
            <p className="mt-5 text-sm leading-8 text-slate-500 sm:text-base">

              Silly Kevo, aka Kevin Emerson, started out in the entertainment
              field at a very young age. In the 5th grade and only 10 years
              old, he witnessed a magician present a magic show at his school
              assembly. Intrigued and fascinated by the magic being presented,
              he heard the magician say something at the end of his show that
              would forever change his life.

            </p>

            <p className="mt-4 text-sm leading-8 text-slate-500 sm:text-base">

              Since then, his passion for magic and entertainment has grown
              into a journey of creating wonderful experiences, bringing
              smiles and making every celebration truly special.

            </p>


            {/* Highlights */}
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">

              <div className="flex items-center gap-3 rounded-xl border border-purple-100 bg-purple-50/70 p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#A855F7] text-white">

                  <MagicWand size={23} weight="duotone" />

                </div>

                <div>
                  <h4 className="text-sm font-bold text-[#1B1035]">
                    Magical Entertainment
                  </h4>

                  <p className="mt-1 text-xs text-slate-500">
                    Unique magical experiences
                  </p>
                </div>

              </div>


              <div className="flex items-center gap-3 rounded-xl border border-yellow-100 bg-yellow-50/70 p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFD43B] text-[#1B1035]">

                  <Star size={23} weight="fill" />

                </div>

                <div>
                  <h4 className="text-sm font-bold text-[#1B1035]">
                    Unforgettable Moments
                  </h4>

                  <p className="mt-1 text-xs text-slate-500">
                    Memories that last forever
                  </p>
                </div>

              </div>

            </div>


            {/* CTA */}
            <div className="mt-9 flex flex-wrap items-center gap-5">

              <NavLink
                to="/about"
                className="group inline-flex items-center gap-4 rounded-lg bg-gradient-to-r from-[#FFD43B] to-[#F5AE20] px-8 py-4 text-sm font-bold text-[#1B1035] shadow-[0_8px_25px_rgba(255,212,59,0.2)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(255,212,59,0.35)]"
              >

                See More

                <ArrowRight
                  size={19}
                  weight="bold"
                  className="transition-transform duration-300 group-hover:translate-x-2"
                />

              </NavLink>

              <div className="flex items-center gap-2">

                <span className="h-2 w-2 animate-pulse rounded-full bg-[#0891B2]" />

                <span className="text-xs font-medium text-slate-500">
                  Let's Make Your Event Magical
                </span>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default AboutSection;