import React from "react";
import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";
import { NEOTEL_INFO } from "@/lib/neotel-data";

const PLAN_TABS = [
  "EGOW 4",
  "ITSIBAB 20",
  "EOKWOE 30",
  "EAPWE 45",
  "IYIBUR 89",
  "EAE 35",
  "NEO 5G ROUTER",
  "INI 49",
  "IUD 99",
];

export default function ValuePlanSection() {
  return (
    <section
      id="value-plan"
      className="w-full bg-[#141B38] text-white py-16 sm:py-20"
    >
      <div className="max-w-[1280px] mx-auto px-5 lg:px-8">
        {/* Centered Dark Section Header (matching Nafiab dark "Choose Your Internet Pack By Speed" band) */}
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-bold uppercase tracking-tight text-white">
            Discover Your Best Value Plan
          </h2>
          <p className="mt-3 text-sm sm:text-base text-white/75">
            Click any plan below or view the full plan chart to recharge and
            activate online.
          </p>
        </div>

        {/* Speed/Plan Selector Strip (matching Nafiab's row of white square cards inside the dark band) */}
        <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-9 gap-2.5">
          {PLAN_TABS.map((tab, idx) => (
            <Link
              key={tab}
              href="/buy"
              className={`rounded-xl py-3 px-2 text-center text-xs font-bold transition-all border ${
                idx === 0
                  ? "bg-white text-[#253A7D] border-[#F9B616] ring-2 ring-[#F9B616] shadow-md"
                  : "bg-white/95 hover:bg-white text-[#141B38] border-transparent hover:-translate-y-0.5 hover:shadow-md"
              }`}
            >
              {tab}
            </Link>
          ))}
        </div>

        {/* Nested Crisp White Card Container (matching Nafiab white detail card inside dark band) */}
        <div className="mt-10 bg-white text-gray-900 rounded-2xl p-6 sm:p-8 lg:p-10 shadow-[0_24px_60px_-18px_rgba(0,0,0,0.45)] ring-1 ring-white/60 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-7">
            <Link
              href="/buy"
              className="group block rounded-xl overflow-hidden bg-[#F7F7FA] p-1.5 border border-[#E8E8EB] hover:border-[#4A59A7] shadow-md transition-all"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/static/media/Neotel_HomepagePlan.bccb3bdcf248766a26e9.jpg"
                alt="Plan"
                className="w-full h-auto rounded-lg object-cover group-hover:scale-[1.01] transition-transform duration-300"
              />
            </Link>
          </div>

          <div className="lg:col-span-5 flex flex-col items-start text-left space-y-5">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#4A59A7]/10 text-[#4A59A7] text-xs font-bold uppercase tracking-wider">
              Neotel Voice App
            </span>

            <h3 className="text-xl sm:text-2xl lg:text-[26px] font-bold text-[#141B38] leading-snug">
              Download this app to make voice calls on the Neotel network from
              Android devices
            </h3>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={NEOTEL_INFO.apkDownloadUrl}
                download="Neotel 1.2.69 2.apk"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md bg-[#F9B616] hover:bg-[#e5a40f] text-black font-bold text-sm shadow-sm hover:-translate-y-0.5 transition-all"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Download App</span>
              </a>

              <Link
                href="/buy"
                className="inline-flex items-center gap-1.5 px-6 py-3.5 rounded-md bg-[#4A59A7] hover:bg-[#253A7D] text-white font-bold text-sm transition-colors"
              >
                <span>Recharge Now</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
