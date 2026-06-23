import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-[#E5E7EB] mt-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="rounded" style={{ background: "#C8102E", padding: "4px 8px" }}>
                <span className="text-white font-black text-xs">mb</span>
              </div>
              <span className="font-bold text-[15px] text-[#0F172A]">MB Research Valuation</span>
            </div>
            <p className="text-sm text-[#6B7280] leading-relaxed max-w-sm">
              Independent real estate valuation and research across India&apos;s most dynamic property markets. Institutional-grade intelligence for informed decisions.
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold text-[#9CA3AF] uppercase tracking-widest mb-4">Platform</p>
            <ul className="space-y-2.5">
              {[["Home","/"],["About","/about"],["Monthly Summary","/monthly-summary"],["Enquiry","/enquiry"]].map(([l,h])=>(
                <li key={l}><Link href={h} className="text-sm text-[#6B7280] hover:text-[#0F172A] transition-colors">{l}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold text-[#9CA3AF] uppercase tracking-widest mb-4">Contact</p>
            <ul className="space-y-2.5 text-sm text-[#6B7280]">
              <li>research@mbresearch.in</li>
              <li>Mumbai, Maharashtra</li>
              <li>Mon–Sat · 9 AM – 7 PM</li>
            </ul>
          </div>
        </div>
        <div className="mt-10 pt-6 border-t border-[#F3F4F6] flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-[#9CA3AF]">© {new Date().getFullYear()} MB Research Valuation. All rights reserved.</p>
          <p className="text-xs text-[#D1D5DB]">Actionable Insights · Independent Research</p>
        </div>
      </div>
    </footer>
  );
}
