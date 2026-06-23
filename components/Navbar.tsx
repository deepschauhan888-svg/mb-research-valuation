"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/monthly-summary", label: "Monthly Summary" },
  { href: "/enquiry", label: "Enquiry" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const isDashboard = pathname?.startsWith("/dashboard");
  if (isDashboard) return null;

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          background: "#FFFFFF",
          borderBottom: scrolled ? "1px solid #E5E7EB" : "1px solid transparent",
          boxShadow: scrolled ? "0 1px 8px rgba(0,0,0,0.05)" : "none",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10 h-[60px] flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5">
            <div className="rounded flex items-center justify-center" style={{ background: "#C8102E", padding: "4px 8px" }}>
              <span className="text-white font-black text-xs tracking-wide">mb</span>
            </div>
            <div>
              <span className="font-bold text-[15px] text-[#0F172A] tracking-tight">
                MB Research
              </span>
              <span className="hidden sm:inline text-[11px] text-[#6B7280] ml-2 font-medium">Valuation</span>
            </div>
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-1">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="px-4 py-2 rounded-md text-sm font-medium transition-colors duration-150"
                style={{
                  color: pathname === l.href ? "#0F172A" : "#6B7280",
                  background: pathname === l.href ? "#F1F5F9" : "transparent",
                }}
              >
                {l.label}
              </Link>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="/analyst-login"
              className="text-sm font-medium px-4 py-2 rounded-md transition-colors duration-150"
              style={{ color: "#6B7280" }}
            >
              Analyst Login
            </Link>
            <Link
              href="/enquiry"
              className="text-sm font-semibold px-4 py-2 rounded-md text-white transition-all duration-150"
              style={{ background: "#0F172A" }}
            >
              Get in Touch
            </Link>
          </div>

          <button className="lg:hidden p-1 text-[#6B7280]" onClick={() => setOpen(!open)}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="fixed inset-0 z-40 pt-[60px] bg-white lg:hidden">
          <div className="px-6 py-6 space-y-1">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="block px-4 py-3 rounded-lg text-base font-medium"
                style={{ color: pathname === l.href ? "#0F172A" : "#6B7280", background: pathname === l.href ? "#F1F5F9" : "transparent" }}
              >
                {l.label}
              </Link>
            ))}
            <div className="pt-4 space-y-2">
              <Link href="/analyst-login" className="block px-4 py-3 text-center rounded-lg border border-[#E5E7EB] text-sm font-medium text-[#374151]">Analyst Login</Link>
              <Link href="/enquiry" className="block px-4 py-3 text-center rounded-lg text-sm font-semibold text-white" style={{ background: "#0F172A" }}>Get in Touch</Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
