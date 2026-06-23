"use client";
import { useState } from "react";
import { X, MapPin } from "lucide-react";
import { CityStats } from "@/types/valuation";
import { formatCrore } from "@/lib/analytics";

interface Props { cityStats: CityStats[]; }

// Approximate SVG coordinates for each city on an 800x900 India map
const CITY_COORDS: Record<string, { x: number; y: number; label: string }> = {
  "Delhi NCR":  { x: 350, y: 195, label: "Delhi NCR" },
  "Gurugram":   { x: 338, y: 208, label: "Gurugram" },
  "Noida":      { x: 365, y: 200, label: "Noida" },
  "Kolkata":    { x: 558, y: 310, label: "Kolkata" },
  "Mumbai":     { x: 255, y: 420, label: "Mumbai" },
  "Pune":       { x: 268, y: 455, label: "Pune" },
  "Ahmedabad":  { x: 215, y: 340, label: "Ahmedabad" },
  "Hyderabad":  { x: 368, y: 470, label: "Hyderabad" },
  "Chennai":    { x: 400, y: 555, label: "Chennai" },
  "Bengaluru":  { x: 360, y: 540, label: "Bengaluru" },
};

// Simplified India map path (stylised outline)
const INDIA_PATH = `M 310 45 L 340 40 L 380 55 L 420 50 L 460 70 L 490 60 L 530 80 L 560 100 L 580 130 L 590 160 L 575 190 L 590 220 L 600 260 L 585 295 L 570 320 L 555 350 L 540 370 L 510 390 L 490 420 L 470 450 L 450 475 L 430 500 L 415 530 L 400 560 L 385 590 L 370 615 L 355 600 L 340 575 L 320 555 L 300 530 L 285 500 L 270 470 L 260 440 L 245 410 L 235 375 L 230 345 L 220 315 L 215 285 L 210 255 L 215 225 L 220 195 L 230 165 L 245 140 L 255 115 L 265 90 L 275 70 L 295 55 Z`;

export default function IndiaMap({ cityStats }: Props) {
  const [selected, setSelected] = useState<CityStats | null>(null);
  const [hoveredCity, setHoveredCity] = useState<string | null>(null);

  const cityMap = new Map(cityStats.map(c => [c.city, c]));

  const handleCityClick = (cityName: string) => {
    const stat = cityMap.get(cityName);
    if (stat) setSelected(stat);
    else {
      // Show empty panel for cities with no data yet
      setSelected({ city: cityName, total: 0, residential: 0, commercial: 0, portfolio_value: 0, buy: 0, sell: 0, investment: 0 });
    }
  };

  return (
    <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
      <div className="flex items-center gap-2 mb-1">
        <MapPin size={16} className="text-[#10B981]" />
        <h3 className="text-sm font-semibold text-[#0F172A]">India Coverage Map</h3>
      </div>
      <p className="text-xs text-[#9CA3AF] mb-4">Click any city to view detailed statistics</p>

      <div className="flex flex-col lg:flex-row gap-4">
        {/* SVG Map */}
        <div className="flex-1 flex justify-center">
          <svg viewBox="100 30 520 620" width="100%" style={{ maxHeight: "480px", maxWidth: "380px" }}>
            {/* Background */}
            <path d={INDIA_PATH} fill="#F8F9FB" stroke="#E5E7EB" strokeWidth="1.5" />

            {/* City dots */}
            {Object.entries(CITY_COORDS).map(([name, { x, y }]) => {
              const stats = cityMap.get(name);
              const hasData = stats && stats.total > 0;
              const isHovered = hoveredCity === name;
              const isSelected = selected?.city === name;

              return (
                <g key={name} style={{ cursor: "pointer" }}
                  onClick={() => handleCityClick(name)}
                  onMouseEnter={() => setHoveredCity(name)}
                  onMouseLeave={() => setHoveredCity(null)}>
                  {/* Pulse ring on hover */}
                  {(isHovered || isSelected) && (
                    <circle cx={x} cy={y} r={12} fill={isSelected ? "rgba(16,185,129,0.15)" : "rgba(15,23,42,0.08)"} />
                  )}
                  {/* Main dot */}
                  <circle
                    cx={x} cy={y} r={hasData ? 7 : 5}
                    fill={isSelected ? "#10B981" : hasData ? "#0F172A" : "#9CA3AF"}
                    stroke="white" strokeWidth={2}
                  />
                  {/* City label */}
                  <text
                    x={x} y={y - 14}
                    textAnchor="middle"
                    fontSize="9"
                    fontFamily="Inter, sans-serif"
                    fontWeight={isSelected || isHovered ? "700" : "500"}
                    fill={isSelected ? "#059669" : isHovered ? "#0F172A" : "#6B7280"}
                  >
                    {name}
                  </text>
                  {/* Count badge */}
                  {hasData && (
                    <text x={x} y={y + 3.5} textAnchor="middle" fontSize="7" fontFamily="Inter, sans-serif" fontWeight="700" fill="white">
                      {stats.total}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
        </div>

        {/* City Panel */}
        <div className="lg:w-64 xl:w-72">
          {selected ? (
            <div className="bg-[#F8F9FB] rounded-xl border border-[#E5E7EB] p-5 relative">
              <button onClick={() => setSelected(null)} className="absolute top-3 right-3 text-[#9CA3AF] hover:text-[#374151] transition-colors">
                <X size={16} />
              </button>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-2 h-2 rounded-full bg-[#10B981]" />
                <h4 className="font-bold text-[#0F172A] text-base">{selected.city}</h4>
              </div>
              {selected.total === 0 ? (
                <p className="text-sm text-[#9CA3AF]">No assignments recorded yet for this city.</p>
              ) : (
                <div className="space-y-3">
                  {[
                    { label: "Total Valuations", val: selected.total, bold: true },
                    { label: "Residential", val: selected.residential },
                    { label: "Commercial", val: selected.commercial },
                    { label: "Portfolio Value", val: formatCrore(selected.portfolio_value), green: true },
                    { label: "Buy Recommendations", val: selected.buy, color: "#10B981" },
                    { label: "Sell Recommendations", val: selected.sell, color: "#EF4444" },
                    { label: "Investment Recommendations", val: selected.investment, color: "#F59E0B" },
                  ].map(({ label, val, bold, green, color }) => (
                    <div key={label} className="flex justify-between items-center py-2" style={{ borderBottom: "1px solid #E5E7EB" }}>
                      <span className="text-xs text-[#6B7280]">{label}</span>
                      <span className="text-sm font-semibold" style={{ color: color || (green ? "#059669" : bold ? "#0F172A" : "#374151") }}>
                        {val}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className="h-full flex flex-col justify-center items-center py-12 text-center">
              <div className="w-12 h-12 rounded-full bg-[#F1F5F9] flex items-center justify-center mb-3">
                <MapPin size={20} className="text-[#9CA3AF]" />
              </div>
              <p className="text-sm font-medium text-[#374151] mb-1">Select a City</p>
              <p className="text-xs text-[#9CA3AF]">Click any dot on the map to see detailed statistics for that city.</p>
              <div className="mt-6 space-y-1.5">
                {cityStats.slice(0, 5).map(c => (
                  <button key={c.city} onClick={() => setSelected(c)} className="block w-full text-left px-3 py-2 rounded-lg hover:bg-[#F1F5F9] transition-colors">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-medium text-[#374151]">{c.city}</span>
                      <span className="text-xs text-[#9CA3AF]">{c.total} assignments</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
