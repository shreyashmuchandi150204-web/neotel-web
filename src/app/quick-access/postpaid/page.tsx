"use client";

import React, { useState } from "react";
import SiteShell from "@/components/SiteShell";

const perks = [
  {
    image: "/static/media/prepaid1.190cb5401c2c41fa399e.png",
    title: "PAY BILL / RECHARGE",
    description:
      "Enjoy unlimited Broadband at ₹999 Up to 200 Mbps speed, unlimited calls & OTT app",
  },
  {
    image: "/static/media/prepaid2.0f775a516b0ae0a42497.png",
    title: "BUY NEW CONNECTION",
    description:
      "Enjoy unlimited Broadband at ₹999 Up to 200 Mbps speed, unlimited calls & OTT app",
  },
  {
    image: "/static/media/prepaid3.c1ca801686d739ef275a.png",
    title: "VIEW PLAN",
    description:
      "Enjoy unlimited Broadband at ₹999 Up to 200 Mbps speed, unlimited calls & OTT app",
  },
];

export default function PostpaidPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <SiteShell className="bg-white">
      <div className="w-full">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/static/media/postpaidBgImage.3d9af25957861b242fbe.png"
          alt="Brand Banner"
          className="w-full h-auto block object-cover"
        />
      </div>

      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto">
            <h1 className="text-3xl sm:text-[42px] font-bold text-[#333] text-center">
              Get a Postpaid Connection
            </h1>

            <div className="mt-10 bg-[#F7F7FA] rounded-2xl p-6 sm:p-8 border border-[#E8E8EB]">
              <h2 className="text-xl font-bold text-[#333] mb-6">
                Your Details
              </h2>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
                className="space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">
                      First Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="First Name"
                      className="w-full h-11 px-3.5 rounded-lg border border-gray-300 bg-white text-sm focus:border-[#4A59A7] focus:ring-2 focus:ring-[#4A59A7]/20 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">
                      Your Phone *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="Your Phone"
                      className="w-full h-11 px-3.5 rounded-lg border border-gray-300 bg-white text-sm focus:border-[#4A59A7] focus:ring-2 focus:ring-[#4A59A7]/20 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">
                      Your Email *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="Your Email"
                      className="w-full h-11 px-3.5 rounded-lg border border-gray-300 bg-white text-sm focus:border-[#4A59A7] focus:ring-2 focus:ring-[#4A59A7]/20 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">
                      Select Default *
                    </label>
                    <select
                      required
                      defaultValue="Product Inquiry"
                      className="w-full h-11 px-3.5 rounded-lg border border-gray-300 bg-white text-sm focus:border-[#4A59A7] focus:ring-2 focus:ring-[#4A59A7]/20 outline-none"
                    >
                      <option value="Product Inquiry">Product Inquiry</option>
                      <option value="Support Request">Support Request</option>
                      <option value="Feedback">Feedback</option>
                      <option value="General Inquiry">General Inquiry</option>
                      <option value="Others">Others</option>
                    </select>
                  </div>
                </div>

                {submitted && (
                  <p className="text-sm font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg px-4 py-2.5">
                    Thank you! Your postpaid inquiry has been recorded. Our
                    team will reach out shortly.
                  </p>
                )}

                <button
                  type="submit"
                  className="bg-[#DE0D0C] hover:bg-[#c00b0a] text-white font-semibold text-xs uppercase tracking-wider px-8 py-3.5 rounded-lg shadow-sm transition-colors cursor-pointer"
                >
                  Submit Message
                </button>
              </form>
            </div>
          </div>

          <div className="mt-16 text-center">
            <h2 className="text-3xl font-bold text-black">
              Perks of being with neotel
            </h2>
            <p className="mt-2 text-sm text-gray-600 max-w-xl mx-auto">
              Choose a Data Bundles service that suits your unique digital
              aspirations.
            </p>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
              {perks.map((perk) => (
                <div
                  key={perk.title}
                  className="group bg-white rounded-2xl border border-[#E8E8EB] shadow-[0_8px_24px_-8px_rgba(35,58,126,0.12)] hover:shadow-xl transition-all overflow-hidden text-left"
                >
                  <div className="h-60 bg-[#F7F7FA] p-4 flex items-center justify-center">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={perk.image}
                      alt={perk.title}
                      className="max-h-full w-auto object-contain"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-medium text-black group-hover:text-[#233A7E] transition-colors">
                      {perk.title}
                    </h3>
                    <p className="mt-2 text-sm text-gray-500">
                      {perk.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
