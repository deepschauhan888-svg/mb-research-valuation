import { ShieldCheck, BarChart3, Eye, Award, FileText } from "lucide-react";

const services = [
  { title: "Residential Valuation", desc: "Apartments, villas, and plotted developments. Comparable analysis, RERA data, and micro-market benchmarks.", icon: "🏠" },
  { title: "Commercial Valuation", desc: "Office spaces, retail units, and industrial properties. Income capitalisation and DCF methodologies.", icon: "🏢" },
  { title: "Investment Recommendations", desc: "Buy, Sell, or Investment guidance backed by independent data and transparent methodology.", icon: "📊" },
];

const whyCards = [
  { icon: ShieldCheck, title: "Independent Research", desc: "No brokerage relationships. No conflicts. Pure research outcomes." },
  { icon: BarChart3, title: "Market Intelligence", desc: "Proprietary transaction database covering 12 Indian cities with micro-market depth." },
  { icon: Eye, title: "Data-Driven Decisions", desc: "Every recommendation is traceable to verifiable data and documented assumptions." },
  { icon: Award, title: "Institutional Standards", desc: "RICS-aligned methodology trusted by banks, NBFCs, and investment firms." },
  { icon: FileText, title: "Transparent Methodology", desc: "All assumptions are visible. All comparables are justified. No black boxes." },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#F8F9FB] pt-[60px]">
      <div className="bg-white border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-8">
          <h1 className="text-xl font-bold text-[#0F172A]">About MB Research</h1>
          <p className="text-sm text-[#6B7280] mt-0.5">Independent real estate valuation and research</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-10 space-y-10">
        {/* Who We Are */}
        <div className="bg-white rounded-xl border border-[#E5E7EB] p-8">
          <div className="inline-block text-xs font-semibold text-[#059669] bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full mb-4">Who We Are</div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
            <div>
              <h2 className="text-2xl font-bold text-[#0F172A] leading-tight mb-4 tracking-tight">A research-first valuation firm. The distinction matters.</h2>
              <p className="text-sm text-[#6B7280] leading-relaxed mb-4">MB Research was founded on a conviction that property valuation must be driven by rigorous, independent analysis — not relationships, not convenience, and never by outcomes a client expects in advance.</p>
              <p className="text-sm text-[#6B7280] leading-relaxed">Today, we are trusted by lenders, developers, family offices, and institutional investors across India. Our track record is built on documented methodology, independent judgment, and a refusal to compromise.</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { num: "248+", label: "Assignments Completed" },
                { num: "₹4,820 Cr", label: "Portfolio Assessed" },
                { num: "12", label: "Cities Covered" },
                { num: "3.2d", label: "Average Turnaround" },
              ].map(s => (
                <div key={s.label} className="bg-[#F8F9FB] rounded-lg p-4 border border-[#F3F4F6]">
                  <div className="text-2xl font-bold text-[#0F172A] tracking-tight">{s.num}</div>
                  <div className="text-xs text-[#6B7280] mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* What We Do */}
        <div>
          <div className="inline-block text-xs font-semibold text-[#059669] bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full mb-5">What We Do</div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {services.map(s => (
              <div key={s.title} className="bg-white rounded-xl border border-[#E5E7EB] p-6 hover:shadow-sm transition-shadow">
                <div className="text-3xl mb-4">{s.icon}</div>
                <h3 className="font-semibold text-[#0F172A] mb-2">{s.title}</h3>
                <p className="text-sm text-[#6B7280] leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Why MB Research */}
        <div>
          <div className="inline-block text-xs font-semibold text-[#059669] bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full mb-5">Why MB Research</div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {whyCards.map(c => {
              const Icon = c.icon;
              return (
                <div key={c.title} className="bg-white rounded-xl border border-[#E5E7EB] p-6 hover:shadow-sm transition-shadow">
                  <div className="w-10 h-10 rounded-lg bg-[#F1F5F9] flex items-center justify-center mb-4">
                    <Icon size={18} className="text-[#0F172A]" />
                  </div>
                  <h3 className="font-semibold text-[#0F172A] mb-2">{c.title}</h3>
                  <p className="text-sm text-[#6B7280] leading-relaxed">{c.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
