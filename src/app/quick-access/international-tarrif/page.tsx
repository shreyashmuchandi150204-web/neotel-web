"use client";

import React, { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Loader2, Search } from "lucide-react";
import SiteShell from "@/components/SiteShell";

interface TariffZone {
  country: string;
  country2Letter: string;
  country3Letter: string;
  countryCode: string;
  zone: string;
  priceAud: number;
}

export default function InternationalTariffPage() {
  const [rows, setRows] = useState<TariffZone[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  useEffect(() => {
    let active = true;
    fetch("https://bssproxy01.neotel.nr/abmf-idd/idd/api/v1/tariff/zones")
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data: TariffZone[]) => {
        if (active) {
          setRows(Array.isArray(data) ? data : []);
          setLoading(false);
        }
      })
      .catch(() => {
        if (active) {
          setError("Unable to load live international tariff rates right now.");
          setLoading(false);
        }
      });
    return () => {
      active = false;
    };
  }, []);

  const filtered = rows.filter((r) => {
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return (
      r.country?.toLowerCase().includes(q) ||
      r.countryCode?.toLowerCase().includes(q) ||
      r.zone?.toLowerCase().includes(q) ||
      r.country2Letter?.toLowerCase().includes(q) ||
      r.country3Letter?.toLowerCase().includes(q)
    );
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / rowsPerPage));
  const safePage = Math.min(page, totalPages - 1);
  const visibleRows = filtered.slice(
    safePage * rowsPerPage,
    safePage * rowsPerPage + rowsPerPage
  );

  return (
    <SiteShell className="bg-[#F7F7FA]">
      <section className="py-12 sm:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <h1 className="text-2xl sm:text-3xl font-bold text-[#253A7D]">
              International Tariff Table
            </h1>

            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(0);
                }}
                placeholder="Search country or code..."
                className="w-full h-10 pl-10 pr-4 rounded-xl border border-[#E8E8EB] bg-white text-sm focus:border-[#4A59A7] outline-none"
              />
            </div>
          </div>

          {loading ? (
            <div className="bg-white rounded-2xl border border-[#E8E8EB] py-20 flex flex-col items-center justify-center gap-3 text-[#253A7D]">
              <Loader2 className="w-8 h-8 animate-spin" />
              <p className="text-sm font-medium">Loading tariff rates...</p>
            </div>
          ) : error ? (
            <div className="bg-white rounded-2xl border border-[#E8E8EB] p-8 text-center text-gray-600">
              <p className="font-medium text-gray-900">{error}</p>
              <p className="mt-2 text-sm">
                Please contact Customer Care on <strong>123</strong> or{" "}
                <strong>(+674) 2222 123</strong> for current zone rates.
              </p>
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-[#E8E8EB] shadow-md overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[600px] text-left border-collapse">
                  <thead>
                    <tr className="bg-[#253A7D] text-white text-sm font-bold">
                      <th className="py-3.5 px-5">Country</th>
                      <th className="py-3.5 px-5">ISO Codes</th>
                      <th className="py-3.5 px-5">Country Code</th>
                      <th className="py-3.5 px-5">Zone</th>
                      <th className="py-3.5 px-5">Rate (AUD)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E8E8EB] text-sm text-gray-800">
                    {visibleRows.map((r, i) => (
                      <tr
                        key={`${r.country}-${r.countryCode}-${i}`}
                        className="hover:bg-[#F7F7FA] transition-colors"
                      >
                        <td className="py-3.5 px-5 font-medium">{r.country}</td>
                        <td className="py-3.5 px-5 text-gray-600">
                          {r.country2Letter} / {r.country3Letter}
                        </td>
                        <td className="py-3.5 px-5">{r.countryCode}</td>
                        <td className="py-3.5 px-5">{r.zone}</td>
                        <td className="py-3.5 px-5 font-semibold text-[#253A7D]">
                          ${Number(r.priceAud).toFixed(2)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="px-5 py-3.5 border-t border-[#E8E8EB] flex flex-wrap items-center justify-between gap-4 text-sm text-[#253A7D]">
                <div className="flex items-center gap-2">
                  <span>Rows:</span>
                  <select
                    value={rowsPerPage}
                    onChange={(e) => {
                      setRowsPerPage(Number(e.target.value));
                      setPage(0);
                    }}
                    className="border border-[#E8E8EB] rounded-lg px-2 py-1 bg-white outline-none"
                  >
                    {[5, 10, 25, 50].map((n) => (
                      <option key={n} value={n}>
                        {n}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex items-center gap-4">
                  <span>
                    {filtered.length === 0
                      ? "0-0 of 0"
                      : `${safePage * rowsPerPage + 1}-${Math.min(
                          filtered.length,
                          (safePage + 1) * rowsPerPage
                        )} of ${filtered.length}`}
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      disabled={safePage === 0}
                      onClick={() => setPage((p) => Math.max(0, p - 1))}
                      className="p-1.5 rounded-lg hover:bg-[#F7F7FA] disabled:opacity-40 cursor-pointer"
                      aria-label="Previous page"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      disabled={safePage >= totalPages - 1}
                      onClick={() =>
                        setPage((p) => Math.min(totalPages - 1, p + 1))
                      }
                      className="p-1.5 rounded-lg hover:bg-[#F7F7FA] disabled:opacity-40 cursor-pointer"
                      aria-label="Next page"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </SiteShell>
  );
}
