"use client";

import React, { useState } from "react";
import { NETBAND_FAQS } from "@/lib/neotel-data";
import { ChevronDown, HelpCircle, PhoneCall } from "lucide-react";
import { NEOTEL_INFO } from "@/lib/neotel-data";

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="w-full bg-white py-16 sm:py-22 border-b border-gray-100">
      <div className="max-w-[1000px] mx-auto px-5 lg:px-8">

        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-[color:var(--color-neotel-teal)]/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[color:var(--color-neotel-teal-secondary)]">
            <HelpCircle className="w-3.5 h-3.5" />
            Frequently Asked Questions
          </span>

          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold text-[color:var(--color-neotel-teal)] tracking-tight">
            Got Questions? We Have Answers
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[color:var(--color-neotel-teal-slate)] max-w-xl mx-auto">
            Everything you need to know about Neotel’s 5G Plus network, coverage, SIM cards, and selfcare app.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="mt-12 space-y-3.5 text-left">
          {NETBAND_FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="rounded-xl border border-gray-200 overflow-hidden transition-all duration-200"
              >
                <button
                  type="button"
                  onClick={() => toggle(idx)}
                  className={`w-full flex items-center justify-between p-5 text-left font-bold text-sm sm:text-base transition-colors cursor-pointer ${
                    isOpen
                      ? "bg-[color:var(--color-neotel-teal)] text-white"
                      : "bg-white text-[color:var(--color-neotel-teal)] hover:bg-gray-50"
                  }`}
                  aria-expanded={isOpen}
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-[color:var(--color-neotel-teal-accent)]" : "text-gray-400"
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="p-5 bg-[color:var(--color-neotel-teal-light)] border-t border-gray-100 text-xs sm:text-sm text-gray-700 leading-relaxed">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Support Callout */}
        <div className="mt-12 p-6 rounded-2xl bg-[color:var(--color-neotel-teal-light)] border border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <h4 className="text-sm font-bold text-[color:var(--color-neotel-teal)]">
              Still have questions?
            </h4>
            <p className="text-xs text-[color:var(--color-neotel-teal-slate)] mt-0.5">
              Our customer service team at Civic Center is ready to assist you.
            </p>
          </div>
          <a
            href="tel:+6742222123"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[color:var(--color-neotel-teal)] hover:bg-[color:var(--color-neotel-teal-secondary)] text-white text-xs font-bold transition-all"
          >
            <PhoneCall className="w-3.5 h-3.5" />
            Call {NEOTEL_INFO.phoneInternational}
          </a>
        </div>

      </div>
    </section>
  );
}
