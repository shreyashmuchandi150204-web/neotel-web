"use client";

import React, { useState } from "react";
import { Search, CheckCircle2, MapPin, Signal, ShieldCheck } from "lucide-react";

const DISTRICTS = [
  { name: "Aiwo", status: "5G+ Active (1 Gbps)", type: "Full Fiber & 5G Cover" },
  { name: "Anabar", status: "5G+ Active (1 Gbps)", type: "5G Mobile & Broadband" },
  { name: "Anetan", status: "5G+ Active (1 Gbps)", type: "5G Mobile & Broadband" },
  { name: "Anibare", status: "5G+ Active (1 Gbps)", type: "5G Mobile & Broadband" },
  { name: "Baiti", status: "5G+ Active (1 Gbps)", type: "5G Mobile & Broadband" },
  { name: "Boe", status: "5G+ Active (1 Gbps)", type: "Full Fiber & 5G Cover" },
  { name: "Buada", status: "5G+ Active (1 Gbps)", type: "5G Mobile & Broadband" },
  { name: "Denigomodu", status: "5G+ Active (1 Gbps)", type: "Full Fiber & 5G Cover" },
  { name: "Ewa", status: "5G+ Active (1 Gbps)", type: "5G Mobile & Broadband" },
  { name: "Ijuw", status: "5G+ Active (1 Gbps)", type: "5G Mobile & Broadband" },
  { name: "Meneng", status: "5G+ Active (1 Gbps)", type: "Full Fiber & 5G Cover" },
  { name: "Nibok", status: "5G+ Active (1 Gbps)", type: "5G Mobile & Broadband" },
  { name: "Uaboe", status: "5G+ Active (1 Gbps)", type: "5G Mobile & Broadband" },
  { name: "Yaren", status: "5G+ Active (1 Gbps)", type: "Full Fiber & 5G Cover" },
];

export default function CoverageChecker() {
  const [selectedDistrict, setSelectedDistrict] = useState("Aiwo");
  const [query, setQuery] = useState("");

  const filtered = DISTRICTS.filter((d) =>
    d.name.toLowerCase().includes(query.toLowerCase())
  );

  const matched = DISTRICTS.find(
    (d) => d.name.toLowerCase() === selectedDistrict.toLowerCase()
  ) || DISTRICTS[0];

  return (
    <section className="w-full bg-[color:var(--color-neotel-teal)] py-14 sm:py-18 border-t border-white/10 relative overflow-hidden">
      {/* Background Subtle Mesh Decorative Circles */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[color:var(--color-neotel-teal-accent)]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[color:var(--color-neotel-teal-secondary)]/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-[1280px] mx-auto px-5 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">

          {/* Left 5 cols - Header info */}
          <div className="lg:col-span-5 text-left">
            <span className="inline-flex items-center gap-2 rounded-full bg-[color:var(--color-neotel-teal-accent)]/15 border border-[color:var(--color-neotel-teal-accent)]/30 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[color:var(--color-neotel-teal-accent)]">
              <Signal className="w-3.5 h-3.5" aria-hidden="true" />
              NetBand Coverage Finder
            </span>

            <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-white tracking-tight leading-tight">
              Check 5G+ Network Availability in Nauru
            </h2>

            <p className="mt-3 text-sm sm:text-base text-[color:var(--color-neotel-teal-slate)] leading-relaxed">
              Neotel’s nationwide 5G Plus network covers every district across Nauru. Select your district or search below to confirm available speeds and services.
            </p>

            <div className="mt-6 space-y-3">
              <div className="flex items-center gap-3 text-sm text-white/90">
                <CheckCircle2 className="w-5 h-5 text-[color:var(--color-neotel-teal-accent)] shrink-0" />
                <span>100% Nationwide 5G Plus coverage</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-white/90">
                <CheckCircle2 className="w-5 h-5 text-[color:var(--color-neotel-teal-accent)] shrink-0" />
                <span>Ultra-low latency for gaming & video conferencing</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-white/90">
                <CheckCircle2 className="w-5 h-5 text-[color:var(--color-neotel-teal-accent)] shrink-0" />
                <span>Instant SIM activation & fiber home setup</span>
              </div>
            </div>
          </div>

          {/* Right 7 cols - Interactive Search & Result Box */}
          <div className="lg:col-span-7">
            <div className="bg-white/5 backdrop-blur-md border border-white/15 rounded-2xl p-6 sm:p-8 shadow-2xl">

              {/* Search Bar */}
              <div className="relative mb-6">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/50" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Type your district (e.g. Aiwo, Buada, Yaren)..."
                  className="w-full bg-white/10 border border-white/20 rounded-xl pl-12 pr-4 py-3.5 text-white placeholder-white/50 text-sm focus:outline-none focus:border-[color:var(--color-neotel-teal-accent)] transition-all"
                />
              </div>

              {/* District Pills Selector */}
              <div className="flex flex-wrap gap-2 max-h-36 overflow-y-auto pr-1 custom-scrollbar mb-6">
                {filtered.map((d) => (
                  <button
                    key={d.name}
                    type="button"
                    onClick={() => setSelectedDistrict(d.name)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                      selectedDistrict === d.name
                        ? "bg-[color:var(--color-neotel-teal-accent)] text-[color:var(--color-neotel-teal)] font-bold shadow-md"
                        : "bg-white/10 text-white/80 hover:bg-white/20 hover:text-white"
                    }`}
                  >
                    {d.name}
                  </button>
                ))}
              </div>

              {/* Status Display Card */}
              <div className="bg-gradient-to-r from-[color:var(--color-neotel-teal-secondary)]/30 to-[color:var(--color-neotel-teal-accent)]/20 border border-[color:var(--color-neotel-teal-accent)]/40 rounded-xl p-5 text-left flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[color:var(--color-neotel-teal-accent)]/20 border border-[color:var(--color-neotel-teal-accent)] text-[color:var(--color-neotel-teal-accent)] flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-lg font-bold text-white">
                      {matched.name} District
                    </h3>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[color:var(--color-neotel-teal-accent)] text-[color:var(--color-neotel-teal)] text-xs font-bold">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      {matched.status}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-white/80">
                    Service Type: <strong className="text-white">{matched.type}</strong>
                  </p>
                  <p className="mt-2 text-xs text-[color:var(--color-neotel-teal-slate)]">
                    Full 5G Plus speed, unlimited home fiber, and ultra-high speed mobile connections are live in {matched.name}.
                  </p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
