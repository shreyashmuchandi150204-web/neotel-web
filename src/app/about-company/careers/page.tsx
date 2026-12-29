import React from "react";
import Link from "next/link";
import {
  Briefcase,
  Building2,
  GraduationCap,
  Headphones,
  HeartHandshake,
  Megaphone,
  Settings,
  ShoppingBag,
  TrendingUp,
  Truck,
  Wallet,
  Wrench,
} from "lucide-react";
import SiteShell from "@/components/SiteShell";

export const metadata = { title: "Careers" };

const perks = [
  {
    title: "People First",
    description:
      "People are our greatest asset. From offering opportunities for career advancement to prioritizing work-life balance, we are committed to creating a supportive and inclusive workplace where every team member can thrive.",
    icon: HeartHandshake,
  },
  {
    title: "Competitive Compensation",
    description:
      "At Neotel, we value the health and happiness of our team. We offer competitive salaries, flexible work options and benefits tailored to each role to support the professional and personal well-being of our employees.",
    icon: Wallet,
  },
  {
    title: "Freedom to Grow",
    description:
      "With Neotel, you’ll have the freedom and support to explore new opportunities, develop your skills, and pursue your passions. Whether you’re looking to take on a new challenge or broaden your expertise, we provide the tools and mentorship to help you reach your full potential.",
    icon: TrendingUp,
  },
  {
    title: "Learning Never Stops",
    description:
      "We never know-it-all and understand that continuous learning is the key to personal and professional growth. Your curiosity is encouraged here and learning is seen as an essential part of your career journey.",
    icon: GraduationCap,
  },
  {
    title: "Largest Private-Public Partnership",
    description:
      "Join one of the largest Private-Public Partnership companies in Nauru where collaboration drives growth and innovation.",
    icon: Building2,
  },
];

const roles = [
  {
    title: "Retail Sales:",
    description:
      "Drive sales and build relationships with customers to deliver exceptional experiences in our retail stores.",
    icon: ShoppingBag,
  },
  {
    title: "Corporate Sales:",
    description:
      "Develop and manage business accounts, providing tailored telecom solutions for companies of all sizes.",
    icon: Briefcase,
  },
  {
    title: "Marketing:",
    description:
      "Lead creative marketing campaigns, build the brand presence and drive customer engagement through innovative strategies.",
    icon: Megaphone,
  },
  {
    title: "Distribution:",
    description:
      "Manage the distribution network, ensuring seamless delivery of products and services to all customers.",
    icon: Truck,
  },
  {
    title: "Finance:",
    description:
      "Oversee financial operations, budgeting, forecasting, and ensure sound financial management to support the growth of Neotel.",
    icon: Wallet,
  },
  {
    title: "Technical:",
    description:
      "Maintain and upgrade telecom infrastructure, ensuring all technical systems run smoothly and efficiently.",
    icon: Wrench,
  },
  {
    title: "Operations:",
    description:
      "Streamline operations to ensure optimal performance, overseeing day-to-day activities and improving operational efficiency.",
    icon: Settings,
  },
  {
    title: "Customer Care:",
    description:
      "Provide outstanding support to our customers, helping them with inquiries, troubleshooting and ensuring an excellent service experience.",
    icon: Headphones,
  },
];

export default function CareersPage() {
  return (
    <SiteShell className="bg-white">
      <div
        className="w-full h-[260px] sm:h-[360px] md:h-[460px] bg-cover bg-center"
        style={{
          backgroundImage:
            "url(/static/media/brandImage.c82ceb539bfc7ddecad5.png)",
        }}
      />

      {/* Intro Section */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div className="flex justify-center md:justify-end">
            <div className="max-w-md rounded-3xl bg-[#F7F7FA] p-1.5 ring-1 ring-[#E8E8EB]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/static/media/brandImage1.6f8fb314b481f20bb3ef.png"
                alt="Careers at Neotel"
                className="w-full md:w-4/5 rounded-2xl shadow-md object-cover"
              />
            </div>
          </div>
          <div className="space-y-4">
            <h1 className="text-3xl sm:text-4xl font-bold text-black">
              Career Opportunities with Neotel
            </h1>
            <p className="text-[15px] text-gray-800 leading-relaxed">
              At Neotel, our brand represents the future of connectivity. We
              stand for innovation, trust, and global reach.
            </p>
            <p className="text-[15px] text-gray-800 leading-relaxed">
              Our identity is built on the principles of technological
              excellence and customer-centric solutions, ensuring that every
              connection made through Neotel is reliable, fast, and secure.
            </p>
            <div className="pt-2">
              <Link
                href="/help-at-hand/contact-us"
                className="inline-flex items-center justify-center rounded-full bg-[#F8B413] hover:bg-[#e5a40f] text-black font-bold text-sm px-7 py-3 shadow-md transition-all hover:-translate-y-0.5"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Perks Section */}
      <section className="py-14 bg-[#F7F7FA]">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-black text-center mb-10">
            Perks of being with Neotel
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {perks.map((perk) => (
              <div
                key={perk.title}
                className="bg-white rounded-2xl p-6 border border-[#E8E8EB] shadow-[0_8px_24px_-8px_rgba(35,58,126,0.12)] flex flex-col group hover:-translate-y-1 hover:shadow-[0_18px_40px_-14px_rgba(35,58,126,0.22)] transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-full bg-[#4A59A7]/10 text-[#4A59A7] flex items-center justify-center mb-4">
                  <perk.icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-black mb-2">
                  {perk.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {perk.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Departments */}
      <section className="py-14 bg-white">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-black text-center mb-10">
            Explore Opportunities Across Teams
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {roles.map((role) => (
              <div
                key={role.title}
                className="bg-[#F7F7FA] rounded-2xl p-5 border border-[#E8E8EB] flex flex-col justify-between group hover:-translate-y-1 hover:border-[#4A59A7]/40 hover:shadow-[0_18px_40px_-14px_rgba(35,58,126,0.2)] transition-all duration-300"
              >
                <div>
                  <div className="w-11 h-11 rounded-xl bg-white text-[#4A59A7] border border-[#E8E8EB] flex items-center justify-center mb-3">
                    <role.icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-black mb-1.5">
                    {role.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {role.description}
                  </p>
                </div>

                <div className="mt-5">
                  <Link
                    href="/help-at-hand/contact-us"
                    className="inline-flex items-center justify-center rounded-lg bg-[#4A59A7] hover:bg-[#3B4A92] text-white text-xs font-semibold px-4 py-2 transition-colors"
                  >
                    View Jobs
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
