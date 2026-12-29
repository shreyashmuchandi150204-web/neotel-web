import React from "react";
import { HOME_REVOLUTION } from "@/lib/neotel-data";

export default function RevolutionSection() {
  return (
    <section className="w-full bg-[#1C2340] text-white py-14 sm:py-18 border-t border-white/10">
      {/* Dark Promo Strip with Cutout Visual Right (matching Nafiab dark promo band) */}
      <div className="max-w-[1280px] mx-auto px-5 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 text-left">
            <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-bold text-white tracking-tight leading-[1.15]">
              {HOME_REVOLUTION.title}
            </h2>

            <p className="mt-4 text-[15px] sm:text-base text-white/85 leading-relaxed">
              {HOME_REVOLUTION.intro}
            </p>

            <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {HOME_REVOLUTION.points.map((point) => (
                <div
                  key={point.label}
                  className="bg-white/8 rounded-xl p-4 sm:p-5 border border-white/12 hover:border-[#F9B616]/50 transition-colors"
                >
                  <p className="text-sm font-bold text-[#F9B616] mb-1.5">
                    {point.label}
                  </p>
                  <p className="text-xs sm:text-[13px] text-white/85 leading-relaxed">
                    {point.text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 flex items-center justify-center">
            <div className="w-full max-w-[380px] rounded-3xl bg-white/95 p-4 shadow-[0_24px_60px_-14px_rgba(0,0,0,0.45)] ring-1 ring-white/10">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={HOME_REVOLUTION.image}
                alt="Innovation"
                className="w-full h-auto object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
