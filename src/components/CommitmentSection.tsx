"use client";

import React from "react";
import { ArrowRight, PhoneCall, ShieldCheck, Zap } from "lucide-react";
import { HOME_COMMITMENT_BANNER, NEOTEL_INFO } from "@/lib/neotel-data";

export default function CommitmentSection() {
  const scrollToPlans = () => {
    const el = document.getElementById("value-plan");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
<<<<<<< HEAD
    <section className="w-full bg-[#131D44] py-14 sm:py-18 lg:py-22 border-t border-white/10">
=======
    <section className="w-full bg-[color:var(--color-neotel-teal)] py-14 sm:py-18 lg:py-22 border-t border-white/10">
>>>>>>> b2012d2 (Rebuild homepage with NetBand-style professional template)
      <div className="max-w-[1280px] mx-auto px-5 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left 6 cols: Nafiab-Style Two-Photo Staggered Collage + Floating Brand Badge */}
          <div className="lg:col-span-6 relative pb-12 sm:pb-14">
            <div className="grid grid-cols-12 gap-4 items-start">
              {/* Primary Photo */}
              <div className="col-span-8 rounded-2xl overflow-hidden shadow-[0_18px_42px_-12px_rgba(20,27,56,0.22)] border border-[#E8E8EB] group">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={HOME_COMMITMENT_BANNER.image}
                  alt="Commitment"
                  className="w-full h-[260px] sm:h-[340px] object-cover object-left transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>

              {/* Floating Brand Accent Card (matching Nafiab badge in Neotel Indigo) */}
<<<<<<< HEAD
              <div className="col-span-4 rounded-xl bg-[#4A59A7] text-white p-4 sm:p-5 shadow-[0_16px_36px_-10px_rgba(74,89,167,0.45)] flex flex-col justify-center">
                <span className="text-2xl sm:text-3xl font-extrabold text-[#F9B616] leading-none">
=======
              <div className="col-span-4 rounded-xl bg-[color:var(--color-neotel-teal-secondary)] text-white p-4 sm:p-5 shadow-[0_16px_36px_-10px_rgba(13,148,136,0.45)] flex flex-col justify-center">
                <span className="text-2xl sm:text-3xl font-extrabold text-[var(--color-neotel-teal)] leading-none">
>>>>>>> b2012d2 (Rebuild homepage with NetBand-style professional template)
                  5G+
                </span>
                <span className="mt-1.5 text-xs sm:text-sm font-semibold leading-snug text-white/95">
                  Nauru’s First 5G Plus Network
                </span>
              </div>
            </div>

            {/* Overlapping Secondary Photo */}
            <div className="mt-6 sm:-mt-14 ml-auto w-4/5 sm:w-3/5 relative z-10 rounded-2xl overflow-hidden border-4 border-white shadow-[0_20px_44px_-12px_rgba(20,27,56,0.26)] group">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/static/media/HomePage_Neotel4.994212fd1366b835afcc.png"
                alt="Neotel Mobile Experience"
                className="w-full h-[170px] sm:h-[210px] object-cover object-left transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
          </div>

          {/* Right 6 cols: Eyebrow, Heading, Intro, 2 Feature Rows, CTA + Phone (matching Nafiab) */}
          <div className="lg:col-span-6 text-left">
<<<<<<< HEAD
            <p className="inline-flex items-center gap-2 rounded-full bg-[#F9B616]/10 px-3.5 py-1.5 text-[11px] sm:text-xs font-bold uppercase tracking-[0.14em] text-[#F9B616]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F9B616]" aria-hidden="true" />
              {HOME_COMMITMENT_BANNER.headingLine1}
            </p>
            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#F9B616] tracking-tight leading-[1.15]">
              {HOME_COMMITMENT_BANNER.headingLine2}
            </h2>

            <p className="mt-4 text-[15px] sm:text-base text-white/60 leading-relaxed">
=======
            <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-[11px] sm:text-xs font-bold uppercase tracking-[0.14em] text-[var(--color-neotel-teal-accent)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-neotel-teal-accent)]" aria-hidden="true" />
              {HOME_COMMITMENT_BANNER.headingLine1}
            </p>
            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-[42px] font-bold text-white tracking-tight leading-[1.15]">
              {HOME_COMMITMENT_BANNER.headingLine2}
            </h2>

            <p className="mt-4 text-[15px] sm:text-base text-[var(--color-neotel-teal-slate)] leading-relaxed">
>>>>>>> b2012d2 (Rebuild homepage with NetBand-style professional template)
              {HOME_COMMITMENT_BANNER.body}
            </p>

            {/* 2 Mini Feature Rows */}
            <div className="mt-8 space-y-4">
<<<<<<< HEAD
              <div className="flex items-start gap-4 p-4 sm:p-5 rounded-xl bg-[#131D44] border border-white/10 hover:border-[#F9B616]/30 hover:shadow-sm transition-all">
                <div className="w-11 h-11 rounded-lg bg-[#F9B616]/10 text-[#F9B616] flex items-center justify-center shrink-0">
                  <Zap className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#F9B616]">
                    Cutting-Edge 5G Plus Technology
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 mt-0.5">
=======
              <div className="flex items-start gap-4 p-4 sm:p-5 rounded-xl bg-white/5 border border-white/10 hover:border-[var(--color-neotel-teal-accent)]/30 hover:shadow-sm transition-all">
                <div className="w-11 h-11 rounded-lg bg-white/10 text-[var(--color-neotel-teal-accent)] flex items-center justify-center shrink-0">
                  <Zap className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white">
                    Cutting-Edge 5G Plus Technology
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--color-neotel-teal-slate)] mt-0.5">
>>>>>>> b2012d2 (Rebuild homepage with NetBand-style professional template)
                    Built on the latest advancements in telecommunications for
                    unmatched speed, reliability, and coverage.
                  </p>
                </div>
              </div>

