"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { EnquiryForm } from "@/types/valuation";
import { CheckCircle, ArrowRight } from "lucide-react";

const CITIES = ["Mumbai","Delhi NCR","Bengaluru","Pune","Hyderabad","Chennai","Kolkata","Gurugram","Noida","Ahmedabad","Other"];
const PROPERTY_TYPES = ["Residential — Apartment","Residential — Villa","Residential — Plot","Commercial — Office","Commercial — Retail","Commercial — Warehouse","Land","Portfolio"];

export default function EnquiryPage() {
  const [submitted, setSubmitted] = useState(false);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<EnquiryForm>();

  const onSubmit = async (data: EnquiryForm) => {
    // Try API, fall back gracefully
    try {
      await fetch("/api/enquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
    } catch { /* offline/no backend */ }
    setSubmitted(true);
  };

  const inputClass = (hasError?: boolean) =>
    `w-full border rounded-lg px-4 py-2.5 text-sm text-[#0F172A] bg-white outline-none transition-all ${hasError ? "border-red-400 focus:ring-2 focus:ring-red-200" : "border-[#E5E7EB] focus:ring-2 focus:ring-[#0F172A] focus:ring-offset-0"}`;

  if (submitted) {
    return (
      <div className="min-h-screen bg-[#F8F9FB] pt-[60px] flex items-center justify-center px-6">
        <div className="bg-white rounded-2xl border border-[#E5E7EB] p-12 max-w-md w-full text-center shadow-sm">
          <div className="w-14 h-14 bg-emerald-50 border border-emerald-200 rounded-full flex items-center justify-center mx-auto mb-5">
            <CheckCircle size={28} className="text-[#059669]" />
          </div>
          <h2 className="text-xl font-bold text-[#0F172A] mb-3">Enquiry Received</h2>
          <p className="text-sm text-[#6B7280] leading-relaxed">
            Thank you for contacting MB Research. Our team will get in touch with you shortly.
          </p>
          <div className="mt-6 p-4 bg-[#F8F9FB] rounded-xl border border-[#F3F4F6] text-xs text-[#9CA3AF]">
            We respond to all enquiries within <span className="font-semibold text-[#374151]">24 hours</span>, Mon–Sat.
          </div>
          <button
            onClick={() => setSubmitted(false)}
            className="mt-6 text-sm font-medium text-[#6B7280] hover:text-[#0F172A] transition-colors"
          >
            Submit another enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8F9FB] pt-[60px]">
      {/* Header */}
      <div className="bg-white border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-8">
          <h1 className="text-xl font-bold text-[#0F172A]">Enquiry</h1>
          <p className="text-sm text-[#6B7280] mt-0.5">Request a valuation or get in touch with our research team</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl border border-[#E5E7EB] p-8">
              <h2 className="text-base font-semibold text-[#0F172A] mb-6">Contact Details</h2>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold text-[#374151] mb-1.5 uppercase tracking-wider">Name *</label>
                    <input {...register("name", { required: "Name is required" })} placeholder="Your full name" className={inputClass(!!errors.name)} />
                    {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name.message}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#374151] mb-1.5 uppercase tracking-wider">Company *</label>
                    <input {...register("company", { required: "Company is required" })} placeholder="Bank, NBFC, Developer..." className={inputClass(!!errors.company)} />
                    {errors.company && <p className="text-xs text-red-500 mt-1">{errors.company.message}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold text-[#374151] mb-1.5 uppercase tracking-wider">Email *</label>
                    <input {...register("email", { required: "Email is required", pattern: { value: /^\S+@\S+$/, message: "Invalid email" } })} type="email" placeholder="you@company.com" className={inputClass(!!errors.email)} />
                    {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#374151] mb-1.5 uppercase tracking-wider">Phone *</label>
                    <input {...register("phone", { required: "Phone is required" })} type="tel" placeholder="+91 98XXX XXXXX" className={inputClass(!!errors.phone)} />
                    {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone.message}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold text-[#374151] mb-1.5 uppercase tracking-wider">City *</label>
                    <select {...register("city", { required: "City is required" })} className={inputClass(!!errors.city)}>
                      <option value="">Select city...</option>
                      {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                    {errors.city && <p className="text-xs text-red-500 mt-1">{errors.city.message}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#374151] mb-1.5 uppercase tracking-wider">Property Type *</label>
                    <select {...register("property_type", { required: "Property type is required" })} className={inputClass(!!errors.property_type)}>
                      <option value="">Select type...</option>
                      {PROPERTY_TYPES.map(p => <option key={p} value={p}>{p}</option>)}
                    </select>
                    {errors.property_type && <p className="text-xs text-red-500 mt-1">{errors.property_type.message}</p>}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#374151] mb-1.5 uppercase tracking-wider">Approximate Property Value</label>
                  <input {...register("property_value")} placeholder="e.g. ₹2 Cr, ₹50 L, ₹200 Cr portfolio..." className={inputClass()} />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#374151] mb-1.5 uppercase tracking-wider">Requirement *</label>
                  <select {...register("requirement", { required: "Please select a requirement" })} className={inputClass(!!errors.requirement)}>
                    <option value="">Select requirement...</option>
                    <option>Valuation for Home Loan</option>
                    <option>Valuation for Investment Decision</option>
                    <option>Valuation for Legal/Court</option>
                    <option>Portfolio Assessment</option>
                    <option>Market Research Report</option>
                    <option>NPA / Stressed Asset Valuation</option>
                    <option>Other</option>
                  </select>
                  {errors.requirement && <p className="text-xs text-red-500 mt-1">{errors.requirement.message}</p>}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#374151] mb-1.5 uppercase tracking-wider">Message</label>
                  <textarea {...register("message")} rows={4} placeholder="Property location, specific requirements, timeline, any additional context..." className={`${inputClass()} resize-y`} />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-semibold text-white transition-all disabled:opacity-60"
                  style={{ background: "#0F172A" }}
                >
                  {isSubmitting ? (
                    <><div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> Submitting...</>
                  ) : (
                    <> Submit Enquiry <ArrowRight size={15} /></>
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* Info sidebar */}
          <div className="space-y-4">
            <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
              <h3 className="text-sm font-semibold text-[#0F172A] mb-4">Contact Information</h3>
              <div className="space-y-4 text-sm">
                <div>
                  <p className="text-xs font-semibold text-[#9CA3AF] uppercase tracking-wider mb-1">Email</p>
                  <p className="text-[#374151]">research@mbresearch.in</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#9CA3AF] uppercase tracking-wider mb-1">Office</p>
                  <p className="text-[#374151]">Mumbai, Maharashtra<br />India — 400 001</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#9CA3AF] uppercase tracking-wider mb-1">Hours</p>
                  <p className="text-[#374151]">Mon–Sat · 9 AM – 7 PM IST</p>
                </div>
              </div>
            </div>

            <div className="bg-[#F0FDF4] rounded-xl border border-emerald-200 p-6">
              <div className="w-8 h-8 bg-emerald-100 rounded-lg flex items-center justify-center mb-3">
                <CheckCircle size={16} className="text-[#059669]" />
              </div>
              <p className="text-sm font-semibold text-[#065F46] mb-1">24-Hour Response</p>
              <p className="text-xs text-[#047857] leading-relaxed">We respond to all enquiries within one business day. Most assignments begin within 48 hours of confirmation.</p>
            </div>

            <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
              <p className="text-xs font-semibold text-[#9CA3AF] uppercase tracking-wider mb-3">Who Works With Us</p>
              <div className="space-y-2">
                {["Banks & NBFCs","Real Estate Developers","Institutional Investors","Family Offices","Private Equity Firms","Home Buyers"].map(t => (
                  <div key={t} className="flex items-center gap-2.5 text-sm text-[#6B7280]">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                    {t}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
