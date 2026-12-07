import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";

import {
  Star,
  Quotes,
  Sparkle,
  ArrowRight,
  CaretLeft,
  CaretRight,
} from "@phosphor-icons/react";

const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Birthday Party",
    initial: "S",
    color: "from-[#A855F7] to-[#7C3AED]",
    rating: 5,
    review:
      "Absolutely amazing experience! The magic show was the highlight of my daughter's birthday party. All the kids were completely entertained, and even the adults were amazed. Highly recommended!",
  },
  {
    id: 2,
    name: "Michael Anderson",
    role: "Corporate Event",
    initial: "M",
    color: "from-[#0891B2] to-[#06B6D4]",
    rating: 5,
    review:
      "We hired Silly Kevo Events for our corporate gathering, and it was fantastic! Professional, entertaining, and incredibly engaging. Everyone had a wonderful time.",
  },
  {
    id: 3,
    name: "Jennifer Williams",
    role: "Family Celebration",
    initial: "J",
    color: "from-[#F59E0B] to-[#FFD43B]",
    rating: 5,
    review:
      "What an unforgettable experience! The balloon twisting and magic performances were incredible. The children absolutely loved every moment.",
  },
  {
    id: 4,
    name: "David Thompson",
    role: "Private Party",
    initial: "D",
    color: "from-[#EC4899] to-[#A855F7]",
    rating: 5,
    review:
      "Fantastic entertainment from beginning to end! The performance was engaging, funny, and full of surprises. Our guests are still talking about it!",
  },
  {
    id: 5,
    name: "Emily Carter",
    role: "Children's Birthday",
    initial: "E",
    color: "from-[#0891B2] to-[#6366F1]",
    rating: 5,
    review:
      "Such a wonderful experience! The magician kept all the children entertained and made the birthday celebration truly special.",
  },
  {
    id: 6,
    name: "Robert Miller",
    role: "Special Event",
    initial: "R",
    color: "from-[#A855F7] to-[#EC4899]",
    rating: 5,
    review:
      "Highly entertaining and extremely professional. From the initial booking to the actual performance, everything was handled perfectly.",
  },
];

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(3);
  const [isPaused, setIsPaused] = useState(false);

  // Responsive Items
  useEffect(() => {
    const updateItems = () => {
      if (window.innerWidth < 640) {
        setItemsPerView(1);
      } else if (window.innerWidth < 1024) {
        setItemsPerView(2);
      } else {
        setItemsPerView(3);
      }
    };

    updateItems();

    window.addEventListener("resize", updateItems);

    return () => window.removeEventListener("resize", updateItems);
  }, []);

  const maxIndex = testimonials.length - itemsPerView;

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  // Auto Slide
  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, 4000);

    return () => clearInterval(interval);
  }, [isPaused, maxIndex]);

  return (
    <section className="relative isolate overflow-hidden bg-[#1B1035] py-20 sm:py-24 lg:py-28">

      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#A855F7]/15 blur-[130px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#0891B2]/15 blur-[130px]" />

      <div className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FFD43B]/5 blur-[120px]" />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">

        {/* Heading */}
        <div className="mx-auto mb-14 max-w-3xl text-center">

          <div className="mb-5 flex items-center justify-center gap-3">

            <span className="h-[2px] w-8 bg-[#FFD43B]" />

            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#FFD43B]">
              Testimonials
            </span>

            <Sparkle
              size={18}
              weight="fill"
              className="text-[#A855F7]"
            />

            <span className="h-[2px] w-8 bg-[#0891B2]" />

          </div>

          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">

            What People{" "}

            <span className="bg-gradient-to-r from-[#FFD43B] via-[#F5AE20] to-[#A855F7] bg-clip-text text-transparent">
              Say About Us
            </span>

          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/60 sm:text-base">

            Our greatest magic is the happiness we bring to every celebration.
            Discover what our wonderful clients have to say!

          </p>

        </div>

        {/* Rating Summary */}
        <div className="mx-auto mb-14 flex max-w-fit items-center gap-6 rounded-2xl border border-white/10 bg-white/[0.04] px-8 py-5 backdrop-blur-xl">

          <div className="text-center">

            <div className="text-4xl font-extrabold text-white">
              5.0
            </div>

            <div className="mt-1 flex gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={16}
                  weight="fill"
                  className="text-[#FFD43B]"
                />
              ))}
            </div>

          </div>

          <div className="h-12 w-px bg-white/15" />

          <div>
            <h4 className="text-sm font-bold text-white">
              Wonderful Experiences
            </h4>

            <p className="mt-1 text-xs text-white/50">
              Making every celebration magical!
            </p>
          </div>

        </div>

        {/* Carousel */}
        <div
          className="relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
        >

          {/* Slider */}
          <div className="overflow-hidden px-1 py-5">

            <div
              className="flex transition-transform duration-700 ease-in-out"
              style={{
                transform: `translateX(-${currentIndex * (100 / itemsPerView)}%)`,
              }}
            >

              {testimonials.map((testimonial) => (

                <div
                  key={testimonial.id}
                  className="shrink-0 px-3"
                  style={{
                    width: `${100 / itemsPerView}%`,
                  }}
                >

                  {/* Testimonial Card */}
                  <div className="group relative flex h-full min-h-[390px] flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.05] p-7 backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:border-[#A855F7]/50 hover:bg-white/[0.08] hover:shadow-[0_20px_50px_rgba(168,85,247,0.15)] sm:p-8">

                    {/* Top Accent */}
                    <div className="absolute left-0 top-0 h-1 w-0 bg-gradient-to-r from-[#FFD43B] via-[#A855F7] to-[#0891B2] transition-all duration-500 group-hover:w-full" />

                    {/* Quote */}
                    <div className="flex items-center justify-between">

                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#A855F7]/15">

                        <Quotes
                          size={27}
                          weight="fill"
                          className="text-[#A855F7]"
                        />

                      </div>

                      <Sparkle
                        size={22}
                        weight="fill"
                        className="text-[#FFD43B]/60 transition-transform duration-500 group-hover:rotate-45"
                      />

                    </div>

                    {/* Rating */}
                    <div className="mt-7 flex gap-1">

                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star
                          key={i}
                          size={18}
                          weight="fill"
                          className="text-[#FFD43B]"
                        />
                      ))}

                    </div>

                    {/* Review */}
                    <p className="mt-5 flex-grow text-sm leading-7 text-white/70">

                      "{testimonial.review}"

                    </p>

                    {/* Divider */}
                    <div className="my-7 h-px w-full bg-gradient-to-r from-white/15 via-white/5 to-transparent" />

                    {/* User */}
                    <div className="flex items-center gap-4">

                      <div
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${testimonial.color} text-lg font-bold text-white shadow-lg`}
                      >
                        {testimonial.initial}
                      </div>

                      <div className="min-w-0">

                        <h3 className="truncate text-sm font-bold text-white transition-colors group-hover:text-[#FFD43B]">
                          {testimonial.name}
                        </h3>

                        <p className="mt-1 text-xs text-white/45">
                          {testimonial.role}
                        </p>

                      </div>

                    </div>

                  </div>

                </div>

              ))}

            </div>

          </div>

          {/* Navigation */}
          <div className="mt-8 flex items-center justify-center gap-5">

            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous testimonial"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-all duration-300 hover:border-[#FFD43B] hover:bg-[#FFD43B] hover:text-[#1B1035]"
            >
              <CaretLeft size={22} weight="bold" />
            </button>

            {/* Pagination Dots */}
            <div className="flex items-center gap-2">

              {Array.from({ length: maxIndex + 1 }).map((_, index) => (

                <button
                  key={index}
                  type="button"
                  onClick={() => setCurrentIndex(index)}
                  aria-label={`Go to slide ${index + 1}`}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    currentIndex === index
                      ? "w-8 bg-[#FFD43B]"
                      : "w-2.5 bg-white/25 hover:bg-[#A855F7]"
                  }`}
                />

              ))}

            </div>

            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next testimonial"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-all duration-300 hover:border-[#FFD43B] hover:bg-[#FFD43B] hover:text-[#1B1035]"
            >
              <CaretRight size={22} weight="bold" />
            </button>

          </div>

        </div>

        {/* Bottom CTA */}
        <div className="relative mt-20 overflow-hidden rounded-3xl border border-[#A855F7]/20 bg-gradient-to-r from-[#28164D] via-[#30205A] to-[#182F50] px-6 py-12 text-center sm:px-12">

          <Sparkle
            size={35}
            weight="fill"
            className="absolute left-8 top-8 text-[#FFD43B]/40"
          />

          <Sparkle
            size={25}
            weight="fill"
            className="absolute bottom-8 right-10 text-[#67E8F9]/50"
          />

          <h3 className="text-2xl font-extrabold text-white sm:text-3xl">

            Ready to Create Your Own{" "}

            <span className="text-[#FFD43B]">
              Magical Moments?
            </span>

          </h3>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white/60">

            Join our happy clients and make your next celebration
            something truly unforgettable!

          </p>

          <NavLink
            to="/contact"
            className="group mt-8 inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-[#FFD43B] to-[#F5AE20] px-8 py-4 text-sm font-extrabold uppercase tracking-wider text-[#1B1035] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_35px_rgba(255,212,59,0.35)]"
          >

            Book Your Event

            <ArrowRight
              size={19}
              weight="bold"
              className="transition-transform duration-300 group-hover:translate-x-1"
            />

          </NavLink>

        </div>

      </div>

    </section>
  );
};

export default Testimonials;