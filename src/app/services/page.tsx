import React from "react";
import Link from "next/link";
import { Download } from "lucide-react";
import SiteShell from "@/components/SiteShell";
import { NEOTEL_INFO } from "@/lib/neotel-data";

export const metadata = { title: "Services" };

export default function ServicesPage() {
  return (
    <SiteShell>
      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
          <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-bold uppercase tracking-tight text-black mb-8">
            Discover Your Best Value Plan
          </h1>

          <Link
            href="/buy"
            className="group block w-full max-w-2xl rounded-2xl overflow-hidden bg-white p-2 border border-[#E8E8EB] shadow-[0_12px_36px_-8px_rgba(37,58,125,0.2)] hover:border-[#4A59A7]/50 hover:shadow-[0_20px_48px_-10px_rgba(74,89,167,0.28)] transition-all duration-300"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/static/media/Neotel_HomepagePlan.bccb3bdcf248766a26e9.jpg"
              alt="Plan"
              className="w-full h-auto rounded-xl object-cover group-hover:scale-[1.01] transition-transform duration-300"
            />
          </Link>

          <p className="mt-8 text-lg sm:text-xl font-medium text-gray-800 max-w-2xl">
            Download this app to make voice calls on the Neotel network from
            Android devices
          </p>

          <a
            href={NEOTEL_INFO.apkDownloadUrl}
            download="Neotel 1.2.69 2.apk"
            className="mt-6 inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#F9B616] hover:bg-[#e5a40f] text-black font-bold text-base shadow-[0_8px_20px_-4px_rgba(249,182,22,0.5)] hover:-translate-y-0.5 transition-all"
          >
            <Download className="w-5 h-5" aria-hidden="true" />
            <span>Download App</span>
          </a>
        </div>
      </section>
    </SiteShell>
  );
}
