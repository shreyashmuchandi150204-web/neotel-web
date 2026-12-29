import React from "react";
import SiteShell from "@/components/SiteShell";

export const metadata = { title: "Management Team" };

export default function ManagementTeamPage() {
  return (
    <SiteShell className="bg-white">
      <div className="w-full">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/static/media/managemntBgImage.8ba6ffafb801d12fbb73.png"
          alt="Brand Banner"
          className="w-full h-auto block object-cover"
        />
      </div>

      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-[700px] mx-auto space-y-4">
            <h1 className="text-3xl sm:text-4xl font-bold text-black">
              Our Team
            </h1>
            <p className="text-[15px] text-gray-800 leading-relaxed">
              We are a team of dynamic change-makers passionate about bringing
              world-class telecommunication services to our home island of Nauru
              and other Pacific nations.
            </p>
            <p className="text-[15px] text-gray-800 leading-relaxed">
              Our leadership team consists of industry veterans who bring
              extensive knowledge and decades of experience in
              telecommunications to make Neotel the leading telecom network of
              the Pacific. Seiuli Deepak Khanna, our CEO and Director, leads
              with a vision to transform global connectivity, guiding Neotel to
              the forefront of the industry with strategic insight and
              innovative thinking.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-12 gap-10 items-center max-w-4xl mx-auto">
            <div className="md:col-span-6 flex justify-center">
              <div className="p-4 rounded-3xl bg-[#F7F7FA] border border-[#E8E8EB] shadow-md transition-shadow duration-300 hover:shadow-xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/static/media/Deepak.cee891a14935fd4b45f0.jpeg"
                  alt="Seiuli Deepak Khanna"
                  className="w-64 h-64 sm:w-80 sm:h-80 rounded-full object-cover ring-2 ring-white transition-transform duration-300 hover:scale-105"
                />
              </div>
              <div className="mt-3 text-center">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4A59A7]">
                  Chief Executive Officer
                </p>
              </div>
            </div>

            <div className="md:col-span-6 space-y-4 text-left">
              <h2 className="text-2xl sm:text-3xl font-medium text-black">
                Seiuli Deepak Khanna
              </h2>
              <p className="text-[15px] text-gray-800 leading-relaxed">
                Deepak is an experienced entrepreneur with 25 years in the
                telecommunications industry and a track record across regions
                such as Australia, India, Asia Pacific, Africa, the Middle East,
                and South America. Specializing in market expansion, he has
                successfully led businesses in seven countries, with a focus on
                the Pacific region.
              </p>
              <p className="text-[15px] text-gray-800 leading-relaxed">
                His expertise spans strategic planning, operations management,
                business development, supply chain management, organizational
                development, financial management, negotiation, telecom
                consultancy, and building strategic relationships.
              </p>
              <p className="text-[15px] text-gray-800 leading-relaxed">
                Deepak’s significant contributions to the telecom industry have
                earned him recognition through the Global Talent Alumni award
                from Australia and the esteemed President’s Medal of Honour,
                Vanuatu’s highest civilian accolade
              </p>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
