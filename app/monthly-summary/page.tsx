"use client";
import { useMemo, useState } from "react";
import { useStore } from "@/lib/store";
import { computeMonthlyData, computeKPIs, formatCrore } from "@/lib/analytics";
import { MonthlyTrendChart, RecommendationChart, PropertySplitChart } from "@/components/Charts";

const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const YEARS = [2023, 2024, 2025, 2026];

export default function MonthlySummaryPage() {
  const valuations = useStore(s => s.valuations);
  const [selectedMonth, setSelectedMonth] = useState("June");
  const [selectedYear, setSelectedYear] = useState(2025);

  const filtered = useMemo(() =>
    valuations.filter(v => v.month === selectedMonth && v.year === selectedYear),
    [valuations, selectedMonth, selectedYear]
  );

  const kpi = useMemo(() => computeKPIs(filtered), [filtered]);
  const monthly = useMemo(() => computeMonthlyData(valuations), [valuations]);

  const metrics = [
    { label: "Total Valuations", value: kpi.total_valuations, color: "#0F172A" },
    { label: "Portfolio Value", value: formatCrore(kpi.portfolio_value), color: "#059669" },
    { label: "Buy Recommendations", value: kpi.buy_count, color: "#059669" },
    { label: "Sell Recommendations", value: kpi.sell_count, color: "#DC2626" },
    { label: "Investment Recommendations", value: kpi.investment_count, color: "#D97706" },
    { label: "Residential Assignments", value: kpi.residential_count, color: "#2563EB" },
    { label: "Commercial Assignments", value: kpi.commercial_count, color: "#7C3AED" },
  ];

  return (
    <div className="min-h-screen bg-[#F8F9FB] pt-[60px]">
      {/* Header */}
      <div className="bg-white border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-8">
          <h1 className="text-xl font-bold text-[#0F172A]">Monthly Summary</h1>
          <p className="text-sm text-[#6B7280] mt-0.5">Select a month and year to view detailed valuation statistics</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-8 space-y-6">
        {/* Filters */}
        <div className="bg-white rounded-xl border border-[#E5E7EB] p-5">
          <div className="flex flex-wrap items-center gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#6B7280] mb-1.5 uppercase tracking-wider">Month</label>
              <select
                value={selectedMonth}
                onChange={e => setSelectedMonth(e.target.value)}
                className="border border-[#E5E7EB] rounded-lg px-3 py-2 text-sm text-[#0F172A] bg-white outline-none focus:ring-2 focus:ring-[#0F172A] focus:ring-offset-1 cursor-pointer"
              >
                {MONTHS.map(m => <option key={m} value={m}>{m}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#6B7280] mb-1.5 uppercase tracking-wider">Year</label>
              <select
                value={selectedYear}
                onChange={e => setSelectedYear(Number(e.target.value))}
                className="border border-[#E5E7EB] rounded-lg px-3 py-2 text-sm text-[#0F172A] bg-white outline-none focus:ring-2 focus:ring-[#0F172A] focus:ring-offset-1 cursor-pointer"
              >
                {YEARS.map(y => <option key={y} value={y}>{y}</option>)}
              </select>
            </div>
            <div className="flex items-end pb-0.5">
              <div className="text-sm font-semibold text-[#0F172A] bg-[#F1F5F9] border border-[#E5E7EB] rounded-lg px-4 py-2">
                {selectedMonth} {selectedYear}
                <span className="ml-3 text-xs font-normal text-[#6B7280]">{filtered.length} record{filtered.length !== 1 ? "s" : ""}</span>
              </div>
            </div>
          </div>
        </div>

        {/* KPI Metrics Grid */}
        {filtered.length === 0 ? (
          <div className="bg-white rounded-xl border border-[#E5E7EB] p-12 text-center">
            <div className="w-12 h-12 bg-[#F1F5F9] rounded-full flex items-center justify-center mx-auto mb-3">
              <span className="text-xl">📋</span>
            </div>
            <p className="text-sm font-semibold text-[#374151]">No data for {selectedMonth} {selectedYear}</p>
            <p className="text-xs text-[#9CA3AF] mt-1">Upload valuations via the Analyst Dashboard to see monthly statistics.</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {metrics.map(m => (
                <div key={m.label} className="bg-white rounded-xl border border-[#E5E7EB] p-5">
                  <div className="text-2xl font-bold tracking-tight mb-1" style={{ color: m.color }}>
                    {m.value}
                  </div>
                  <div className="text-xs text-[#6B7280] font-medium leading-snug">{m.label}</div>
                </div>
              ))}
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="md:col-span-1">
                <MonthlyTrendChart monthly={monthly} />
              </div>
              <div>
                <RecommendationChart
                  buy={kpi.buy_count}
                  sell={kpi.sell_count}
                  investment={kpi.investment_count}
                />
              </div>
              <div>
                <PropertySplitChart
                  residential={kpi.residential_count}
                  commercial={kpi.commercial_count}
                />
              </div>
            </div>

            {/* Assignments table */}
            <div className="bg-white rounded-xl border border-[#E5E7EB] overflow-hidden">
              <div className="px-6 py-4 border-b border-[#F3F4F6]">
                <h3 className="text-sm font-semibold text-[#0F172A]">Assignments — {selectedMonth} {selectedYear}</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-[#F3F4F6]">
                      {["Property","City","Type","Recommendation","Value"].map(h => (
                        <th key={h} className="text-left px-6 py-3 text-xs font-semibold text-[#9CA3AF] uppercase tracking-wider">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((v, i) => (
                      <tr key={i} className="border-b border-[#F9FAFB] hover:bg-[#FAFAFA]">
                        <td className="px-6 py-3.5">
                          <div className="font-medium text-[#0F172A]">{v.property_name}</div>
                          <div className="text-xs text-[#9CA3AF]">{v.developer_name}</div>
                        </td>
                        <td className="px-6 py-3.5 text-[#374151]">{v.city}</td>
                        <td className="px-6 py-3.5">
                          <span className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium border ${v.property_type === "Residential" ? "bg-blue-50 text-blue-700 border-blue-200" : "bg-purple-50 text-purple-700 border-purple-200"}`}>
                            {v.property_type}
                          </span>
                        </td>
                        <td className="px-6 py-3.5">
                          <span className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-semibold border ${v.recommendation_type === "Buy" ? "bg-emerald-50 text-emerald-700 border-emerald-200" : v.recommendation_type === "Sell" ? "bg-red-50 text-red-700 border-red-200" : "bg-amber-50 text-amber-700 border-amber-200"}`}>
                            {v.recommendation_type}
                          </span>
                        </td>
                        <td className="px-6 py-3.5 font-semibold text-[#0F172A]">{formatCrore(v.mb_research_value)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
