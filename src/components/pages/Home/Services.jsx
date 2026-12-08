import { NavLink } from "react-router-dom";

import {
  MagicWand,
  Balloon,
  Palette,
  PaintBrush,
  SmileyWink,
  ArrowRight,
  Sparkle,
} from "@phosphor-icons/react";

const services = [
  {
    id: 1,
    title: "We Offer Magicians",
    icon: MagicWand,
    description:
      "For Children's Birthday Parties you may want to book Kevo the Magic Klown who is perfect for children aged 3-7 yrs old. A high-energy show along with an animated Klown is sure to be a hit with the youngsters! We...",
    color: "#FFD43B",
    bg: "bg-[#FFD43B]/10",
  },
  {
    id: 2,
    title: "Balloon Artists",
    icon: Balloon,
    description:
      'We offer skilled Balloon Artists or Balloon Twisters as they are sometimes called. This can make any event "pop" as they say! Kids and Adults alike love having their own balloon creation made right in front of them. We do...',
    color: "#C084FC",
    bg: "bg-purple-400/10",
  },
  {
    id: 3,
    title: "Facepainters",
    icon: PaintBrush,
    description:
      "We offer Facepainters to any event when you want to have something special. Using only hypo-allergenic industry standard water-based paints we offer a gentle, smooth and friendly face free product that will delight kids of all ages! From Spiderman, Butterflies,...",
    color: "#67E8F9",
    bg: "bg-cyan-400/10",
  },
  {
    id: 4,
    title: "Strolling Close-Up Magic",
    icon: MagicWand,
    description:
      "We offer Strolling Close-Up Magic for any event where guests are talking and hanging out such as cocktail parties and where they interact in a more casual manner of small groups. As the Walk-Around Magician goes from table to table...",
    color: "#C084FC",
    bg: "bg-purple-400/10",
  },
  {
    id: 5,
    title: "Visual Storytellers",
    icon: Palette,
    description:
      "We offer Visual Storytelling to many events such as Birthday Parties, Children's Parties, Libraries, Daycares, Schools, and Churches. We tell our stories through the medium of Large Balloons combining the visual of Magic effects that create a unique Balloon Magic...",
    color: "#FFD43B",
    bg: "bg-[#FFD43B]/10",
  },
  {
    id: 6,
    title: "Clowns and Caricature Artists",
    icon: SmileyWink,
    description:
      "We offer Clowns for Children's Parties or any special event such as circus themed events at companies, picnics, libraries, schools, or daycares. Kevo the Klown has been performing and entertaining kids of all ages for over 25 years! His zany...",
    color: "#67E8F9",
    bg: "bg-cyan-400/10",
  },
];

const Services = () => {
  return (
    <section className="relative isolate overflow-hidden bg-[#1B1035] py-20 sm:py-24 lg:py-28">

      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-purple-600/20 blur-[120px]" />

      <div className="pointer-events-none absolute -right-40 bottom-10 h-80 w-80 rounded-full bg-cyan-500/10 blur-[120px]" />

      <div className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-500/10 blur-[130px]" />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">

        {/* Section Heading */}
        <div className="services-heading mx-auto mb-16 max-w-2xl text-center">

          <div className="mb-4 flex items-center justify-center gap-3">

            <span className="h-[2px] w-8 bg-[#FFD43B]" />

            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#FFD43B]">
              Our Services
            </span>

            <Sparkle
              size={17}
              weight="fill"
              className="text-[#A855F7]"
            />

          </div>

          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">

            What We{" "}
            <span className="bg-gradient-to-r from-[#FFD43B] via-[#C084FC] to-[#67E8F9] bg-clip-text text-transparent">
              Offer
            </span>

          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/60 sm:text-base">
            From magical entertainment to creative performances, we bring
            excitement, fun and unforgettable experiences to every celebration.
          </p>

        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">

          {services.map((service, index) => {

            const Icon = service.icon;

            return (
              <div
                key={service.id}
                className="service-card group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#261943] p-7 shadow-[0_8px_35px_rgba(0,0,0,0.15)] transition-all duration-500 hover:-translate-y-3 hover:border-purple-400/50 hover:bg-[#2D1D4D] hover:shadow-[0_20px_45px_rgba(168,85,247,0.15)] sm:p-8"
                style={{
                  animationDelay: `${index * 120}ms`,
                }}
              >

                {/* Top Accent */}
                <div
                  className="absolute left-0 top-0 h-1 w-full transition-all duration-500 group-hover:h-1.5"
                  style={{
                    background: `linear-gradient(90deg, ${service.color}, #A855F7, #67E8F9)`,
                  }}
                />

                {/* Icon */}
                <div className="relative flex justify-center">

                  <div
                    className={`relative flex h-20 w-20 items-center justify-center rounded-2xl ${service.bg} ring-1 ring-white/5 transition-all duration-500 group-hover:scale-110 group-hover:rotate-6`}
                  >

                    <Icon
                      size={43}
                      weight="duotone"
                      style={{ color: service.color }}
                      className="transition-transform duration-500 group-hover:scale-110"
                    />

                    {/* Decorative Sparkle */}
                    <Sparkle
                      size={15}
                      weight="fill"
                      className="absolute -right-2 -top-2 text-[#FFD43B] opacity-0 transition-all duration-500 group-hover:rotate-45 group-hover:opacity-100"
                    />

                  </div>

                </div>

                {/* Title */}
                <h3 className="mt-7 text-center text-lg font-bold text-white transition-colors duration-300 group-hover:text-[#FFD43B]">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="mt-4 flex-grow text-center text-sm leading-7 text-white/60 transition-colors duration-300 group-hover:text-white/80">
                  {service.description}
                </p>

                {/* Read More */}
                <div className="mt-7 flex justify-center">

                  <NavLink
                    to="/services"
                    className="group/btn inline-flex items-center gap-3 rounded-full border border-purple-400/30 bg-[#321D55] px-7 py-3 text-xs font-bold uppercase tracking-wider text-white transition-all duration-300 hover:border-[#FFD43B] hover:bg-gradient-to-r hover:from-[#FFD43B] hover:to-[#F5AE20] hover:text-[#1B1035] hover:shadow-[0_8px_25px_rgba(255,212,59,0.2)]"
                  >

                    Read More

                    <ArrowRight
                      size={16}
                      weight="bold"
                      className="transition-transform duration-300 group-hover/btn:translate-x-1.5"
                    />

                  </NavLink>

                </div>

                {/* Bottom Glow Decoration */}
                <div
                  className="pointer-events-none absolute -bottom-12 -right-12 h-32 w-32 rounded-full opacity-0 blur-3xl transition-all duration-700 group-hover:scale-150 group-hover:opacity-30"
                  style={{ backgroundColor: service.color }}
                />

              </div>
            );
          })}

        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">

          <p className="mb-5 text-sm text-white/60">
            Planning something special? Let's make it magical!
          </p>

          <NavLink
            to="/contact"
            className="group inline-flex items-center gap-3 rounded-lg bg-gradient-to-r from-[#FFD43B] to-[#F5AE20] px-8 py-4 text-sm font-bold text-[#1B1035] shadow-[0_8px_25px_rgba(255,212,59,0.15)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_35px_rgba(255,212,59,0.3)]"
          >

            Plan Your Event

            <ArrowRight
              size={19}
              weight="bold"
              className="transition-transform duration-300 group-hover:translate-x-1.5"
            />

          </NavLink>

        </div>

      </div>

    </section>
  );
};

export default Services;