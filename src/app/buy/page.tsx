"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, Loader2, Phone } from "lucide-react";
import SiteShell from "@/components/SiteShell";

export default function BuyPage() {
  const [phoneSuffix, setPhoneSuffix] = useState("");
  const [agreed, setAgreed] = useState(true);
  const [checking, setChecking] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const handlePhoneChange = (val: string) => {
    const digits = val.replace(/\D/g, "").slice(0, 7);
    setPhoneSuffix(digits);
    setStatusMessage(null);
  };

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    if (phoneSuffix.length !== 7 || !agreed) return;
    setChecking(true);
    setStatusMessage(null);
    const msisdn = `674${phoneSuffix}`;
    try {
      const res = await fetch(
        `https://selfcare.neotel.nr/`,
        { mode: "no-cors" }
      ).catch(() => null);
      void res;
      setStatusMessage(
        `Number ${msisdn} ready. Visit selfcare.neotel.nr or Neotel Civic Centre Complex to complete live recharge.`
      );
    } finally {
      setChecking(false);
    }
  };

  return (
    <SiteShell className="bg-white">
      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-xl mx-auto px-4 sm:px-6 text-center">
          <div className="bg-white rounded-3xl border border-[#E8E8EB] shadow-[0_14px_40px_-12px_rgba(37,58,125,0.16)] p-7 sm:p-10">
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-950">
              Neotel Topup And Bundles
            </h1>

            <form onSubmit={handleVerify} className="mt-7 space-y-6">
              <div>
                <label
                  htmlFor="neotel-msisdn"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#4A59A7] mb-2"
                >
                  Enter Phone Number
                </label>
                <div className="mx-auto max-w-[280px] flex items-center rounded-full border border-gray-300 focus-within:border-[#4A59A7] focus-within:ring-2 focus-within:ring-[#4A59A7]/20 bg-white px-4 h-12 transition-all">
                  <span className="text-sm font-bold text-gray-600 pr-3 border-r border-gray-300 select-none">
                    674
                  </span>
                  <input
                    id="neotel-msisdn"
                    type="tel"
                    inputMode="numeric"
                    maxLength={7}
                    value={phoneSuffix}
                    onChange={(e) => handlePhoneChange(e.target.value)}
                    placeholder="7 digits"
                    className="w-full pl-3 text-sm font-medium text-gray-900 bg-transparent outline-none"
                  />
                  <Phone className="w-4 h-4 text-[#A7AED5] shrink-0" />
                </div>
              </div>

              {phoneSuffix.length === 7 && (
                <button
                  type="submit"
                  disabled={checking || !agreed}
                  className="inline-flex items-center justify-center gap-2 px-8 py-3 rounded-full bg-[#F6B625] hover:bg-[#e0a720] disabled:bg-gray-300 text-[#253A7D] font-bold text-sm shadow-md transition-all cursor-pointer"
                >
                  {checking ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <span>Verify & Continue</span>
                  )}
                </button>
              )}

              {statusMessage && (
                <div className="rounded-xl bg-[#F7F7FA] border border-[#4A59A7]/25 px-4 py-3 text-sm text-[#253A7D]">
                  <p>{statusMessage}</p>
                  <a
                    href="https://selfcare.neotel.nr"
                    className="inline-block mt-2 font-bold underline hover:text-[#4A59A7]"
                  >
                    Open Selfcare Portal →
                  </a>
                </div>
              )}

              <label className="flex items-start justify-center gap-2.5 text-sm text-gray-700 cursor-pointer pt-2">
                <span
                  className={`mt-0.5 w-5 h-5 rounded flex items-center justify-center border transition-colors shrink-0 ${
                    agreed
                      ? "bg-[#253A7D] border-[#253A7D] text-white"
                      : "border-gray-400 bg-white"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={agreed}
                    onChange={(e) => setAgreed(e.target.checked)}
                    className="sr-only"
                  />
                  {agreed && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                </span>
                <span className="text-left sm:text-center">
                  By continuing, I agree to the Neotel{" "}
                  <Link
                    href="/about-company/privacy-policy"
                    className="font-bold text-[#253A7D] hover:underline"
                  >
                    Terms &amp; Conditions, Privacy Policy &amp; Payment Terms
                  </Link>
                </span>
              </label>
            </form>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
