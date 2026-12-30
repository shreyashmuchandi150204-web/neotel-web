"use client";

import React, { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { HERO_SLIDES, HOME_FEATURE_CARDS } from "@/lib/neotel-data";

export default function HeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => clearInterval(id);
  }, [paused]);

  const scrollToPlans = () => {
    const el = document.getElementById("value-plan");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const slide = HERO_SLIDES[activeIndex];

  return (
    <section
      className="relative w-full bg-[#131D44] pb-6"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Neotel Highlights"
    >
      {/* Full-Bleed Dark-Overlay Photo Hero (matching Nafiab Hero) */}
      <div className="relative w-full h-[390px] sm:h-[480px] lg:h-[540px] overflow-hidden bg-[#141B38]">
        {HERO_SLIDES.map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <div
              key={item.id}
              className={`absolute inset-0 transition-opacity duration-700 ${
                isActive ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
              }`}
              aria-hidden={!isActive}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.image}
                alt="Carousel Background"
                className="w-full h-full object-cover object-[76%_center] sm:object-center"
              />
              {/* Strong left dark scrim matching Nafiab hero legibility */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#0F162C]/90 via-[#141B38]/60 to-[#141B38]/20" />
            </div>
          );
        })}

        {/* Hero Foreground Content */}
        <div className="relative z-20 max-w-[1280px] mx-auto h-full px-5 lg:px-8 flex items-center pb-16 sm:pb-20">
          <div key={slide.id} className="max-w-xl animate-hero-in text-left">
            <p className="inline-flex items-center gap-2 rounded-full border border-[#F9B616]/40 bg-[#F9B616]/15 px-3.5 py-1.5 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-[#F9B616]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F9B616]" aria-hidden="true" />
              Neotel 5G Plus
            </p>

            {slide.theme === "light" ? (
              <>
                <h1 className="mt-4 text-3xl sm:text-5xl lg:text-[54px] font-bold text-white tracking-tight leading-[1.1]">
                  {slide.title}
                </h1>
                <p className="mt-3 text-2xl sm:text-3xl lg:text-[40px] font-bold text-[#F9B616] tracking-tight leading-tight">
                  {slide.subtitle}
                </p>
              </>
            ) : (
              <>
                <h1 className="mt-4 text-3xl sm:text-5xl lg:text-[54px] font-bold text-white tracking-tight leading-[1.1]">
                  {slide.title}
                </h1>
                <p className="mt-4 text-sm sm:text-base text-white/90 leading-relaxed max-w-md">
                  {slide.description}
                </p>
              </>
            )}

            <div className="mt-7 flex flex-wrap items-center gap-3 sm:gap-4">
              <button
                type="button"
                onClick={scrollToPlans}
                className="inline-flex items-center justify-center rounded-md bg-[#DBA818] hover:bg-[#C9961A] text-black font-bold text-sm sm:text-base px-8 py-3.5 shadow-lg hover:-translate-y-0.5 transition-all cursor-pointer"
              >
                {slide.ctaLabel}
              </button>

              <div className="inline-flex items-center gap-0.5 rounded-full bg-white/15 backdrop-blur-xs px-1.5 py-1.5 border border-white/20">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex(
                      (prev) =>
                        (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
                    )
                  }
                  aria-label="Previous slide"
                  className="w-8 h-8 rounded-full hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="mx-1 h-4 w-px bg-white/25" aria-hidden="true" />
                {HERO_SLIDES.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Go to slide ${idx + 1}`}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      idx === activeIndex
                        ? "w-6 bg-[#DBA818]"
                        : "w-2 bg-white/50 hover:bg-white/80"
                    }`}
                  />
                ))}
                <span className="mx-1 h-4 w-px bg-white/25" aria-hidden="true" />
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length)
                  }
                  aria-label="Next slide"
                  className="w-8 h-8 rounded-full hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Overlapping 3-Column Feature Strip tucked onto Hero Bottom Edge (matching Nafiab) */}
      <div className="relative z-30 max-w-[1280px] mx-auto px-5 lg:px-8 -mt-12 sm:-mt-16">
        <div className="bg-white rounded-2xl border border-[#E8E8EB] shadow-[0_22px_48px_-14px_rgba(20,27,56,0.18)] grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#E8E8EB]">
          {HOME_FEATURE_CARDS.map((card) => (
            <div
              key={card.title}
              className="p-6 sm:p-8 flex items-start gap-4 group-hover:bg-[#F9B616]/5 transition-colors group"
            >
              <div className="w-12 h-12 rounded-full bg-[#F9B616]/10 border border-[#F9B616]/20 flex items-center justify-center shrink-0 p-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={card.image}
                  alt={card.title}
                  className="w-8 h-8 object-contain mix-blend-multiply brightness-[1.07] contrast-[1.08] transition-transform duration-300 group-hover:scale-110"
                />
              </div>
              <div className="text-left">
                <h2 className="text-base font-bold text-[#F9B616]">
                  {card.title}
                </h2>
                <p className="mt-1.5 text-xs sm:text-[13px] text-white/60 leading-relaxed">
                  {card.content}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
