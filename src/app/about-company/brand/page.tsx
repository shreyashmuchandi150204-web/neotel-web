import React from "react";
import SiteShell from "@/components/SiteShell";

export const metadata = { title: "The Brand" };

export default function BrandPage() {
  return (
    <SiteShell className="bg-white">
      <div className="w-full">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/static/media/BrandBgImage.c986edb5e235e3e7677c.png"
          alt="Brand Banner"
          className="w-full h-auto block object-cover"
        />
      </div>

      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <h1 className="text-3xl sm:text-4xl font-bold text-black">
              The Brand
            </h1>
          </div>

          <div className="mt-10 space-y-5 text-base text-gray-800 leading-relaxed text-justify">
            <p>
              Neotel is reimagining the power of connectivity with innovation,
              accessibility, and reliability. Rooted in Nauru and aiming to
              become the preferred Network of the Pacific, we are the fastest 5G
              Plus network, ensuring that individuals, businesses, and
              communities stay seamlessly connected, no matter where they are.
            </p>
            <p>
              At our core, we bridge the digital divide, making cutting-edge
              technology affordable and accessible to all. Through strategic
              partnerships and state-of-the-art security protocols, we deliver
              high-performance, secure, and customer-centric solutions designed
              for the modern world.
            </p>
            <p>
              We believe in unleashing innovation to push the boundaries of
              what&apos;s possible, empowering our customers with borderless
              opportunities in the digital age. Neotel is not just a
              network—it&apos;s a future-driven ecosystem that ensures no one is
              left behind in the digital revolution. Wherever you are, we
              connect you to what matters most.
            </p>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
