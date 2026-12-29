import React from "react";
import SiteShell from "@/components/SiteShell";

export const metadata = { title: "About Us" };

export default function AboutUsPage() {
  const linkedinUrl = "https://www.linkedin.com/in/deepakkhanna23/";

  return (
    <SiteShell className="bg-white">
      <div className="w-full">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/static/media/AboutUS1.4c34d9d1894eb642ab26.png"
          alt="Brand Banner"
          className="w-full h-auto block object-cover"
        />
      </div>

      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <h1 className="text-3xl sm:text-4xl lg:text-[40px] font-bold text-black">
              About Us
            </h1>
            <p className="mt-4 text-[15px] text-gray-800 leading-relaxed text-justify sm:text-center">
              <strong>Neotel</strong> is a telecommunications leader based in
              Nauru, committed to transforming the way the world connects. We
              leverage cutting-edge technology and global partnerships to
              deliver innovative, reliable, and secure communication solutions.
              Our mission is to bring world-class connectivity to every corner
              of the globe, starting from our roots in Nauru.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="md:col-span-5 flex justify-center md:justify-end">
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="Profile Picture - Click to view LinkedIn profile"
                className="group relative block rounded-full p-2 transition-transform duration-300 hover:scale-[1.02]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/static/media/Deepak.cee891a14935fd4b45f0.jpeg"
                  alt="Seiuli Deepak Khanna"
                  className="w-64 h-64 sm:w-80 sm:h-80 lg:w-[360px] lg:h-[360px] rounded-full object-cover border-[5px] border-[#f0f0f0] group-hover:border-[#0077B5] shadow-lg transition-all duration-300"
                />
                <span className="absolute bottom-5 right-5 w-11 h-11 rounded-full bg-[#0077B5] group-hover:bg-[#005885] text-white flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-110">
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                  </svg>
                </span>
              </a>
            </div>

            <div className="md:col-span-7 text-left space-y-4">
              <h2 className="text-2xl sm:text-[28px] font-semibold text-black text-center md:text-left leading-tight">
                Vision Statement from our CEO
              </h2>
              <p className="text-[15px] text-gray-800 leading-relaxed">
                In today&apos;s fast-paced world, telecommunication is more than
                just a tool for connectivity—it is the backbone of national
                growth and progress. It plays a vital role in driving economic
                development and uplifting key sectors such as social welfare,
                education, commerce, healthcare and employment.
              </p>
              <p className="text-[15px] text-gray-800 leading-relaxed">
                At Neotel, we take immense pride in being a catalyst for this
                transformation in Nauru. As your trusted 4G+ and 5G+ network
                provider, we are committed to delivering reliable, affordable
                and high-speed voice and data services across every district.
                Our focus on service quality ensures that every citizen of Nauru
                can experience seamless connectivity, unlocking opportunities for
                growth and innovation.
              </p>
              <p className="text-[15px] text-gray-800 leading-relaxed">
                Our vision extends beyond technology; it is about empowering
                our community. By bringing high-speed internet directly to your
                doorstep through our fiber-to-home service, we are ensuring
                access to the world&apos;s possibilities while also creating
                meaningful employment opportunities for the people of Nauru. Our
                commitment to nurturing local talent and fostering professional
                growth reflects our dedication to building a brighter, more
                connected future for NAURU.
              </p>
              <p className="text-[15px] text-gray-800 leading-relaxed">
                As we continue this journey, I extend my heartfelt gratitude to
                the people of Nauru for trusting us to be a part of your lives.
                Together, we will shape a future where technology empowers every
                individual and contributes to the prosperity of NAURU.
              </p>

              <div className="pt-6 text-[15px] text-black text-center md:text-left">
                <div className="inline-block border-t-2 border-[#E8E8EB] pt-4 text-center md:text-left">
                  <p className="font-bold">Seiuli Deepak Khanna</p>
                  <p>CEO and Director</p>
                  <p>Telikom Nauru Corporation (Neotel)</p>
                </div>
              </div>

              <div className="pt-2 flex justify-center md:justify-start">
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#0077B5] text-[#0077B5] hover:bg-[#0077B5] hover:text-white font-medium text-sm transition-colors"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                  </svg>
                  <span>Connect on LinkedIn</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
