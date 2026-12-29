import React from "react";
import SiteShell from "@/components/SiteShell";
import { PRESS_RELEASES } from "@/lib/neotel-data";

export const metadata = { title: "Press Release" };

export default function PressReleasePage() {
  return (
    <SiteShell className="bg-white">
      <div className="w-full">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/static/media/pressReleaseBg.a787d59088e4e906101c.png"
          alt="Brand Banner"
          className="w-full h-auto block object-cover"
        />
      </div>

      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <h1 className="text-3xl sm:text-4xl font-bold text-black">
              Press Release
            </h1>
            <p className="mt-4 text-sm sm:text-base text-gray-800 leading-relaxed">
              Stay informed with the latest news from Neotel. Our press releases
              cover new innovations, partnerships, and key initiatives as we
              continue to lead the telecommunications industry into the future.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {PRESS_RELEASES.map((item) => (
              <a
                key={item.heading}
                href={item.fbLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-white rounded-2xl border border-[#E8E8EB] shadow-[0_8px_24px_-8px_rgba(35,58,126,0.12)] hover:shadow-[0_18px_40px_-12px_rgba(74,89,167,0.24)] hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col"
              >
                <div className="aspect-[16/10] overflow-hidden bg-gray-100">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.image}
                    alt={item.heading}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col text-left">
                  <h2 className="text-base font-bold text-black group-hover:text-[#4A59A7] transition-colors">
                    {item.heading}
                  </h2>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
