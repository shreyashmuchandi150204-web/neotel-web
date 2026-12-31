"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUp, Headphones } from "lucide-react";
import { FOOTER_COLUMNS, NEOTEL_INFO, SOCIAL_LINKS } from "@/lib/neotel-data";

function FooterSocialIcon({
  name,
}: {
  name: (typeof SOCIAL_LINKS)[number]["name"];
}) {
  switch (name) {
    case "Facebook":
      return (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
        </svg>
      );
    case "Instagram":
      return (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
        </svg>
      );
    case "X":
      return (
        <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case "LinkedIn":
      return (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
        </svg>
      );
    default:
      return null;
  }
}

export default function Footer() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 360);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const footerSocials = SOCIAL_LINKS.filter((s) => s.name !== "YouTube");

  return (
<<<<<<< HEAD
    <footer className="w-full bg-[#131D44] border-t-2 border-[#182457] text-white">
=======
    <footer className="w-full bg-[color:var(--color-neotel-teal)] border-t-2 border-[color:var(--color-neotel-teal-slate)] text-white">
>>>>>>> b2012d2 (Rebuild homepage with NetBand-style professional template)
      <div className="max-w-[1360px] mx-auto px-6 sm:px-8 lg:px-12 py-12 lg:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-8 text-center md:text-left">
          {/* Contact Column */}
          <div className="md:col-span-4 lg:col-span-3">
            <div className="flex flex-col md:flex-row items-center md:items-center gap-3 justify-center md:justify-start">
<<<<<<< HEAD
              <div className="w-12 h-12 rounded-2xl bg-[#F9B616]/10 flex items-center justify-center shrink-0">
                <Headphones className="w-7 h-7 text-[#F9B616]" aria-hidden="true" />
=======
              <div className="w-12 h-12 rounded-2xl bg-[color:var(--color-neotel-teal)]/10 flex items-center justify-center shrink-0">
                <Headphones className="w-7 h-7 text-[var(--color-neotel-teal-accent)]" aria-hidden="true" />
>>>>>>> b2012d2 (Rebuild homepage with NetBand-style professional template)
              </div>
              <div>
                <p className="text-sm font-medium text-white/60">
                  Call us {NEOTEL_INFO.hours}
                </p>
                <a
                  href="tel:+6742222123"
<<<<<<< HEAD
                  className="text-lg font-extrabold text-white hover:text-[#F9B616] transition-colors"
=======
                  className="text-lg font-extrabold text-white hover:text-[var(--color-neotel-teal-accent)] transition-colors"
>>>>>>> b2012d2 (Rebuild homepage with NetBand-style professional template)
                >
                  {NEOTEL_INFO.phoneInternational}
                </a>
              </div>
            </div>

            <div className="mt-7">
              <h3 className="text-base font-bold text-white mb-2">
                Contact Info
              </h3>
              <p className="text-[15px] text-white/70 leading-relaxed">
                {NEOTEL_INFO.addressLines.map((line, i) => (
                  <React.Fragment key={line}>
                    {line}
                    {i < NEOTEL_INFO.addressLines.length - 1 && <br />}
                  </React.Fragment>
                ))}
              </p>
            </div>

            <div className="mt-6 flex items-center justify-center md:justify-start gap-2">
              {footerSocials.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.name}
<<<<<<< HEAD
                  className="w-9 h-9 rounded-lg border border-white/10 flex items-center justify-center text-white/70 hover:text-[#131D44] hover:bg-[#F9B616] hover:border-[#F9B616] transition-all"
=======
                  className="w-9 h-9 rounded-lg border border-white/10 flex items-center justify-center text-white/70 hover:text-[var(--color-neotel-teal)] hover:bg-[color:var(--color-neotel-teal)] hover:border-[color:var(--color-neotel-teal)] transition-all"
>>>>>>> b2012d2 (Rebuild homepage with NetBand-style professional template)
                >
                  <FooterSocialIcon name={s.name} />
                </a>
              ))}
            </div>
          </div>

          {/* 3 Link Columns */}
          <div className="md:col-span-8 lg:col-span-9 grid grid-cols-1 sm:grid-cols-3 gap-6 lg:gap-8">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title}>
<<<<<<< HEAD
                <h6 className="text-base font-bold text-white mb-4 pb-3 border-b border-[#182457]">
=======
                <h6 className="text-base font-bold text-white mb-4 pb-3 border-b border-[color:var(--color-neotel-teal-slate)]">
>>>>>>> b2012d2 (Rebuild homepage with NetBand-style professional template)
                  {col.title}
                </h6>
                <ul className="space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.name}>
                      {link.disabled || !link.href ? (
                        <span className="text-[15px] text-white/40 cursor-default select-none">
                          {link.name}
                        </span>
                      ) : link.external ? (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
<<<<<<< HEAD
                          className="relative inline-block text-[15px] text-white/70 hover:text-[#F9B616] transition-colors after:absolute after:left-0 after:bottom-0 after:h-px after:w-full after:bg-[#F9B616] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300"
=======
                          className="relative inline-block text-[15px] text-white/70 hover:text-[var(--color-neotel-teal)] transition-colors after:absolute after:left-0 after:bottom-0 after:h-px after:w-full after:bg-[var(--color-neotel-teal-accent)] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300"
>>>>>>> b2012d2 (Rebuild homepage with NetBand-style professional template)
                        >
                          {link.name}
                        </a>
                      ) : (
                        <Link
                          href={link.href}
<<<<<<< HEAD
                          className="relative inline-block text-[15px] text-white/70 hover:text-[#F9B616] transition-colors after:absolute after:left-0 after:bottom-0 after:h-px after:w-full after:bg-[#F9B616] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300"
=======
                          className="relative inline-block text-[15px] text-white/70 hover:text-[var(--color-neotel-teal)] transition-colors after:absolute after:left-0 after:bottom-0 after:h-px after:w-full after:bg-[var(--color-neotel-teal-accent)] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300"
>>>>>>> b2012d2 (Rebuild homepage with NetBand-style professional template)
                        >
                          {link.name}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
<<<<<<< HEAD
      <div className="bg-[#182457] text-white/80 text-center py-3 px-4">
=======
      <div className="bg-[color:var(--color-neotel-teal-slate)] text-white/80 text-center py-3 px-4">
>>>>>>> b2012d2 (Rebuild homepage with NetBand-style professional template)
        <p className="text-[15px] font-normal">
          © {NEOTEL_INFO.copyrightYear} by {NEOTEL_INFO.copyrightText}
        </p>
      </div>

      {/* Floating Scroll to Top */}
      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Scroll to top"
<<<<<<< HEAD
          className="fixed bottom-5 right-5 z-40 w-11 h-11 rounded-full bg-[#F9B616] text-[#131D44] shadow-[0_8px_20px_rgba(249,182,22,0.3)] hover:bg-white hover:-translate-y-0.5 transition-all flex items-center justify-center cursor-pointer"
=======
          className="fixed bottom-5 right-5 z-40 w-11 h-11 rounded-full bg-[color:var(--color-neotel-teal-accent)] text-[var(--color-neotel-teal)] shadow-[0_8px_20px_rgba(45,212,191,0.3)] hover:bg-[color:var(--color-neotel-teal-light)] hover:-translate-y-0.5 transition-all flex items-center justify-center cursor-pointer"
>>>>>>> b2012d2 (Rebuild homepage with NetBand-style professional template)
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}
    </footer>
  );
}
