import React from "react";
import SiteShell from "@/components/SiteShell";

export const metadata = { title: "Who We Are" };

export default function WhoWeArePage() {
  return (
    <SiteShell className="bg-white">
      <div
        className="w-full h-[260px] sm:h-[360px] md:h-[400px] bg-cover bg-center"
        style={{
          backgroundImage:
            "url(/static/media/whoweare.b6e56265b9ceeb6986a0.png)",
        }}
      />

      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-[700px] mx-auto mb-16">
            <h1 className="text-3xl sm:text-[40px] font-bold text-black">
              Network of the Pacific
            </h1>
            <p className="mt-4 text-[15px] text-gray-800 leading-relaxed">
              We are Neotel - a multicultural team of forward-thinking
              innovators pushing the boundaries of what’s possible in
              telecommunications. Rooted in Nauru with a global reach, we are
              committed to delivering cutting-edge solutions that meet the
              evolving needs of our customers and communities worldwide.
            </p>
          </div>

          <div className="space-y-16 sm:space-y-20">
            {/* Section 1 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
              <div className="flex justify-center md:justify-end">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <div className="group">
                  <img
                    src="/static/media/whowearecard1.4f86472cb635d41ae29d.jpg"
                    alt="Unleashing Innovation"
                    className="w-full md:w-4/5 rounded-2xl shadow-md object-cover transition-transform duration-300 group-hover:scale-[1.01]"
                  />
                </div>
              </div>
              <div className="space-y-3 max-w-md">
                <h2 className="text-3xl sm:text-[40px] font-bold text-black leading-tight">
                  Unleashing
                  <br />
                  Innovation
                </h2>
                <p className="text-[15px] text-gray-800 leading-relaxed">
                  At Neotel, we are at the forefront of technological
                  excellence, creating high-quality and affordable
                  customer-centric solutions.
                </p>
                <p className="text-[15px] text-gray-800 leading-relaxed">
                  Powered by Starlink, we are the fastest 5G Plus network in
                  Nauru, committed to deliver new-age connectivity that meets
                  evolving needs while remaining accessible to all.
                </p>
              </div>
            </div>

            {/* Section 2 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
              <div className="space-y-3 max-w-md md:ml-auto order-2 md:order-1">
                <h2 className="text-3xl sm:text-[40px] font-bold text-black leading-tight">
                  Bridging the Digital Divide
                </h2>
                <p className="text-[15px] text-gray-800 leading-relaxed">
                  By leveraging advanced technology and strategic partnerships,
                  we are shaping a world of borderless connectivity.
                </p>
                <p className="text-[15px] text-gray-800 leading-relaxed">
                  Our network empowers individuals, businesses, and communities
                  to thrive in the digital age, enabling seamless collaboration
                  and growth no matter where they are.
                </p>
              </div>
              <div className="flex justify-center md:justify-start order-1 md:order-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <div className="group">
                  <img
                    src="/static/media/whowearecard2.3ff1484d83499994b9bc.jpg"
                    alt="Bridging the Digital Divide"
                    className="w-full md:w-4/5 rounded-2xl shadow-md object-cover transition-transform duration-300 group-hover:scale-[1.01]"
                  />
                </div>
              </div>
            </div>

            {/* Section 3 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
              <div className="flex justify-center md:justify-end">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <div className="group">
                  <img
                    src="/static/media/bussinessCard4.d4cd5122572fc3896dda.png"
                    alt="Future of Connectivity"
                    className="w-full md:w-4/5 rounded-2xl shadow-md object-cover transition-transform duration-300 group-hover:scale-[1.01]"
                  />
                </div>
              </div>
              <div className="space-y-3 max-w-md">
                <h2 className="text-3xl sm:text-[40px] font-bold text-black leading-tight">
                  Future of
                  <br />
                  Connectivity
                </h2>
                <p className="text-[15px] text-gray-800 leading-relaxed">
                  We prioritize building connections you can count on, wherever
                  you are. Designed to be fast, reliable and secure, our
                  services meet the highest standards of performance and safety.
                </p>
                <p className="text-[15px] text-gray-800 leading-relaxed">
                  Every connection we make is backed by cutting-edge security
                  protocols to safeguard your privacy and peace of mind.
                </p>
              </div>
            </div>

            {/* Section 4 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
              <div className="space-y-3 max-w-md md:ml-auto order-2 md:order-1">
                <h2 className="text-3xl sm:text-[40px] font-bold text-black leading-tight">
                  Affordable And Accessible Services
                </h2>
                <p className="text-[15px] text-gray-800 leading-relaxed">
                  Our services are designed to deliver exceptional value without
                  compromising on performance.
                </p>
                <p className="text-[15px] text-gray-800 leading-relaxed">
                  By making advanced telecommunications affordable, we are
                  breaking barriers to ensure that no one is left behind in the
                  digital revolution.
                </p>
              </div>
              <div className="flex justify-center md:justify-start order-1 md:order-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <div className="group">
                  <img
                    src="/static/media/whowearecard3.e4bfd6853698065fdb57.jpg"
                    alt="Affordable And Accessible Services"
                    className="w-full md:w-4/5 rounded-2xl shadow-md object-cover transition-transform duration-300 group-hover:scale-[1.01]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
