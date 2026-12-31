"use client";

import React from "react";
import { NETBAND_SERVICES } from "@/lib/neotel-data";
import { Wifi, Smartphone, Building2, Tv, ArrowRight, Check } from "lucide-react";

const ICON_MAP = {
  Wifi: Wifi,
  Smartphone: Smartphone,
  Building2: Building2,
  Tv: Tv,
};

export default function ServicePackagesSection() {
  const scrollToPlans = () => {
    const el = document.getElementById("value-plan");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="w-full bg-[color:var(--color-neotel-teal-light)] py-16 sm:py-20 border-t border-[color:var(--color-neotel-teal-slate)]/20">
      <div className="max-w-[1280px] mx-auto px-5 lg:px-8 text-center">

        {/* Section Eyebrow & Title */}
        <span className="inline-flex items-center gap-2 rounded-full bg-[color:var(--color-neotel-teal)]/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[color:var(--color-neotel-teal-secondary)]">
          <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--color-neotel-teal-secondary)]" />
          NetBand Solutions Showcase
        </span>

        <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold text-[color:var(--color-neotel-teal)] tracking-tight">
          Explore Our Connectivity Services
        </h2>
        <p className="mt-3 text-sm sm:text-base text-[color:var(--color-neotel-teal-slate)] max-w-2xl mx-auto">
          From high-speed fiber broadband to next-gen 5G Plus mobile networks and enterprise cloud solutions, Neotel delivers unmatched digital connectivity.
        </p>

        {/* 4 Cards Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
          {NETBAND_SERVICES.map((srv) => {
            const IconComponent = ICON_MAP[srv.icon as keyof typeof ICON_MAP] || Wifi;
            return (
              <div
                key={srv.id}
                className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-xl bg-[color:var(--color-neotel-teal)] text-[color:var(--color-neotel-teal-accent)] flex items-center justify-center shadow-md">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <span className="px-3 py-1 rounded-full bg-[color:var(--color-neotel-teal-accent)]/15 text-[color:var(--color-neotel-teal-secondary)] text-[11px] font-bold">
                      {srv.badge}
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-[color:var(--color-neotel-teal)] group-hover:text-[color:var(--color-neotel-teal-secondary)] transition-colors">
                    {srv.title}
                  </h3>

                  <div className="mt-2 text-xs font-semibold text-[color:var(--color-neotel-teal-secondary)]">
                    {srv.speed}
                  </div>

                  <p className="mt-2 text-xs text-[color:var(--color-neotel-teal-slate)] leading-relaxed">
                    {srv.desc}
                  </p>

                  <ul className="mt-4 space-y-2 border-t border-gray-100 pt-4">
                    {srv.features.map((ft) => (
                      <li key={ft} className="flex items-center gap-2 text-xs text-gray-700">
                        <Check className="w-3.5 h-3.5 text-[color:var(--color-neotel-teal-secondary)] shrink-0" />
                        <span>{ft}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={scrollToPlans}
                  className="mt-6 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[color:var(--color-neotel-teal)] hover:bg-[color:var(--color-neotel-teal-secondary)] text-white text-xs font-bold transition-all cursor-pointer"
                >
                  View Details & Plans
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
