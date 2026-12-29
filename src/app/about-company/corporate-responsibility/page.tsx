import React from "react";
import SiteShell from "@/components/SiteShell";

export const metadata = { title: "Corporate Responsibility" };

export default function CorporateResponsibilityPage() {
  return (
    <SiteShell className="bg-white">
      <div className="w-full">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/static/media/corporateTopImage.cf69379a4c626dc8ee06.png"
          alt="Brand Banner"
          className="w-full h-auto block object-cover"
        />
      </div>

      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <h1 className="text-3xl sm:text-5xl font-bold text-black">
              Corporate Responsibility
            </h1>
            <p className="mt-4 text-sm sm:text-base text-gray-800 leading-relaxed">
              At Neotel, we believe in making a positive impact beyond our
              business. Our corporate responsibility initiatives focus on
              Health, Education, Sports, and Environment. We are dedicated to
              creating a healthier, more educated, and environmentally
              sustainable world.
            </p>
            <h2 className="mt-10 text-2xl sm:text-4xl font-bold text-black leading-tight">
              Core Values Driving
              <br />
              Our Corporate Responsibility
            </h2>
          </div>

          <div className="mt-14 space-y-16">
            {/* Respect for the Environment */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
              <div className="flex justify-center md:justify-end">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/static/media/coporateImage.6d6a044416b9fcbf3f31.png"
                  alt="Respect for the Environment"
                  className="w-full md:w-4/5 rounded-2xl shadow-md object-cover"
                />
              </div>
              <div className="space-y-3 max-w-md">
                <h3 className="text-3xl font-bold text-black leading-tight">
                  Respect for
                  <br />
                  the Environment
                </h3>
                <p className="text-sm text-gray-800 leading-relaxed">
                  Neotel adopts environment-friendly practices across all our
                  operations, including reducing energy consumption, minimizing
                  waste, and supporting renewable energy initiatives
                </p>
                <ul className="space-y-2 text-sm text-gray-800 list-disc pl-5">
                  <li>
                    We actively invest in technologies and processes that are
                    comparatively more environment friendly. For example, we use
                    renewable energy sources like solar panels as the primary
                    source to power up our sites supported by battery, grid and
                    generators.
                  </li>
                  <li>
                    Our products and services are designed with the environment
                    in mind, ensuring that they are energy-efficient and built
                    to last.
                  </li>
                </ul>
              </div>
            </div>

            {/* Giving Back to the community */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
              <div className="space-y-3 max-w-md md:ml-auto order-2 md:order-1">
                <h3 className="text-3xl font-bold text-black leading-tight">
                  Giving Back to
                  <br />
                  the community
                </h3>
                <p className="text-sm text-gray-800 leading-relaxed">
                  Our community is at the heart of everything we do, and we’re
                  dedicated to giving back. By partnering with local
                  organizations, non-profits, and charitable causes, we strive to
                  make a real difference in the lives of those who need it most.
                </p>
                <ul className="space-y-2 text-sm text-gray-800 list-disc pl-5">
                  <li>
                    Community Engagement: We sponsor sports programs,
                    educational programs and offer scholarships to support the
                    local community in Nauru.
                  </li>
                  <li>
                    Employee Volunteering: Our employees are encouraged to take
                    part in volunteer opportunities and charitable initiatives
                    that contribute to social well-being
                  </li>
                </ul>
              </div>
              <div className="flex justify-center md:justify-start order-1 md:order-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/static/media/trasnformation.cd81831368be51e802d2.png"
                  alt="Giving Back to the community"
                  className="w-full md:w-4/5 rounded-2xl shadow-md object-cover"
                />
              </div>
            </div>

            {/* Ethical Business Practices */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
              <div className="flex justify-center md:justify-end">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <div className="group">
                  <img
                    src="/static/media/CorporateRresponsibilityCard3.008e958fb8ab2ed5f18b.jpg"
                    alt="Ethical Business"
                    className="w-full md:w-4/5 rounded-2xl shadow-md object-cover transition-transform duration-300 group-hover:scale-[1.01]"
                  />
                </div>
              </div>
              <div className="space-y-3 max-w-md">
                <h3 className="text-3xl font-bold text-black leading-tight">
                  Ethical Business
                </h3>
                <p className="text-sm text-gray-800 leading-relaxed">
                  We operate with the highest standards of integrity, ensuring
                  that all our actions and decisions reflect our core values of
                  transparency, fairness, and accountability.
                </p>
                <ul className="space-y-2 text-sm text-gray-800 list-disc pl-5">
                  <li>
                    Anti-Corruption and Fair Trade: Neotel adheres to strict
                    anti-corruption policies and works with partners and
                    suppliers who uphold ethical practices.
                  </li>
                  <li>
                    Diversity and Inclusion: We champion diversity and foster an
                    inclusive workplace where all employees, regardless of
                    background, feel valued and respected.
                  </li>
                </ul>
              </div>
            </div>

            {/* Well-being & Sustainable Partnerships */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
              <div className="space-y-4 max-w-md md:ml-auto order-2 md:order-1">
                <h3 className="text-3xl font-bold text-black leading-tight">
                  Well-being &amp; Sustainable Partnerships
                </h3>
                <p className="text-sm text-gray-800 leading-relaxed">
                  We are always working to provide a safe, supportive, and
                  inclusive environment for our employees, offering competitive
                  benefits, opportunities for professional growth, and programs
                  designed to support mental and physical health. We provide
                  access to wellness programs that encourage work-life balance.
                </p>
                <p className="text-sm text-gray-800 leading-relaxed">
                  We are always collaborating with businesses, organizations,
                  and suppliers that share our commitment and vision for
                  sustainable practices, ethical behaviour, and social impact so
                  that we can together create a positive effect on the
                  environment, society, and economy.
                </p>
              </div>
              <div className="flex justify-center md:justify-start order-1 md:order-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/static/media/CorporateResponsibilityCard4.ac5324d22b2e4b74ca11.jpg"
                  alt="Well-being & Sustainable Partnerships"
                  className="w-full md:w-4/5 rounded-2xl shadow-md object-cover"
                />
              </div>
            </div>

            {/* Looking Ahead */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
              <div className="flex justify-center md:justify-end">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/static/media/CorporateReponsibilityCard5.7d0e49cc200588c8792a.jpg"
                  alt="Our Goals for the Future"
                  className="w-full md:w-4/5 rounded-2xl shadow-md object-cover"
                />
              </div>
              <div className="space-y-3 max-w-md">
                <h3 className="text-3xl font-bold text-black leading-tight">
                  Our Goals for
                  <br />
                  the Future
                </h3>
                <p className="text-sm text-gray-800 leading-relaxed">
                  We are constantly striving to improve our corporate
                  responsibility efforts. Looking ahead, we are committed to:
                </p>
                <ul className="space-y-2 text-sm text-gray-800 list-disc pl-5">
                  <li>
                    Expanding our community outreach programs and supporting
                    sports, health and education sectors
                  </li>
                  <li>Increasing employee volunteer hours.</li>
                  <li>
                    Ensuring that all of our products and services meet the
                    highest environmental and ethical standards.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CSR Banner */}
      <section className="relative w-full overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/static/media/CorporateReponsibilityCard6.b3ea4b4cde1478a02b7d.jpg"
          alt="Brand Banner"
          className="w-full min-h-[280px] object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-transparent flex items-center">
          <div className="max-w-[1160px] mx-auto w-full px-6 sm:px-10">
            <div className="max-w-md text-white space-y-3">
              <h2 className="text-2xl sm:text-4xl font-bold leading-tight">
                Our Goals for
                <br />
                the Future
              </h2>
              <p className="text-sm text-white/90 leading-relaxed">
                We encourage our customers, partners, and employees to join us
                in making a difference. If you want to learn more about our
                corporate responsibility initiatives or get involved, please
                feel free to reach out to:
              </p>
              <p className="text-sm font-bold">Email: csr@neotel.nr</p>
              <p className="text-sm font-bold">Phone: +674 2222123</p>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
