"use client";

import React from "react";
import { NETBAND_STATS } from "@/lib/neotel-data";
import { Zap, Activity, Globe, Headphones } from "lucide-react";

const STAT_ICONS = [Activity, Zap, Globe, Headphones];

export default function StatsCounterSection() {
  return (
    <section className="w-full bg-[color:var(--color-neotel-teal)] py-12 sm:py-16 border-y border-white/10 relative overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-5 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {NETBAND_STATS.map((stat, idx) => {
            const Icon = STAT_ICONS[idx % STAT_ICONS.length];
            return (
              <div
                key={stat.label}
                className="bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-7 text-center hover:bg-white/10 hover:border-[color:var(--color-neotel-teal-accent)]/40 transition-all duration-300 group"
              >
                <div className="w-12 h-12 mx-auto rounded-xl bg-[color:var(--color-neotel-teal-accent)]/15 border border-[color:var(--color-neotel-teal-accent)]/30 text-[color:var(--color-neotel-teal-accent)] flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Icon className="w-6 h-6" />
                </div>
                <div className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
                  <span className="text-[color:var(--color-neotel-teal-accent)]">{stat.value}</span>
                </div>
                <div className="mt-2 text-sm sm:text-base font-bold text-white">
                  {stat.label}
                </div>
                <div className="mt-1 text-xs text-[color:var(--color-neotel-teal-slate)]">
                  {stat.desc}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