<<<<<<< HEAD
              <div className="flex items-start gap-4 p-4 sm:p-5 rounded-xl bg-[#131D44] border border-white/10 hover:border-[#F9B616]/30 hover:shadow-sm transition-all">
                <div className="w-11 h-11 rounded-lg bg-[#F9B616]/10 text-[#F9B616] flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#F9B616]">
                    Global Reach, Local Roots
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 mt-0.5">
=======
              <div className="flex items-start gap-4 p-4 sm:p-5 rounded-xl bg-white/5 border border-white/10 hover:border-[var(--color-neotel-teal-accent)]/30 hover:shadow-sm transition-all">
                <div className="w-11 h-11 rounded-lg bg-white/10 text-[var(--color-neotel-teal-accent)] flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white">
                    Global Reach, Local Roots
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--color-neotel-teal-slate)] mt-0.5">
>>>>>>> b2012d2 (Rebuild homepage with NetBand-style professional template)
                    Proudly based in Nauru, bringing world-class connectivity
                    across Nauru and the entire Pacific.
                  </p>
                </div>
              </div>
            </div>

            {/* Bottom Action Row: Button + Phone Callout (matching Nafiab) */}
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={scrollToPlans}
<<<<<<< HEAD
                className="inline-flex items-center justify-center gap-2 rounded-md bg-[#131D44] hover:bg-[#182457] text-[#F9B616] font-bold text-sm px-7 py-3.5 shadow-sm transition-all cursor-pointer"
=======
                className="inline-flex items-center justify-center gap-2 rounded-md bg-[color:var(--color-neotel-teal-accent)] hover:bg-[color:var(--color-neotel-teal-secondary)] text-[var(--color-neotel-teal)] font-bold text-sm px-7 py-3.5 shadow-sm transition-all cursor-pointer"
>>>>>>> b2012d2 (Rebuild homepage with NetBand-style professional template)
              >
                Get Started
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href="tel:+6742222123"
                className="inline-flex items-center gap-3 group"
              >
<<<<<<< HEAD
                <span className="w-11 h-11 rounded-full bg-[#F9B616]/15 text-[#F9B616] flex items-center justify-center group-hover:bg-[#F9B616] group-hover:text-[#131D44] transition-colors">
                  <PhoneCall className="w-5 h-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-xs text-white/60">
                    Call us {NEOTEL_INFO.hours}
                  </span>
                  <span className="block text-sm font-bold text-[#F9B616] group-hover:text-[#F9B616]">
=======
                <span className="w-11 h-11 rounded-full bg-[var(--color-neotel-teal-accent)]/15 text-[var(--color-neotel-teal-accent)] flex items-center justify-center group-hover:bg-[var(--color-neotel-teal-accent)] group-hover:text-[var(--color-neotel-teal)] transition-colors">
                  <PhoneCall className="w-5 h-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-xs text-[var(--color-neotel-teal-slate)]">
                    Call us {NEOTEL_INFO.hours}
                  </span>
                  <span className="block text-sm font-bold text-white group-hover:text-[var(--color-neotel-teal-accent)] transition-colors">
>>>>>>> b2012d2 (Rebuild homepage with NetBand-style professional template)
                    {NEOTEL_INFO.phoneInternational}
                  </span>
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
