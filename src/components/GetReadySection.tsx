"use client";

import React from "react";
import { ArrowRight, BookOpen, Share2, Users } from "lucide-react";
import { HOME_GET_READY } from "@/lib/neotel-data";

const ICONS = [Share2, Users, BookOpen];

export default function GetReadySection() {
  const scrollToPlans = () => {
    const el = document.getElementById("value-plan");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="w-full bg-[#131D44] py-16 sm:py-20 border-t border-white/10">
      {/* Clean White Centered Header + 3-Column Icon Grid (matching Nafiab "We Are Internet Service Provider Company") */}
      <div className="max-w-[1280px] mx-auto px-5 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#F9B616] leading-tight">
            {HOME_GET_READY.headingLine1} {HOME_GET_READY.headingLine2}
          </h2>
          <p className="mt-4 text-[15px] sm:text-base text-gray-600 leading-relaxed">
            {HOME_GET_READY.intro}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {HOME_GET_READY.points.map((pt, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <div
                key={pt.label}
                className="bg-[#131D44] rounded-xl p-6 sm:p-7 border border-white/10 hover:border-[#F9B616]/40 hover:shadow-md transition-all text-left group"
              >
                <div className="w-11 h-11 rounded-lg bg-[#F9B616]/10 text-[#F9B616] flex items-center justify-center mb-4 transition-colors group-hover:bg-[#F9B616] group-hover:text-white">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-[#F9B616]">
                  {pt.label.replace(":", "")}
                </h3>
                <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                  {pt.text}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={scrollToPlans}
            className="inline-flex items-center gap-2 rounded-md bg-[#131D44] hover:bg-[#182457] text-[#F9B616] font-bold text-sm sm:text-base px-8 py-3.5 shadow-sm hover:-translate-y-0.5 transition-all cursor-pointer"
          >
            <span>{HOME_GET_READY.ctaLabel}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
