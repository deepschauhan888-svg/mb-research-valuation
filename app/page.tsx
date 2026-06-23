"use client";
import { useMemo } from "react";
import { useStore } from "@/lib/store";
import { computeKPIs, computeCityStats, computeMonthlyData } from "@/lib/analytics";
import KPICards from "@/components/KPICards";
import { MonthlyTrendChart, RecommendationChart, PropertySplitChart } from "@/components/Charts";
import IndiaMap from "@/components/IndiaMap";
import DataTable from "@/components/DataTable";

export default function HomePage() {
  const valuations = useStore(s => s.valuations);
  const kpi = useMemo(() => computeKPIs(valuations), [valuations]);
  const cityStats = useMemo(() => computeCityStats(valuations), [valuations]);
  const monthly = useMemo(() => computeMonthlyData(valuations), [valuations]);

  return (
    <div className="min-h-screen bg-[#F8F9FB] pt-[60px]">
      {/* Page header */}
      <div className="bg-white border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <h1 className="text-xl font-bold text-[#0F172A] tracking-tight">Valuation Intelligence</h1>
              <p className="text-sm text-[#6B7280] mt-0.5">Real-time overview of MB Research valuation data</p>
            </div>
            <div className="flex items-center gap-2 text-xs text-[#9CA3AF]">
              <div className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
              Live · {valuations.length} records
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-8 space-y-6">
        {/* KPIs */}
        <KPICards data={kpi} />

        {/* Charts row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-1"><MonthlyTrendChart monthly={monthly} /></div>
          <div><RecommendationChart buy={kpi.buy_count} sell={kpi.sell_count} investment={kpi.investment_count} /></div>
          <div><PropertySplitChart residential={kpi.residential_count} commercial={kpi.commercial_count} /></div>
        </div>

        {/* India Map */}
        <IndiaMap cityStats={cityStats} />

        {/* Recent Valuations */}
        <DataTable valuations={[...valuations].reverse()} limit={8} />
      </div>
    </div>
  );
}
