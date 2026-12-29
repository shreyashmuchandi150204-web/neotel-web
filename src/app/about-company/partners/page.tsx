import React from "react";
import SiteShell from "@/components/SiteShell";
import { PARTNERS_LIST } from "@/lib/neotel-data";

export const metadata = { title: "Our Partners" };

export default function PartnersPage() {
  return (
    <SiteShell className="bg-white">
      <div className="w-full">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/static/media/partnersBgImage.1816f0d642018dfe7949.png"
          alt="Brand Banner"
          className="w-full h-auto block object-cover"
        />
      </div>

      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <h1 className="text-3xl sm:text-4xl font-bold text-black">
              Our Partners
            </h1>
            <p className="mt-4 text-base text-gray-800 leading-relaxed">
              At Neotel, we thrive on building strong connections—just like the
              ones we enable for our customers. We have partnered with global
              technology leaders like <strong>Nokia</strong>,{" "}
              <strong>Samsung</strong>, <strong>Apple</strong>,{" "}
              <strong>Blue Arcus</strong>, <strong>Motorola</strong>, and{" "}
              <strong>Starlink</strong> to bring you the most advanced,
              accessible and reliable telecommunications solutions. Together, we
              aim to make the world a little more connected.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {PARTNERS_LIST.map((partner) => (
              <a
                key={partner.title}
                href={partner.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-white rounded-2xl border border-[#E8E8EB] shadow-[0_8px_24px_-8px_rgba(35,58,126,0.12)] hover:shadow-[0_18px_40px_-12px_rgba(74,89,167,0.22)] hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col"
              >
                <div className="h-36 bg-[#F7F7FA] p-4 flex items-center justify-center border-b border-[#E8E8EB]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={partner.image}
                    alt={partner.title}
                    className="max-h-24 w-auto object-contain group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6 text-left flex-1">
                  <h2 className="text-lg font-bold text-black group-hover:text-[#4A59A7] transition-colors">
                    {partner.title}
                  </h2>
                  <p className="mt-2 text-sm text-gray-500 leading-relaxed">
                    {partner.description}
                  </p>
                </div>
              </a>
            ))}
          </div>

          <div className="mt-16 space-y-10 max-w-4xl mx-auto">
            <div className="bg-[#F7F7FA] rounded-2xl p-7 sm:p-9 border border-[#E8E8EB]">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#4052A6] mb-4">
                Why Do Our Partnerships Matter?
              </h2>
              <p className="text-base text-gray-800 leading-relaxed">
                Collaboration drives our success at Neotel. Our partners play a
                vital role in helping us deliver cutting-edge solutions, improve
                efficiency, and provide exceptional products and services to our
                customers. We carefully select partners who share our
                commitment to quality, reliability, and service excellence.
              </p>
              <ul className="mt-4 list-disc pl-6 space-y-1.5 text-base text-gray-800">
                <li>Deliver enhanced technology and services.</li>
                <li>
                  Expand into new markets and strengthen our global presence.
                </li>
                <li>Ensuring reliability and high-performance solutions</li>
              </ul>
              <p className="mt-4 text-base text-gray-800 leading-relaxed">
                Together, we’re shaping the future of connectivity with
                solutions that empower individuals, businesses, and communities
                worldwide.
              </p>
            </div>

            <div className="bg-[#F7F7FA] rounded-2xl p-7 sm:p-9 border border-[#E8E8EB]">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#4052A6] mb-4">
                Interested in Partnering with Us?
              </h2>
              <p className="text-base text-gray-800 leading-relaxed">
                We’re always looking to build new and exciting partnerships. If
                your organization shares our vision for innovation, quality, and
                customer excellence, we’d love to explore how we can
                collaborate. Reach out to us and let’s create something
                extraordinary together!
              </p>
              <ul className="mt-4 list-disc pl-6 space-y-1.5 text-base text-gray-800">
                <li>Email: partnerships@neotel.nr</li>
                <li>
                  Phone: <strong>+674 2222123</strong>
                </li>
              </ul>
              <p className="mt-4 text-base text-gray-800 leading-relaxed">
                Together, we’re shaping the future of connectivity with
                solutions that empower individuals, businesses, and communities
                worldwide.
              </p>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
