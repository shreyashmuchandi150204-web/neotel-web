import React from "react";
import Header from "./Header";
import Footer from "./Footer";

export default function SiteShell({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-[#F7F7FA]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-[#4A59A7] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>
      <Header />
      <main
        id="main-content"
        className={`flex-1 pt-16 sm:pt-[104px] ${className}`}
      >
        {children}
      </main>
      <Footer />
    </div>
  );
}
