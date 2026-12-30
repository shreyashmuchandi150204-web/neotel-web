"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  Clock,
  Mail,
  MapPin,
  Menu,
  UserPlus,
  X,
} from "lucide-react";
import {
  MAIN_NAV,
  NEOTEL_INFO,
  SOCIAL_LINKS,
  TOP_UTILITY_ITEMS,
} from "@/lib/neotel-data";

function SocialIcon({ name }: { name: (typeof SOCIAL_LINKS)[number]["name"] }) {
  switch (name) {
    case "Facebook":
      return (
        <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
        </svg>
      );
    case "X":
      return (
        <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case "Instagram":
      return (
        <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
        </svg>
      );
    case "LinkedIn":
      return (
        <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
        </svg>
      );
    case "YouTube":
      return (
        <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M10 15l5.19-3L10 9v6m11.56-7.83c.13.47.22 1.1.28 1.9.07.8.1 1.49.1 2.09L22 12c0 2.19-.16 3.8-.44 4.83-.25.9-.83 1.48-1.73 1.73-.47.13-1.33.22-2.65.28-1.3.07-2.49.1-3.59.1L12 19c-4.19 0-6.8-.16-7.83-.44-.9-.25-1.48-.83-1.73-1.73-.13-.47-.22-1.1-.28-1.9-.07-.8-.1-1.49-.1-2.09L2 12c0-2.19.16-3.8.44-4.83.25-.9.83-1.48 1.73-1.73.47-.13 1.33-.22 2.65-.28 1.3-.07 2.49-.1 3.59-.1L12 5c4.19 0 6.8.16 7.83.44.9.25 1.48.83 1.73 1.73z" />
        </svg>
      );
  }
}

export default function Header() {
  const pathname = usePathname();
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<Record<string, boolean>>({});
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const UtilityIcon = ({ type }: { type: "location" | "email" | "hours" }) => {
    if (type === "location") {
      return <MapPin className="w-3.5 h-3.5 text-[#F9B616] shrink-0" aria-hidden="true" />;
    }
    if (type === "email") {
      return <Mail className="w-3.5 h-3.5 text-[#F9B616] shrink-0" aria-hidden="true" />;
    }
    return <Clock className="w-3.5 h-3.5 text-[#F9B616] shrink-0" aria-hidden="true" />;
  };

  return (
    <>
      <header
        ref={navRef}
        className={`fixed top-0 left-0 right-0 z-50 bg-[#131D44] transition-shadow duration-300 ${
          scrolled
            ? "shadow-[0_8px_28px_-10px_rgba(19,29,68,0.45)]"
            : "shadow-[0_1px_0_0_rgba(255,255,255,0.08)]"
        }`}
      >
        {/* Top Colored Brand Strip (matching Nafiab top ribbon in Neotel Navy Deep) */}
        <div className="hidden sm:block bg-[#182457] text-white">
          <div className="max-w-[1280px] mx-auto px-5 lg:px-8 h-9 flex items-center justify-between gap-4 text-[11px] leading-none">
            <div className="flex items-center gap-5 lg:gap-9 min-w-0 overflow-hidden">
              {TOP_UTILITY_ITEMS.map((item) => (
                <div key={item.label} className="flex items-center gap-1.5 min-w-0">
                  {item.href ? (
                    <a
                      href={item.href}
                      target={item.href.startsWith("mailto:") ? "_self" : "_blank"}
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-white/90 hover:text-[#F9B616] transition-colors"
                    >
                      <UtilityIcon type={item.type} />
                      <span className="truncate">{item.value}</span>
                    </a>
                  ) : (
                    <div className="inline-flex items-center gap-1.5 text-white/90">
                      <UtilityIcon type={item.type} />
                      <span className="truncate">{item.value}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <span className="text-white/70 hidden md:inline">
                {NEOTEL_INFO.phoneInternational}
              </span>
              <div className="flex items-center gap-0.5">
                {SOCIAL_LINKS.map((s) => (
                  <a
                    key={s.name}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.name}
                    className="p-1.5 rounded-md text-white/80 hover:text-[#F9B616] transition-colors"
                  >
                    <SocialIcon name={s.name} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Crisp Navy Main Navigation Bar */}
        <div className="max-w-[1280px] mx-auto px-5 lg:px-8 h-16 sm:h-[68px] flex items-center justify-between gap-4 bg-[#131D44]">
          <Link
            href="/"
            className="flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A59A7] rounded-lg"
            aria-label="Neotel Home"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={NEOTEL_INFO.logoSrc}
              alt="Neotel Logo"
              className="h-11 sm:h-12 w-auto object-contain"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav
            className="hidden sm:flex items-center gap-0.5 lg:gap-3"
            aria-label="Main navigation"
          >
            {MAIN_NAV.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname === item.href ||
                    item.submenu?.some((sub) => pathname === sub.href);

              const isOpen = openDropdown === item.label;

              const navItemClass = `inline-flex items-center gap-1 px-3 py-2 text-[14px] font-semibold rounded-md transition-colors ${
                isActive || isOpen
                  ? "text-[#F9B616]"
                  : "text-white/85 hover:text-white hover:bg-white/10"
              }`;

              if (!item.submenu) {
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={navItemClass}
                    aria-current={item.href === pathname ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                );
              }

              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(item.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() =>
                      setOpenDropdown(isOpen ? null : item.label)
                    }
                    className={`${navItemClass} cursor-pointer`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-[#F9B616]" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div className="absolute left-0 top-full pt-1.5 w-52 z-50">
                      <div className="bg-[#182457] rounded-xl border border-white/10 shadow-[0_18px_40px_-14px_rgba(0,0,0,0.5)] py-1.5 overflow-hidden">
                        {item.submenu.map((sub) => (
                          <Link
                            key={sub.href}
                            href={sub.href}
                            onClick={() => setOpenDropdown(null)}
                            className={`block px-4 py-2.5 text-sm transition-colors ${
                              pathname === sub.href
                                ? "bg-white/10 text-[#F9B616] font-semibold"
                                : "text-white/85 hover:bg-white/5 hover:text-white"
                            }`}
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Right Action CTA */}
          <div className="hidden sm:flex items-center gap-3 shrink-0">
            <a
              href={NEOTEL_INFO.selfcareUrl}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-md bg-[#DBA818] hover:bg-[#C9961A] text-black text-xs lg:text-[13px] font-bold shadow-sm transition-all hover:-translate-y-px"
            >
              <UserPlus className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Register/Login</span>
            </a>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            className="sm:hidden p-2 rounded-lg text-white/90 hover:bg-white/10 transition-colors"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 sm:hidden">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="fixed top-0 right-0 bottom-0 w-72 bg-[#131D44] text-white shadow-2xl flex flex-col z-10 animate-hero-in">
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={NEOTEL_INFO.logoSrc}
                alt="Neotel Logo"
                className="h-10 w-auto object-contain brightness-0 invert"
              />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="p-1.5 rounded-lg text-white/80 hover:bg-white/10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
              {MAIN_NAV.map((item) => {
                if (!item.submenu) {
                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="block px-3.5 py-2.5 rounded-lg text-[15px] font-medium text-white/90 hover:bg-white/10 hover:text-white"
                    >
                      {item.label}
                    </Link>
                  );
                }

                const expanded = Boolean(mobileExpanded[item.label]);
                return (
                  <div key={item.label}>
                    <button
                      type="button"
                      onClick={() =>
                        setMobileExpanded((prev) => ({
                          ...prev,
                          [item.label]: !prev[item.label],
                        }))
                      }
                      className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-[15px] font-medium text-white/90 hover:bg-white/10 hover:text-white"
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${
                          expanded ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {expanded && (
                      <div className="pl-5 mt-0.5 space-y-0.5">
                        {item.submenu.map((sub) => (
                          <Link
                            key={sub.href}
                            href={sub.href}
                            onClick={() => setMobileOpen(false)}
                            className="block px-3 py-2 rounded-lg text-sm text-white/75 hover:bg-white/10 hover:text-white"
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}

              <div className="pt-4 mt-4 border-t border-white/10 px-2 space-y-3">
                <a
                  href={NEOTEL_INFO.selfcareUrl}
                  className="flex items-center justify-center gap-2 w-full py-2.5 rounded-md bg-[#DBA818] text-black text-sm font-bold shadow-sm"
                >
                  <UserPlus className="w-4 h-4" />
                  <span>Register/Login</span>
                </a>
                <div className="text-xs text-white/60 space-y-1 px-1">
                  <p>{NEOTEL_INFO.storeShort}</p>
                  <p>{NEOTEL_INFO.email}</p>
                  <p>{NEOTEL_INFO.hours}</p>
                </div>
              </div>
            </nav>
          </aside>
        </div>
      )}
    </>
  );
}
