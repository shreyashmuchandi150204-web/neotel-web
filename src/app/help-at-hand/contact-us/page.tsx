"use client";

import React, { useState } from "react";
import Link from "next/link";
import SiteShell from "@/components/SiteShell";

export default function ContactUsPage() {
  const [form, setForm] = useState({
    firstName: "",
    phone: "674",
    email: "",
    inquiryType: "",
  });
  const [errors, setErrors] = useState({ phone: false, email: false });
  const [submitted, setSubmitted] = useState(false);

  const handlePhoneChange = (val: string) => {
    if (val.startsWith("674") && val.length <= 10 && /^\d+$/.test(val)) {
      setForm((prev) => ({ ...prev, phone: val }));
      setErrors((prev) => ({ ...prev, phone: false }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const phoneValid = form.phone.length === 10;
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email);
    setErrors({ phone: !phoneValid, email: !emailValid });
    if (phoneValid && emailValid) {
      setSubmitted(true);
    }
  };

  return (
    <SiteShell className="bg-white">
      <div className="w-full">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/static/media/contactUsBGImage.6040fa0f29107dda424e.png"
          alt="Brand Banner"
          className="w-full h-auto block object-cover"
        />
      </div>

      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Left Form */}
            <div className="lg:col-span-8">
              <h1 className="text-2xl sm:text-3xl font-bold text-[#333] mb-8">
                Get in Touch
              </h1>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1.5">
                      First Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.firstName}
                      onChange={(e) =>
                        setForm({ ...form, firstName: e.target.value })
                      }
                      placeholder="First Name"
                      className="w-full h-11 px-3.5 rounded-lg border border-gray-300 text-sm focus:border-[#3B4A92] focus:ring-2 focus:ring-[#3B4A92]/15 outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1.5">
                      Your Phone *
                    </label>
                    <input
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => handlePhoneChange(e.target.value)}
                      className="w-full h-11 px-3.5 rounded-lg border border-gray-300 text-sm focus:border-[#3B4A92] focus:ring-2 focus:ring-[#3B4A92]/15 outline-none"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-red-600">
                        Phone must be 674 followed by 7 digits
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1.5">
                      Your Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => {
                        setForm({ ...form, email: e.target.value });
                        setErrors((prev) => ({ ...prev, email: false }));
                      }}
                      placeholder="Your Email"
                      className="w-full h-11 px-3.5 rounded-lg border border-gray-300 text-sm focus:border-[#3B4A92] focus:ring-2 focus:ring-[#3B4A92]/15 outline-none"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-600">
                        Please enter a valid email address
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1.5">
                      Select Default *
                    </label>
                    <select
                      required
                      value={form.inquiryType}
                      onChange={(e) =>
                        setForm({ ...form, inquiryType: e.target.value })
                      }
                      className="w-full h-11 px-3.5 rounded-lg border border-gray-300 bg-white text-sm focus:border-[#3B4A92] focus:ring-2 focus:ring-[#3B4A92]/15 outline-none"
                    >
                      <option value="" disabled>
                        Select Default
                      </option>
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
                    Message received! Our customer care team will contact you
                    soon.
                  </p>
                )}

                <button
                  type="submit"
                  className="bg-[#3B4A92] hover:bg-[#2d3a78] text-white font-semibold text-xs uppercase tracking-wider px-8 py-3.5 rounded-lg shadow-sm transition-colors cursor-pointer"
                >
                  Submit Message
                </button>
              </form>
            </div>

            {/* Right Direct Contact */}
            <aside className="lg:col-span-4 bg-[#F7F7FA] rounded-2xl p-6 border border-[#E8E8EB] space-y-5">
              <div>
                <h2 className="text-lg font-bold text-black mb-1.5">
                  Direct Contact
                </h2>
                <p className="text-[13px] text-gray-600 leading-relaxed">
                  We’re here to help! Whether you have a question, need
                  assistance, or want to share feedback, feel free to reach out
                  using the contact options below. Our team is ready to assist
                  you.
                </p>
              </div>

              <div>
                <h3 className="text-base font-bold text-black mb-2">
                  Customer Service &amp; Inquiries
                </h3>
                <ul className="space-y-1.5 text-[13px] text-gray-800">
                  <li>
                    <strong>Phone (local):</strong> 123
                  </li>
                  <li>
                    <strong>Phone (International):</strong> +674 2222123
                  </li>
                  <li>
                    <strong>Email:</strong> support@neotel.nr
                  </li>
                  <li>
                    <strong>Mailing Address:</strong> Telikom Nauru Corporation
                    t/a Neotel, Ground Floor Civic Centre, Aiwo District
                    Republic of Nauru
                  </li>
                </ul>
              </div>

              <hr className="border-gray-300" />

              <div>
                <h3 className="text-base font-bold text-black mb-2">
                  Business Hours:
                </h3>
                <ul className="list-disc pl-5 space-y-1 text-[13px] text-gray-800">
                  <li>
                    <strong>Monday to Friday:</strong> 9:00 AM - 5:00 PM
                  </li>
                  <li>
                    <strong>Saturday:</strong> 9:00 AM - 12:00 PM
                  </li>
                  <li>
                    <strong>Sunday:</strong> Holiday
                  </li>
                </ul>
              </div>

              <hr className="border-gray-300" />

              <div>
                <h3 className="text-base font-bold text-black mb-1">
                  Not interested to talk ?
                </h3>
                <p className="text-[13px] text-gray-600">
                  Please check out the best suggested{" "}
                  <Link
                    href="/help-at-hand/general-faq's"
                    className="text-red-600 font-bold hover:underline"
                  >
                    Help Center &amp; FAQ
                  </Link>
                </p>
              </div>
            </aside>
          </div>

          {/* Store Location Map */}
          <div className="mt-14">
            <h2 className="text-2xl font-bold text-black mb-4">
              Store Location
            </h2>
            <div className="rounded-2xl overflow-hidden border border-[#E8E8EB] shadow-sm">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.6419021904326!2d166.90933607349623!3d-0.5388083352628963!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6f7d1fedbea43065%3A0xba075653ec090463!2sCivic%20Centre%20Complex!5e0!3m2!1sen!2sin!4v1733903500518!5m2!1sen!2sin"
                width="100%"
                height="420"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Google Map"
              />
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
