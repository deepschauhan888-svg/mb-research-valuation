"use client";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useStore } from "@/lib/store";
import { computeKPIs, computeCityStats, computeMonthlyData, formatCrore } from "@/lib/analytics";
import { Valuation } from "@/types/valuation";
import KPICards from "@/components/KPICards";
import { MonthlyTrendChart, RecommendationChart, PropertySplitChart } from "@/components/Charts";
import UploadExcel from "@/components/UploadExcel";
import DataTable from "@/components/DataTable";
import { LogOut, Upload, BarChart3, Table2, Settings, ChevronRight, Trash2, AlertTriangle } from "lucide-react";

type Tab = "overview" | "upload" | "data" | "cities";

export default function DashboardPage() {
  const router = useRouter();
  const { isLoggedIn, analystEmail, valuations, addValuations, setValuations, logout } = useStore();
  const [tab, setTab] = useState<Tab>("overview");
  const [showClear, setShowClear] = useState(false);
  const [uploadCount, setUploadCount] = useState(0);

  // Auth guard
  useEffect(() => {
    if (!isLoggedIn) router.push("/analyst-login");
  }, [isLoggedIn, router]);

  const kpi = useMemo(() => computeKPIs(valuations), [valuations]);
  const cityStats = useMemo(() => computeCityStats(valuations), [valuations]);
  const monthly = useMemo(() => computeMonthlyData(valuations), [valuations]);

  const handleUploaded = (data: Valuation[]) => {
    addValuations(data);
    setUploadCount(data.length);
    setTimeout(() => setTab("overview"), 1500);
  };

  const handleLogout = () => { logout(); router.push("/"); };

  if (!isLoggedIn) return null;

  const tabs: { id: Tab; label: string; icon: React.ElementType }[] = [
    { id: "overview", label: "Overview", icon: BarChart3 },
    { id: "upload",   label: "Upload Data", icon: Upload },
    { id: "data",     label: "All Records", icon: Table2 },
    { id: "cities",   label: "City Stats", icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-[#F8F9FB] flex">
      {/* Sidebar */}
      <aside className="w-56 bg-white border-r border-[#E5E7EB] flex flex-col fixed inset-y-0 z-30 hidden md:flex">
        <div className="px-5 py-5 border-b border-[#F3F4F6]">
          <div className="flex items-center gap-2">
            <div className="rounded" style={{ background: "#C8102E", padding: "4px 7px" }}>
              <span className="text-white font-black text-xs">mb</span>
            </div>
            <div>
              <p className="font-bold text-[13px] text-[#0F172A] leading-none">MB Research</p>
              <p className="text-[10px] text-[#9CA3AF] mt-0.5">Analyst Dashboard</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-0.5">
          {tabs.map(t => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-all duration-150"
                style={{
                  background: tab === t.id ? "#F1F5F9" : "transparent",
                  color: tab === t.id ? "#0F172A" : "#6B7280",
                }}
              >
                <Icon size={15} />
                <span className="text-sm font-medium">{t.label}</span>
                {tab === t.id && <ChevronRight size={12} className="ml-auto text-[#9CA3AF]" />}
              </button>
            );
          })}
        </nav>

        <div className="px-3 py-4 border-t border-[#F3F4F6]">
          <div className="px-3 py-2 mb-2">
            <p className="text-xs font-semibold text-[#0F172A] truncate">{analystEmail}</p>
            <p className="text-xs text-[#9CA3AF]">Analyst</p>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-[#6B7280] hover:text-red-600 hover:bg-red-50 transition-all"
          >
            <LogOut size={14} />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 md:ml-56">
        {/* Top bar */}
        <div className="bg-white border-b border-[#E5E7EB] sticky top-0 z-20">
          <div className="px-6 lg:px-8 py-4 flex items-center justify-between">
            <div>
              <h1 className="text-base font-bold text-[#0F172A]">
                {tabs.find(t => t.id === tab)?.label}
              </h1>
              <p className="text-xs text-[#9CA3AF] mt-0.5">{valuations.length} total records · {new Date().toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</p>
            </div>
            {/* Mobile nav */}
            <div className="flex md:hidden gap-1">
              {tabs.map(t => {
                const Icon = t.icon;
                return (
                  <button key={t.id} onClick={() => setTab(t.id)} className="p-2 rounded-lg transition-colors" style={{ background: tab === t.id ? "#F1F5F9" : "transparent", color: tab === t.id ? "#0F172A" : "#9CA3AF" }}>
                    <Icon size={16} />
                  </button>
                );
              })}
              <button onClick={handleLogout} className="p-2 rounded-lg text-[#9CA3AF] hover:text-red-500 transition-colors"><LogOut size={16} /></button>
            </div>
          </div>
        </div>

        <div className="px-6 lg:px-8 py-6 space-y-6">
          {/* OVERVIEW TAB */}
          {tab === "overview" && (
            <>
              <KPICards data={kpi} />
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="md:col-span-1"><MonthlyTrendChart monthly={monthly} /></div>
                <div><RecommendationChart buy={kpi.buy_count} sell={kpi.sell_count} investment={kpi.investment_count} /></div>
                <div><PropertySplitChart residential={kpi.residential_count} commercial={kpi.commercial_count} /></div>
              </div>
              <DataTable valuations={[...valuations].reverse()} limit={10} />
            </>
          )}

          {/* UPLOAD TAB */}
          {tab === "upload" && (
            <div className="max-w-2xl">
              <UploadExcel onUploaded={handleUploaded} />
              {uploadCount > 0 && (
                <div className="mt-4 bg-emerald-50 border border-emerald-200 rounded-xl p-4 text-sm text-emerald-800">
                  ✓ {uploadCount} records added. Dashboard has been updated automatically.
                </div>
              )}
            </div>
          )}

          {/* DATA TAB */}
          {tab === "data" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-sm text-[#6B7280]">{valuations.length} total assignments in database</p>
                <button
                  onClick={() => setShowClear(true)}
                  className="flex items-center gap-1.5 text-xs text-red-500 hover:text-red-700 transition-colors px-3 py-1.5 rounded-lg hover:bg-red-50"
                >
                  <Trash2 size={13} /> Clear All Data
                </button>
              </div>

              {showClear && (
                <div className="bg-red-50 border border-red-200 rounded-xl p-5 flex items-start gap-4">
                  <AlertTriangle size={18} className="text-red-500 flex-shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-red-800">Clear all valuation data?</p>
                    <p className="text-xs text-red-600 mt-0.5">This will remove all {valuations.length} records. Demo data will also be cleared.</p>
                    <div className="flex gap-2 mt-3">
                      <button onClick={() => { setValuations([]); setShowClear(false); }} className="text-xs font-semibold text-white bg-red-600 hover:bg-red-700 px-3 py-1.5 rounded-lg transition-colors">Yes, clear all</button>
                      <button onClick={() => setShowClear(false)} className="text-xs font-semibold text-[#6B7280] bg-white border border-[#E5E7EB] px-3 py-1.5 rounded-lg transition-colors">Cancel</button>
                    </div>
                  </div>
                </div>
              )}

              <DataTable valuations={[...valuations].reverse()} limit={100} />
            </div>
          )}

          {/* CITIES TAB */}
          {tab === "cities" && (
            <div className="space-y-4">
              <div className="bg-white rounded-xl border border-[#E5E7EB] overflow-hidden">
                <div className="px-6 py-4 border-b border-[#F3F4F6]">
                  <h3 className="text-sm font-semibold text-[#0F172A]">City-wise Statistics</h3>
                  <p className="text-xs text-[#9CA3AF] mt-0.5">{cityStats.length} cities with active assignments</p>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-[#F3F4F6]">
                        {["City","Total","Residential","Commercial","Portfolio Value","Buy","Sell","Investment"].map(h => (
                          <th key={h} className="text-left px-5 py-3 text-xs font-semibold text-[#9CA3AF] uppercase tracking-wider whitespace-nowrap">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {cityStats.map((c, i) => (
                        <tr key={c.city} className="border-b border-[#F9FAFB] hover:bg-[#FAFAFA]" style={{ background: i % 2 === 0 ? "#FFFFFF" : "#FAFAFA" }}>
                          <td className="px-5 py-3.5 font-semibold text-[#0F172A]">{c.city}</td>
                          <td className="px-5 py-3.5 font-bold text-[#0F172A]">{c.total}</td>
                          <td className="px-5 py-3.5 text-blue-600">{c.residential}</td>
                          <td className="px-5 py-3.5 text-purple-600">{c.commercial}</td>
                          <td className="px-5 py-3.5 font-semibold text-[#059669]">{formatCrore(c.portfolio_value)}</td>
                          <td className="px-5 py-3.5"><span className="text-emerald-700 font-semibold">{c.buy}</span></td>
                          <td className="px-5 py-3.5"><span className="text-red-600 font-semibold">{c.sell}</span></td>
                          <td className="px-5 py-3.5"><span className="text-amber-600 font-semibold">{c.investment}</span></td>
                        </tr>
                      ))}
                      {cityStats.length === 0 && (
                        <tr><td colSpan={8} className="px-6 py-8 text-center text-sm text-[#9CA3AF]">No city data available.</td></tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
