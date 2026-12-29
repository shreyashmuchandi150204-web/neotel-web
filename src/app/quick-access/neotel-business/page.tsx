import React from "react";
import Link from "next/link";
import SiteShell from "@/components/SiteShell";

export const metadata = { title: "Neotel Business" };

export default function NeotelBusinessPage() {
  return (
    <SiteShell className="bg-white">
      <div className="w-full">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/static/media/NeotellBussinessBG.141db28249fc13486dd9.png"
          alt="Brand Banner"
          className="w-full h-auto block object-cover"
        />
      </div>

      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-[700px] mx-auto mb-16">
            <h1 className="text-3xl sm:text-[40px] font-bold text-black">
              Neotel Business Products
            </h1>
            <p className="mt-4 text-[15px] text-gray-800 leading-relaxed">
              We are Neotel - a multicultural team of forward-thinking
              innovators pushing the boundaries of what’s possible in
              telecommunications. Rooted in Nauru with a global reach, we are
              committed to delivering cutting-edge solutions that meet the
              evolving needs of our customers and communities worldwide.
            </p>
          </div>

          <div className="space-y-16">
            {/* 1. Business Communication Solutions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
              <div className="flex justify-center md:justify-end">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/static/media/bussinessCard1.1dfb8c422e628a60668b.png"
                  alt="Business Communication Solutions"
                  className="w-full md:w-4/5 rounded-2xl shadow-md object-cover"
                />
              </div>
              <div className="space-y-4">
                <h2 className="text-3xl sm:text-4xl font-bold text-black leading-tight">
                  Business Communication Solutions
                </h2>
                <ul className="list-disc pl-5 space-y-2.5 text-[15px] text-gray-800">
                  <li>
                    <strong>VoIP (Voice over Internet Protocol):</strong>{" "}
                    High-quality voice services that allow businesses to make
                    calls over the internet, reducing costs and increasing
                    scalability.
                  </li>
                  <li>
                    <strong>Unified Communications:</strong> Combine voice,
                    video, messaging, and collaboration tools in one platform,
                    improving team productivity and customer engagement.
                  </li>
                  <li>
                    <strong>Business Phone Systems:</strong> Customized phone
                    systems designed for small, medium, and large enterprises,
                    offering features like call forwarding, voicemail-to-email,
                    and auto attendants.
                  </li>
                  <li>
                    <strong>Cloud PBX:</strong> A cloud-based phone system that
                    provides flexibility and features like remote working
                    support, multi-device compatibility, and cost-efficiency.
                  </li>
                </ul>
              </div>
            </div>

            {/* 2. Internet & Data Solutions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
              <div className="space-y-4 order-2 md:order-1">
                <h2 className="text-3xl sm:text-4xl font-bold text-black leading-tight">
                  Internet &amp; Data Solutions
                </h2>
                <ul className="list-disc pl-5 space-y-2.5 text-[15px] text-gray-800">
                  <li>
                    <strong>Business Internet Packages:</strong> High-speed,
                    reliable internet connections designed to meet the needs of
                    modern businesses, including fiber-optic and dedicated
                    broadband solutions
                  </li>
                  <li>
                    <strong>Private Networks (VPN):</strong> Secure and private
                    connections for businesses, ensuring data protection and
                    safe communication across remote locations
                  </li>
                  <li>
                    <strong>MPLS (Multiprotocol Label Switching):</strong>{" "}
                    Enterprise-level network solution that prioritizes and
                    routes data efficiently to optimize network performance.
                  </li>
                  <li>
                    <strong>Managed Wi-Fi:</strong> Scalable, high-performance
                    Wi-Fi networks tailored for businesses, providing secure
                    connections across large premises
                  </li>
                </ul>
              </div>
              <div className="flex justify-center md:justify-start order-1 md:order-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/static/media/bussinessCard2.1f2d7dcc4503fe2c7da3.png"
                  alt="Internet & Data Solutions"
                  className="w-full md:w-4/5 rounded-2xl shadow-md object-cover"
                />
              </div>
            </div>

            {/* 3. Cloud And IT Services */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
              <div className="flex justify-center md:justify-end">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/static/media/bussinessCard3.c66b4002acb5dde5a0da.png"
                  alt="Cloud And IT Services"
                  className="w-full md:w-4/5 rounded-2xl shadow-md object-cover"
                />
              </div>
              <div className="space-y-4">
                <h2 className="text-3xl sm:text-4xl font-bold text-black leading-tight">
                  Cloud And IT Services
                </h2>
                <ul className="list-disc pl-5 space-y-2.5 text-[15px] text-gray-800">
                  <li>
                    <strong>Cloud Hosting:</strong> Scalable cloud
                    infrastructure to host websites, apps, and databases, with
                    top-tier security and uptime.
                  </li>
                  <li>
                    <strong>Data Backup and Recovery:</strong> Secure data
                    backup solutions that ensure business continuity and prevent
                    data loss during unexpected incidents.
                  </li>
                  <li>
                    <strong>Cloud Storage:</strong> Reliable and secure
                    cloud-based storage services, ideal for businesses that
                    require flexible, cost-effective data management.
                  </li>
                  <li>
                    <strong>Managed IT Services:</strong> Comprehensive IT
                    support and maintenance to ensure your systems and devices
                    run smoothly, including remote troubleshooting and on-site
                    support.
                  </li>
                </ul>
              </div>
            </div>

            {/* 4. Mobile Solutions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
              <div className="space-y-4 order-2 md:order-1">
                <h2 className="text-3xl sm:text-4xl font-bold text-black leading-tight">
                  Mobile Solutions
                </h2>
                <ul className="list-disc pl-5 space-y-2.5 text-[15px] text-gray-800">
                  <li>
                    <strong>Mobile Plans for Businesses:</strong> Tailored
                    mobile service packages for businesses, with options for
                    bulk data, unlimited calling, and flexible international
                    roaming.
                  </li>
                  <li>
                    <strong>Business Mobile Applications:</strong> Customized
                    mobile apps designed to streamline business operations, such
                    as booking systems, customer management, and internal
                    communication apps.
                  </li>
                </ul>
              </div>
              <div className="flex justify-center md:justify-start order-1 md:order-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/static/media/bussinessCard4.d4cd5122572fc3896dda.png"
                  alt="Mobile Solutions"
                  className="w-full md:w-4/5 rounded-2xl shadow-md object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Enterprise Security Solutions Banner */}
      <section className="relative w-full overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/static/media/NeotelBussinesBG2.ce8a4167f218dd7c42d9.png"
          alt="Enterprise Security Solutions"
          className="w-full min-h-[340px] object-cover"
        />
        <div className="md:absolute md:inset-0 bg-[#182246] md:bg-gradient-to-r md:from-black/75 md:via-black/50 md:to-transparent flex items-center">
          <div className="max-w-[1160px] mx-auto w-full px-6 py-8 md:py-0">
            <div className="max-w-lg text-white space-y-3">
              <h2 className="text-2xl sm:text-4xl font-bold leading-tight">
                Enterprise Security Solutions
              </h2>
              <ul className="list-disc pl-5 space-y-2 text-sm text-white/95">
                <li>
                  <strong>Cybersecurity Services:</strong> Comprehensive
                  security solutions to protect business networks, data, and
                  devices from cyber threats, including firewalls, encryption,
                  and malware protection.
                </li>
                <li>
                  <strong>Endpoint Protection:</strong> Protection for all
                  devices used by employees (laptops, smartphones, etc.) to
                  prevent data breaches and unauthorized access.
                </li>
                <li>
                  <strong>Security Monitoring:</strong> Real-time monitoring of
                  business networks to detect and mitigate threats proactively.
                </li>
                <li>
                  <strong>Compliance Services:</strong> Help businesses comply
                  with industry regulations and standards, such as GDPR, HIPAA,
                  and others, through secure and certified solutions.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 6 & 7 Collaboration & Customer Support */}
      <section className="py-16 bg-white">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div className="flex justify-center md:justify-end">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/static/media/bussinessCard5.8615dd9681ca2a7665f0.png"
                alt="Business Collaboration Tools"
                className="w-full md:w-4/5 rounded-2xl shadow-md object-cover"
              />
            </div>
            <div className="space-y-4">
              <h2 className="text-3xl sm:text-4xl font-bold text-black leading-tight">
                Business Collaboration Tools
              </h2>
              <ul className="list-disc pl-5 space-y-2.5 text-[15px] text-gray-800">
                <li>
                  <strong>Video Conferencing:</strong> High-definition video
                  call solutions for remote meetings, with features like screen
                  sharing, recording, and chat functionality.
                </li>
                <li>
                  <strong>Team Collaboration Software:</strong> Integrated tools
                  for messaging, task management, file sharing, and document
                  collaboration to increase team productivity.
                </li>
                <li>
                  <strong>Project Management Software:</strong> Cloud-based
                  project management tools that help businesses manage
                  workflows, deadlines, and team collaboration effectively.
                </li>
              </ul>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div className="space-y-4 order-2 md:order-1">
              <h2 className="text-3xl sm:text-4xl font-bold text-black leading-tight">
                Customer Support Solutions
              </h2>
              <ul className="list-disc pl-5 space-y-2.5 text-[15px] text-gray-800">
                <li>
                  <strong>Call Centre Services:</strong> Scalable, cloud-based
                  solutions to manage customer support teams, including call
                  routing, ticketing systems, and automated responses.
                </li>
                <li>
                  <strong>Help Desk Solutions:</strong> Ticketing systems and
                  customer service platforms that help businesses deliver
                  outstanding support experiences.
                </li>
                <li>
                  <strong>Customer Relationship Management (CRM):</strong>{" "}
                  Software solutions that help businesses manage and analyse
                  customer interactions and data, improving relationships and
                  business growth.
                </li>
              </ul>
            </div>
            <div className="flex justify-center md:justify-start order-1 md:order-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/static/media/bussinessCard6.d874fe8d411b15035fda.png"
                alt="Customer Support Solutions"
                className="w-full md:w-4/5 rounded-2xl shadow-md object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 8. IoT Solutions Banner */}
      <section className="relative w-full overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/static/media/NeotelBussinessBG3.48a0bd11f20de956fe05.png"
          alt="IoT Solutions"
          className="w-full min-h-[320px] object-cover"
        />
        <div className="md:absolute md:inset-0 bg-[#182246] md:bg-gradient-to-r md:from-black/75 md:via-black/50 md:to-transparent flex items-center">
          <div className="max-w-[1160px] mx-auto w-full px-6 py-8 md:py-0">
            <div className="max-w-lg text-white space-y-3">
              <h2 className="text-2xl sm:text-4xl font-bold leading-tight">
                Internet of Things (IoT) Solutions
              </h2>
              <ul className="list-disc pl-5 space-y-2 text-sm text-white/95">
                <li>
                  <strong>IoT Device Management:</strong> Solutions for
                  businesses to manage, monitor, and secure their IoT devices,
                  from smart meters to connected sensors and wearables.
                </li>
                <li>
                  <strong>IoT Data Analytics:</strong> Advanced analytics
                  platforms to gather, analyse, and interpret data from IoT
                  devices to optimize business operations and decision-making.
                </li>
                <li>
                  <strong>Connected Business Solutions:</strong> Use of IoT to
                  automate processes, improve efficiency, and reduce costs (e.g.,
                  smart building solutions, supply chain monitoring, asset
                  management).
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 9 & 10 Analytics & Consultancy */}
      <section className="py-16 bg-white">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div className="flex justify-center md:justify-end">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/static/media/NeotelBussinessCard6.0589320a067085d726a7.png"
                alt="Business Analytics & Reporting Tools"
                className="w-full md:w-4/5 rounded-2xl shadow-md object-cover"
              />
            </div>
            <div className="space-y-4">
              <h2 className="text-3xl sm:text-4xl font-bold text-black leading-tight">
                Business Analytics &amp; Reporting Tools
              </h2>
              <ul className="list-disc pl-5 space-y-2.5 text-[15px] text-gray-800">
                <li>
                  <strong>Data Analytics Platforms:</strong> Business
                  intelligence tools that help organizations track performance,
                  generate insights, and make data-driven decisions.
                </li>
                <li>
                  <strong>Reporting Tools:</strong> Customizable reports on
                  sales, operations, customer behaviour, and more, helping
                  businesses track key performance indicators (KPIs).
                </li>
                <li>
                  <strong>Predictive Analytics:</strong> Leverage historical
                  data and advanced algorithms to forecast trends and optimize
                  business strategies.
                </li>
              </ul>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div className="space-y-4 order-2 md:order-1">
              <h2 className="text-3xl sm:text-4xl font-bold text-black leading-tight">
                Professional Services &amp; Consultancy
              </h2>
              <ul className="list-disc pl-5 space-y-2.5 text-[15px] text-gray-800">
                <li>
                  <strong>IT Consulting:</strong> Expert advice to help
                  businesses optimize their technology infrastructure, from
                  digital transformation strategies to system integration.
                </li>
                <li>
                  <strong>Project Management:</strong> Professional services to
                  ensure that IT projects are delivered on time and within
                  budget, from planning to execution.
                </li>
                <li>
                  <strong>Business Process Optimization:</strong> Consulting
                  to streamline and improve business operations, increase
                  productivity, and reduce costs.
                </li>
              </ul>
            </div>
            <div className="flex justify-center md:justify-start order-1 md:order-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/static/media/bussinessCard17.796eff7b10bf7d6867c4.png"
                alt="Professional Services & Consultancy"
                className="w-full md:w-4/5 rounded-2xl shadow-md object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 11. Why Choose Neotel Business Products */}
      <section className="relative w-full overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/static/media/NeotelBussinessBG4.d4b13af93b8f7b97d19a.png"
          alt="Why Choose Neotel Business Products"
          className="w-full min-h-[340px] object-cover"
        />
        <div className="md:absolute md:inset-0 bg-[#182246] md:bg-gradient-to-r md:from-black/75 md:via-black/50 md:to-transparent flex items-center">
          <div className="max-w-[1160px] mx-auto w-full px-6 py-8 md:py-0">
            <div className="max-w-lg text-white space-y-3">
              <h2 className="text-2xl sm:text-4xl font-bold leading-tight">
                Why Choose Neotel’s Business Products?
              </h2>
              <ul className="list-disc pl-5 space-y-2 text-sm text-white/95">
                <li>
                  <strong>Tailored Solutions:</strong> Our products are designed
                  to meet the unique needs of each business, whether you are a
                  small startup or a large enterprise.
                </li>
                <li>
                  <strong>Reliable &amp; Secure:</strong> With Neotel’s advanced
                  technologies, you can rely on high uptime, data security, and
                  scalability.
                </li>
                <li>
                  <strong>Customer-Centric:</strong> We offer dedicated support
                  to help you choose the right products and ensure smooth
                  implementation.
                </li>
                <li>
                  <strong>Innovation:</strong> We constantly evolve and innovate
                  our product offerings to ensure your business stays ahead of
                  the curve in an ever-changing digital landscape.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CEO CTA */}
      <section className="py-14 bg-white">
        <div className="max-w-[1000px] mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-6 space-y-3 text-center md:text-left">
            <p className="text-base text-gray-800">
              For more information on our business products or to get started,
              please contact us.
            </p>
            <div className="text-[15px] font-semibold text-gray-900">
              <p>Seiuli Deepak Khanna</p>
              <p>CEO &amp; Director</p>
              <p>Telikom Nauru Corporation t/a Neotel</p>
            </div>
            <div className="pt-2">
              <Link
                href="/help-at-hand/contact-us"
                className="inline-block font-bold text-[#253A7D] hover:underline"
              >
                Contact Us →
              </Link>
            </div>
          </div>
          <div className="md:col-span-6 flex justify-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/static/media/DeepakImage.77a46d93c6d5184089ca.JPG"
              alt="Seiuli Deepak Khanna"
              className="w-72 h-72 rounded-2xl object-cover shadow-lg border border-[#E8E8EB]"
            />
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
