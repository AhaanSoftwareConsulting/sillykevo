import { useState } from "react";
import {
  Star,
  ArrowUpRight,
  Sparkle,
  MagicWand,
} from "@phosphor-icons/react";

const allStars = [
  {
    id: 1,
    name: "Kevo the Magician",
    role: "Comedy Magician",
    image:
      "https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=900&q=85",
    description:
      "For Company Parties Kevo the Magician can provide Magical Entertainment via his Stand-Up Magic Show lasting anywhere from 30-45 minutes. Combining Magic skills along with his feats of Mentalism he is sure to be a hit amongst the adult crowd. He can even tailor his shows to fit a theme the event would like to emphasize such as his Gospel Themed Magic Shows for churches and his Teaching shows for libraries.",
    color: "from-purple-500 to-violet-600",
    number: "01",
  },
  {
    id: 2,
    name: "Kevo the Facepainter",
    role: "Facepainter",
    image:
      "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?auto=format&fit=crop&w=900&q=85",
    description:
      "We offer Facepainters to any event when you want to have something special. Using only hypo-allergenic industry standard water-based paints we offer a gentle, smooth and friendly face paint product that will delight kids of all ages! From Spiderman, Butterflies, and Unicorns its evident they love it when their big smile crosses on their delighted faces!",
    color: "from-amber-400 to-orange-500",
    number: "02",
  },
  {
    id: 3,
    name: "Kevo the Klown",
    role: "All Star Klown",
    image:
      "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=900&q=85",
    description:
      "Kevo the Klown has been performing and entertaining kids of all ages for over 25 years! His zany interactive Birthday Party Magic Shows are great for birthday parties where he makes the child the star! He can also offer Facepainting and Balloon Artistry which is a complete package that will definitely highlight that special event for years to come.",
    color: "from-cyan-500 to-blue-600",
    number: "03",
  },
];

const AllStars = () => {
  const [expandedCards, setExpandedCards] = useState([]);

  const toggleReadMore = (id) => {
    setExpandedCards((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );
  };

  return (
    <section className="relative overflow-hidden bg-[#FAF9FF] px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-purple-200/40 blur-[100px]" />
      <div className="pointer-events-none absolute -right-32 bottom-10 h-80 w-80 rounded-full bg-amber-200/40 blur-[110px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-purple-200 bg-white px-5 py-2 shadow-sm">
            <Sparkle size={17} weight="fill" className="text-[#F59E0B]" />
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#A855F7]">
              Meet Our Performers
            </span>
          </div>

          <h2 className="text-4xl font-extrabold tracking-tight text-[#1B1035] sm:text-5xl lg:text-6xl">
            Our All{" "}
            <span className="relative inline-block text-[#A855F7]">
              Stars
              <span className="absolute -bottom-2 left-0 h-1.5 w-full rounded-full bg-[#FFD43B]" />
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-slate-500 sm:text-lg">
            Meet the talented entertainers who bring laughter, magic, and
            unforgettable moments to every special occasion.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {allStars.map((star) => {
            const isExpanded = expandedCards.includes(star.id);

            return (
              <article
                key={star.id}
                className="group relative flex flex-col overflow-hidden rounded-[28px] border border-purple-100 bg-white shadow-[0_12px_45px_rgba(27,16,53,0.07)] transition-all duration-500 hover:-translate-y-3 hover:border-purple-200 hover:shadow-[0_25px_60px_rgba(168,85,247,0.16)]"
              >
                {/* Image Area */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={star.image}
                    alt={star.name}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  {/* Image Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1B1035]/70 via-transparent to-transparent opacity-80" />

                  {/* Number Badge */}
                  <div className="absolute left-5 top-5 flex h-11 w-11 items-center justify-center rounded-2xl border border-white/40 bg-white/90 text-sm font-extrabold text-[#1B1035] shadow-lg backdrop-blur-md">
                    {star.number}
                  </div>

                  {/* Role Badge */}
                  <div className="absolute bottom-5 left-5">
                    <span
                      className={`inline-flex items-center gap-2 rounded-full bg-gradient-to-r ${star.color} px-4 py-2 text-xs font-bold text-white shadow-lg`}
                    >
                      <Star size={14} weight="fill" />
                      {star.role}
                    </span>
                  </div>

                  {/* Decorative Icon */}
                  <div className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-2xl border border-white/40 bg-white/20 text-white backdrop-blur-md transition-all duration-300 group-hover:rotate-12 group-hover:bg-white group-hover:text-[#A855F7]">
                    <MagicWand size={21} weight="duotone" />
                  </div>
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col p-6 sm:p-7">

                  <div className="mb-4">
                    <h3 className="text-2xl font-extrabold text-[#1B1035] transition-colors duration-300 group-hover:text-[#A855F7]">
                      {star.name}
                    </h3>

                    <div className="mt-3 flex items-center gap-2">
                      <span className="h-1 w-8 rounded-full bg-[#FFD43B]" />
                      <span className="text-xs font-semibold uppercase tracking-widest text-slate-400">
                        {star.role}
                      </span>
                    </div>
                  </div>

                  <p
                    className={`text-sm leading-7 text-slate-600 transition-all duration-300 ${
                      isExpanded ? "" : "line-clamp-6"
                    }`}
                  >
                    {star.description}
                  </p>

                  {/* Read More */}
                  <button
                    onClick={() => toggleReadMore(star.id)}
                    className="mt-7 flex w-fit items-center gap-3 rounded-full bg-[#F4EEFF] px-5 py-3 text-sm font-bold text-[#A855F7] transition-all duration-300 hover:bg-[#A855F7] hover:text-white"
                  >
                    {isExpanded ? "READ LESS" : "READ MORE"}

                    <ArrowUpRight
                      size={17}
                      weight="bold"
                      className={`transition-transform duration-300 ${
                        isExpanded ? "-rotate-45" : "group-hover:translate-x-1"
                      }`}
                    />
                  </button>

                </div>

                {/* Bottom Accent */}
                <div
                  className={`h-1.5 w-full bg-gradient-to-r ${star.color} opacity-70 transition-opacity duration-300 group-hover:opacity-100`}
                />
              </article>
            );
          })}
        </div>

        {/* Bottom Note */}
        <div className="mt-14 text-center">
          <p className="text-sm font-medium text-slate-500">
            Making every celebration a little more magical.
            <span className="ml-2 font-bold text-[#A855F7]">
              That's the Silly Kevo experience!
            </span>
          </p>
        </div>

      </div>
    </section>
  );
};

export default AllStars;