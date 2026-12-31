"use client";

import React from "react";
import { NETBAND_TESTIMONIALS } from "@/lib/neotel-data";
import { Star, MessageSquareQuote } from "lucide-react";

export default function TestimonialsSection() {
  return (
    <section className="w-full bg-[color:var(--color-neotel-teal-light)] py-16 sm:py-20 border-b border-gray-200">
      <div className="max-w-[1280px] mx-auto px-5 lg:px-8 text-center">

        <span className="inline-flex items-center gap-2 rounded-full bg-[color:var(--color-neotel-teal)]/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[color:var(--color-neotel-teal-secondary)]">
          <MessageSquareQuote className="w-3.5 h-3.5" />
          Customer Experiences
        </span>

        <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold text-[color:var(--color-neotel-teal)] tracking-tight">
          Trusted by Businesses & Families Across Nauru
        </h2>
        <p className="mt-3 text-sm sm:text-base text-[color:var(--color-neotel-teal-slate)] max-w-2xl mx-auto">
          See what our customers have to say about the speed, reliability, and service of Neotel 5G Plus.
        </p>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          {NETBAND_TESTIMONIALS.map((t, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl p-7 border border-gray-200 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between"
            >
              <div>
                {/* 5-star rating */}
                <div className="flex items-center gap-1 text-amber-400">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>

                <p className="mt-4 text-sm text-gray-700 leading-relaxed italic">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-gray-100 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[color:var(--color-neotel-teal)] text-[color:var(--color-neotel-teal-accent)] font-bold text-sm flex items-center justify-center">
                  {t.author.charAt(0)}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[color:var(--color-neotel-teal)]">
                    {t.author}
                  </h4>
                  <p className="text-xs text-[color:var(--color-neotel-teal-slate)]">
                    {t.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
