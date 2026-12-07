import { useState } from "react";
import {
  ArrowUpRight,
  Sparkle,
  X,
  CaretLeft,
  CaretRight,
} from "@phosphor-icons/react";

const galleryImages = [
  {
    id: 1,
    title: "Magical Birthday Party",
    category: "Magic Shows",
    image:
      "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=900&q=85",
    size: "large",
  },
  {
    id: 2,
    title: "Beautiful Balloon Decorations",
    category: "Balloon Art",
    image:
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 3,
    title: "Colorful Celebrations",
    category: "Events",
    image:
      "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 4,
    title: "Special Moments",
    category: "Celebrations",
    image:
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 5,
    title: "Kids Birthday Celebration",
    category: "Birthday Parties",
    image:
      "https://images.unsplash.com/photo-1502635385003-ee1e6a1a742d?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 6,
    title: "Wonderful Party Moments",
    category: "Events",
    image:
      "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 7,
    title: "Magical Decorations",
    category: "Decorations",
    image:
      "https://images.unsplash.com/photo-1467810563316-b5476525c0f9?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 8,
    title: "Unforgettable Celebrations",
    category: "Celebrations",
    image:
      "https://images.unsplash.com/photo-1507504031003-b417219a0fde?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 9,
    title: "Beautiful Celebrations",
    category: "Celebrations",
    image:
      "https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=900&q=85",
  },
];

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  const showNext = () => {
    const currentIndex = galleryImages.findIndex(
      (img) => img.id === selectedImage.id
    );

    setSelectedImage(
      galleryImages[(currentIndex + 1) % galleryImages.length]
    );
  };

  const showPrevious = () => {
    const currentIndex = galleryImages.findIndex(
      (img) => img.id === selectedImage.id
    );

    setSelectedImage(
      galleryImages[
        (currentIndex - 1 + galleryImages.length) %
          galleryImages.length
      ]
    );
  };

  return (
    <section className="relative isolate overflow-hidden bg-[#1B1035] py-20 sm:py-24 lg:py-28">

      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#A855F7]/20 blur-[130px]" />

      <div className="pointer-events-none absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-[#0891B2]/20 blur-[130px]" />

      <div className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FFD43B]/5 blur-[130px]" />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">

        {/* Heading */}
        <div className="mx-auto mb-14 max-w-2xl text-center">

          <div className="mb-4 flex items-center justify-center gap-3">

            <span className="h-[2px] w-8 bg-[#FFD43B]" />

            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#FFD43B]">
              Our Gallery
            </span>

            <Sparkle
              size={17}
              weight="fill"
              className="text-[#67E8F9]"
            />

            <span className="h-[2px] w-8 bg-[#67E8F9]" />

          </div>

          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">

            Moments That{" "}

            <span className="bg-gradient-to-r from-[#FFD43B] via-[#A855F7] to-[#67E8F9] bg-clip-text text-transparent">
              Sparkle
            </span>

          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/60 sm:text-base">
            Take a look at some of our magical moments, amazing performances
            and unforgettable celebrations. Every picture tells a story!
          </p>

        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">

          {galleryImages.map((item, index) => (

            <div
              key={item.id}
              onClick={() => setSelectedImage(item)}
              className={`gallery-item group relative cursor-pointer overflow-hidden rounded-2xl border border-white/10 bg-[#261746] shadow-[0_8px_35px_rgba(0,0,0,0.2)] transition-all duration-500 hover:-translate-y-2 hover:border-[#FFD43B]/50 hover:shadow-[0_20px_45px_rgba(168,85,247,0.2)] ${
                item.size === "large"
                  ? "sm:col-span-2 sm:row-span-2"
                  : ""
              }`}
              style={{
                animationDelay: `${index * 100}ms`,
              }}
            >

              {/* Image */}
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className={`h-full min-h-[250px] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 ${
                  item.size === "large"
                    ? "sm:min-h-[525px]"
                    : "sm:min-h-[250px]"
                }`}
              />

              {/* Image Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#12091F] via-[#1B1035]/20 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" />

              {/* Category */}
              <div className="absolute left-5 top-5">

                <span className="rounded-full border border-white/20 bg-[#1B1035]/70 px-4 py-2 text-[10px] font-bold uppercase tracking-widest text-[#FFD43B] backdrop-blur-md">
                  {item.category}
                </span>

              </div>

              {/* Content */}
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 sm:p-6">

                <div className="translate-y-3 transition-transform duration-500 group-hover:translate-y-0">

                  <h3 className="text-lg font-bold text-white sm:text-xl">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-xs text-white/65">
                    Discover the magic ✨
                  </p>

                </div>

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-[#FFD43B] to-[#F59E0B] text-[#1B1035] transition-all duration-500 group-hover:rotate-45 group-hover:scale-110">

                  <ArrowUpRight size={22} weight="bold" />

                </div>

              </div>

              {/* Hover Border */}
              <div className="pointer-events-none absolute inset-0 rounded-2xl border-2 border-transparent transition-all duration-500 group-hover:border-[#FFD43B]/70" />

            </div>

          ))}

        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">

          <p className="mb-5 text-sm text-white/60">
            Want to create beautiful memories at your next event?
          </p>

          <a
            href="/contact"
            className="group inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-[#FFD43B] to-[#F5AE20] px-8 py-4 text-sm font-bold text-[#1B1035] shadow-[0_8px_25px_rgba(255,212,59,0.15)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_35px_rgba(255,212,59,0.35)]"
          >

            Plan Your Event

            <ArrowUpRight
              size={19}
              weight="bold"
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />

          </a>

        </div>

      </div>

      {/* Image Lightbox */}
      {selectedImage && (

        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#10091F]/95 p-4 backdrop-blur-md"
          onClick={() => setSelectedImage(null)}
        >

          {/* Close */}
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute right-5 top-5 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-all hover:rotate-90 hover:bg-[#A855F7]"
            aria-label="Close image"
          >
            <X size={25} weight="bold" />
          </button>

          {/* Previous */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              showPrevious();
            }}
            className="absolute left-3 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-all hover:bg-[#A855F7] sm:left-8"
            aria-label="Previous image"
          >
            <CaretLeft size={25} weight="bold" />
          </button>

          {/* Selected Image */}
          <div
            className="relative max-h-[85vh] max-w-5xl"
            onClick={(e) => e.stopPropagation()}
          >

            <img
              src={selectedImage.image}
              alt={selectedImage.title}
              className="max-h-[75vh] max-w-full rounded-xl border border-[#A855F7]/40 object-contain shadow-2xl"
            />

            <div className="mt-5 text-center">

              <h3 className="text-xl font-bold text-white">
                {selectedImage.title}
              </h3>

              <p className="mt-1 text-sm text-[#FFD43B]">
                {selectedImage.category}
              </p>

            </div>

          </div>

          {/* Next */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              showNext();
            }}
            className="absolute right-3 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-all hover:bg-[#A855F7] sm:right-8"
            aria-label="Next image"
          >
            <CaretRight size={25} weight="bold" />
          </button>

        </div>

      )}

    </section>
  );
};

export default Gallery;