"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useStore } from "@/lib/store";
import { Eye, EyeOff, ShieldCheck } from "lucide-react";

export default function AnalystLoginPage() {
  const router = useRouter();
  const login = useStore(s => s.login);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    // Demo credentials — in production this hits Supabase Auth
    await new Promise(r => setTimeout(r, 600));

    const DEMO_USERS = [
      { email: "analyst@mbresearch.in", password: "mbresearch2025" },
      { email: "admin@mbresearch.in",   password: "admin2025" },
      { email: "deep@mbresearch.in",    password: "deep2025" },
    ];

    const matched = DEMO_USERS.find(u => u.email === email && u.password === password);
    if (matched) {
      login(email);
      router.push("/dashboard");
    } else {
      setError("Invalid email or password. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F9FB] pt-[60px] flex items-center justify-center px-6">
      <div className="w-full max-w-md">
        {/* Logo card */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2.5 mb-4">
            <div className="rounded" style={{ background: "#C8102E", padding: "5px 10px" }}>
              <span className="text-white font-black text-sm">mb</span>
            </div>
            <span className="font-bold text-lg text-[#0F172A]">MB Research</span>
          </div>
          <h1 className="text-xl font-bold text-[#0F172A]">Analyst Login</h1>
          <p className="text-sm text-[#6B7280] mt-1">Sign in to access the analyst dashboard</p>
        </div>

        <div className="bg-white rounded-2xl border border-[#E5E7EB] shadow-sm p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs font-semibold text-[#374151] uppercase tracking-wider mb-1.5">Email Address</label>
              <input
                type="email"
                required
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="analyst@mbresearch.in"
                className="w-full border border-[#E5E7EB] rounded-lg px-4 py-2.5 text-sm text-[#0F172A] bg-white outline-none focus:ring-2 focus:ring-[#0F172A] focus:border-transparent transition-all"
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="text-xs font-semibold text-[#374151] uppercase tracking-wider">Password</label>
                <button type="button" className="text-xs text-[#6B7280] hover:text-[#0F172A] transition-colors">Forgot password?</button>
              </div>
              <div className="relative">
                <input
                  type={showPw ? "text" : "password"}
                  required
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••••"
                  className="w-full border border-[#E5E7EB] rounded-lg px-4 py-2.5 pr-11 text-sm text-[#0F172A] bg-white outline-none focus:ring-2 focus:ring-[#0F172A] focus:border-transparent transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPw(!showPw)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9CA3AF] hover:text-[#6B7280] transition-colors"
                >
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg px-4 py-3 text-sm text-red-700">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-lg text-sm font-semibold text-white transition-all disabled:opacity-60 flex items-center justify-center gap-2"
              style={{ background: "#0F172A" }}
            >
              {loading ? (
                <><div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> Signing in...</>
              ) : "Sign In"}
            </button>
          </form>
        </div>

        {/* Demo credentials box */}
        <div className="mt-5 bg-amber-50 border border-amber-200 rounded-xl p-4">
          <div className="flex items-start gap-2.5">
            <ShieldCheck size={15} className="text-amber-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-semibold text-amber-800 mb-1">Demo Credentials</p>
              <p className="text-xs text-amber-700">Email: <code className="font-mono bg-amber-100 px-1 rounded">analyst@mbresearch.in</code></p>
              <p className="text-xs text-amber-700 mt-0.5">Password: <code className="font-mono bg-amber-100 px-1 rounded">mbresearch2025</code></p>
            </div>
          </div>
        </div>

        <p className="text-center text-xs text-[#9CA3AF] mt-6">
          Authorised personnel only. All access is logged.
        </p>
      </div>
    </div>
  );
}
