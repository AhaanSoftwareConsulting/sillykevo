import { NavLink } from "react-router-dom";

import {
  ArrowRight,
  Sparkle,
  Star,
  MagicWand,
  Heart,
  UsersThree,
} from "@phosphor-icons/react";

const experiences = [
  {
    id: "01",
    category: "Premium Entertainment",
    title: "Corporate Events",
    description:
      "Sophisticated magic and mentalism built for unforgettable events.",
    backDescription:
      "Make your corporate gatherings extraordinary with interactive magic, mind-reading performances and professional entertainment that connects with your audience.",
    image:
      "https://images.squarespace-cdn.com/content/v1/63489cfd63cb8138b9cea9a2/7260a8ec-8256-42fc-afe2-3e7ae2c42d2e/CalebWiles%2B-%2BChicago%2BMusic%2BLounge%2B2025.webp",
    icon: UsersThree,
    button: "Explore Corporate Magic",
    color: "#A855F7",
  },
  {
    id: "02",
    category: "Your Unforgettable Day",
    title: "Wedding Magic",
    description:
      "Create extraordinary moments your guests will talk about for years.",
    backDescription:
      "Add a magical touch to your special day with amazing close-up magic, interactive entertainment and unforgettable experiences for your wedding guests.",
    image:
      "https://cdn.wedissimo.com/2025/08/second-copy-800x534.jpg",
    icon: Heart,
    button: "Explore Wedding Magic",
    color: "#0891B2",
  },
  {
    id: "03",
    category: "Private Celebrations",
    title: "Family Events",
    description:
      "Interactive magic designed to bring everyone together.",
    backDescription:
      "From children's birthday parties to family celebrations, enjoy magical performances, hilarious entertainment and wonderful memories for every generation.",
    image:
      "https://kinderzauberer-magic-peter.de/media/images/magic-peter-auf-kindergeburtstag-3.png",
    icon: MagicWand,
    button: "Explore Family Magic",
    color: "#F5B800",
  },
];

