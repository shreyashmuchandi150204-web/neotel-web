"use client";

import React from "react";
import { NETBAND_HOW_IT_WORKS } from "@/lib/neotel-data";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export default function HowItWorksSection() {
  const scrollToPlans = () => {
    const el = document.getElementById("value-plan");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="w-full bg-white py-16 sm:py-22 border-b border-gray-100">
      <div className="max-w-[1280px] mx-auto px-5 lg:px-8 text-center">

        <span className="inline-flex items-center gap-2 rounded-full bg-[color:var(--color-neotel-teal)]/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[color:var(--color-neotel-teal-secondary)]">
          <CheckCircle2 className="w-3.5 h-3.5" />
          Easy 4-Step Process
        </span>

        <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold text-[color:var(--color-neotel-teal)] tracking-tight">
          How to Get Connected with Neotel
        </h2>
        <p className="mt-3 text-sm sm:text-base text-[color:var(--color-neotel-teal-slate)] max-w-2xl mx-auto">
          Setting up your 5G Plus connection or high-speed broadband in Nauru takes only minutes.
        </p>

        {/* 4 Steps */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {NETBAND_HOW_IT_WORKS.map((item, idx) => (
            <div
              key={item.step}
              className="relative bg-[color:var(--color-neotel-teal-light)] rounded-2xl p-7 border border-gray-200 text-left hover:border-[color:var(--color-neotel-teal-secondary)] hover:shadow-lg transition-all group"
            >
              <div className="w-12 h-12 rounded-xl bg-[color:var(--color-neotel-teal)] text-[color:var(--color-neotel-teal-accent)] text-lg font-black flex items-center justify-center shadow-md">
                {item.step}
              </div>

              <h3 className="mt-6 text-lg font-bold text-[color:var(--color-neotel-teal)] group-hover:text-[color:var(--color-neotel-teal-secondary)] transition-colors">
                {item.title}
              </h3>

              <p className="mt-2 text-xs sm:text-sm text-[color:var(--color-neotel-teal-slate)] leading-relaxed">
                {item.desc}
              </p>

              {idx < NETBAND_HOW_IT_WORKS.length - 1 && (
                <div className="hidden lg:block absolute -right-4 top-1/2 -translate-y-1/2 z-10 text-[color:var(--color-neotel-teal-secondary)]">
                  <ArrowRight className="w-6 h-6" />
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-10">
          <button
            type="button"
            onClick={scrollToPlans}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-[color:var(--color-neotel-teal)] hover:bg-[color:var(--color-neotel-teal-secondary)] text-white font-bold text-sm shadow-md transition-all cursor-pointer"
          >
            Choose Your 5G+ Plan Now
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
}