const Experience = () => {
  return (
    <section className="relative isolate overflow-hidden bg-white py-20 sm:py-24 lg:py-28">

      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-purple-200/30 blur-[120px]" />

      <div className="pointer-events-none absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-cyan-200/30 blur-[120px]" />

      <div className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-yellow-100/40 blur-[120px]" />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">

        {/* Section Heading */}
        <div className="mx-auto mb-14 max-w-3xl text-center sm:mb-16">

          <div className="mb-5 flex items-center justify-center gap-3">

            <span className="h-[2px] w-8 bg-[#FFD43B]" />

            <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#8B5CF6]">
              Magic For Every Occasion
            </span>

            <Sparkle
              size={17}
              weight="fill"
              className="text-[#FFD43B]"
            />

          </div>

          <h2 className="text-4xl font-extrabold tracking-tight text-[#1B1035] sm:text-5xl lg:text-6xl">

            Choose Your{" "}

            <span className="bg-gradient-to-r from-[#A855F7] via-[#8B5CF6] to-[#0891B2] bg-clip-text text-transparent">
              Experience
            </span>

          </h2>

          <div className="mx-auto mt-7 h-[3px] w-16 rounded-full bg-gradient-to-r from-[#FFD43B] to-[#A855F7]" />

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base sm:leading-8">

            From intimate celebrations to unforgettable family gatherings
            and high-end corporate events, every performance is tailored
            to the people in the room.

          </p>

        </div>

        {/* Experience Cards */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">

          {experiences.map((item, index) => {

            const Icon = item.icon;

            return (

              <div
                key={item.id}
                tabIndex={0}
                className="experience-card group relative h-[490px] w-full cursor-pointer outline-none"
                style={{
                  perspective: "1200px",
                  animationDelay: `${index * 150}ms`,
                }}
              >

                {/* Flip Inner */}
                <div className="experience-card-inner relative h-full w-full rounded-2xl transition-transform duration-700 ease-in-out group-hover:[transform:rotateY(180deg)] group-focus:[transform:rotateY(180deg)]">

                  {/* ================= FRONT ================= */}

                  <div
                    className="absolute inset-0 overflow-hidden rounded-2xl border border-slate-200 bg-[#1B1035] shadow-[0_15px_40px_rgba(27,16,53,0.12)] [backface-visibility:hidden]"
                  >

                    {/* Background Image */}
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-110"
                    />

                    {/* Image Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#130A25] via-[#1B1035]/55 to-[#1B1035]/10" />

                    {/* Top Accent */}
                    <div
                      className="absolute left-0 top-0 h-1 w-full"
                      style={{ backgroundColor: item.color }}
                    />

                    {/* Card Number */}
                    <span className="absolute right-6 top-6 text-xs font-semibold tracking-[0.2em] text-white/80">
                      {item.id}
                    </span>

                    {/* Floating Icon */}
                    <div className="absolute right-6 top-14 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#1B1035]/50 text-[#FFD43B] backdrop-blur-md transition-all duration-500 group-hover:rotate-12 group-hover:scale-110">

                      <Sparkle
                        size={22}
                        weight="fill"
                      />

                    </div>

                    {/* Front Content */}
                    <div className="absolute inset-x-0 bottom-0 flex flex-col items-center px-6 pb-9 text-center sm:px-7">

                      {/* Category */}
                      <span className="mb-4 text-[10px] font-bold uppercase tracking-[0.25em] text-[#FFD43B]">

                        {item.category}

                      </span>

                      {/* Title */}
                      <h3 className="max-w-sm text-4xl font-medium leading-[1.1] tracking-tight text-white sm:text-5xl">

                        {item.title}

                      </h3>

                      {/* Description */}
                      <p className="mt-5 max-w-xs text-sm leading-7 text-white/80">

                        {item.description}

                      </p>

                      {/* Button */}
                      <div className="mt-7 inline-flex items-center gap-5 bg-gradient-to-r from-[#FFD43B] to-[#F5AE20] px-7 py-4 text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#1B1035] shadow-lg transition-all duration-300 group-hover:shadow-[0_8px_30px_rgba(255,212,59,0.3)]">

                        <span>
                          Explore Experience
                        </span>

                        <ArrowRight
                          size={18}
                          weight="bold"
                        />

                      </div>

                      {/* Flip Hint */}
                      <span className="mt-4 text-[10px] uppercase tracking-[0.2em] text-white/60">

                        Hover to discover

                      </span>

                    </div>

                  </div>


                  {/* ================= BACK ================= */}

                  <div
                    className="absolute inset-0 flex flex-col items-center justify-center overflow-hidden rounded-2xl border border-purple-200 bg-gradient-to-br from-[#1B1035] via-[#29174B] to-[#41216D] px-7 text-center shadow-[0_15px_40px_rgba(27,16,53,0.18)] [backface-visibility:hidden] [transform:rotateY(180deg)] sm:px-9"
                  >

                    {/* Decorative Background */}
                    <div
                      className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full opacity-20 blur-3xl"
                      style={{ backgroundColor: item.color }}
                    />

                    <div className="pointer-events-none absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-purple-400/20 blur-3xl" />

                    {/* Decorative Border */}
                    <div className="absolute inset-4 rounded-xl border border-white/10" />

                    {/* Icon */}
                    <div
                      className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-white/20 bg-white/10 shadow-xl backdrop-blur-md"
                    >

                      <Icon
                        size={42}
                        weight="duotone"
                        style={{ color: item.color }}
                      />

                    </div>

                    {/* Category */}
                    <span className="relative mt-8 text-[10px] font-bold uppercase tracking-[0.3em] text-[#FFD43B]">

                      {item.category}

                    </span>

                    {/* Title */}
                    <h3 className="relative mt-4 text-3xl font-bold text-white sm:text-4xl">

                      {item.title}

                    </h3>

                    {/* Divider */}
                    <div className="relative my-5 h-[2px] w-12 bg-gradient-to-r from-[#FFD43B] to-[#A855F7]" />

                    {/* Description */}
                    <p className="relative max-w-sm text-sm leading-7 text-white/75">

                      {item.backDescription}

                    </p>

                    {/* CTA */}
                    <NavLink
                      to="/contact"
                      className="group/btn relative mt-8 inline-flex items-center gap-4 rounded-lg bg-gradient-to-r from-[#FFD43B] to-[#F5AE20] px-7 py-4 text-xs font-extrabold uppercase tracking-wider text-[#1B1035] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(255,212,59,0.3)]"
                    >

                      {item.button}

                      <ArrowRight
                        size={17}
                        weight="bold"
                        className="transition-transform duration-300 group-hover/btn:translate-x-1"
                      />

                    </NavLink>

                    {/* Bottom Decoration */}
                    <div className="relative mt-7 flex items-center gap-2 text-[#FFD43B]">

                      <Star size={12} weight="fill" />

                      <Star size={16} weight="fill" />

                      <Star size={12} weight="fill" />

                    </div>

                  </div>

                </div>

              </div>

            );

          })}

        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">

          <div className="mb-5 flex items-center justify-center gap-2">

            <Sparkle
              size={17}
              weight="fill"
              className="text-[#A855F7]"
            />

            <p className="text-sm font-medium text-slate-500">

              Every celebration deserves a little magic!

            </p>

            <Sparkle
              size={17}
              weight="fill"
              className="text-[#FFD43B]"
            />

          </div>

          <NavLink
            to="/contact"
            className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#FFD43B] to-[#F5AE20] px-9 py-4 text-sm font-bold text-[#1B1035] shadow-[0_8px_25px_rgba(255,212,59,0.2)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_35px_rgba(255,212,59,0.35)]"
          >

            Let's Make It Magical

            <ArrowRight
              size={19}
              weight="bold"
              className="transition-transform duration-300 group-hover:translate-x-2"
            />

          </NavLink>

        </div>

      </div>

    </section>
  );
};

export default Experience;