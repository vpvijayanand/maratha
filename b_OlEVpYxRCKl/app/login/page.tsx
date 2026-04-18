"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!email || !password) { setError("மின்னஞ்சல் மற்றும் கடவுச்சொல் தேவை"); return; }

    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error || "Login failed"); return; }

      // Store user in localStorage for now
      localStorage.setItem("mathat_user", JSON.stringify(data));
      router.push(data.role === "ADMIN" ? "/admin" : "/dashboard");
    } catch {
      setError("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[var(--color-bg)] flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl p-8 border border-[var(--color-border)] shadow-lg">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold mb-2">உள்நுழைக</h1>
            <p className="text-[var(--color-muted)]">Login to your Mathat account</p>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm">
              ❌ {error}
            </div>
          )}

          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <label className="block text-sm font-medium mb-1">மின்னஞ்சல் (Email)</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-[var(--color-border)] focus:border-[var(--color-primary)] focus:outline-none text-base min-h-[48px]"
                placeholder="name@example.com"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">கடவுச்சொல் (Password)</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-[var(--color-border)] focus:border-[var(--color-primary)] focus:outline-none text-base min-h-[48px]"
                placeholder="••••••••"
                required
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 bg-[var(--color-primary)] text-white rounded-xl text-base font-bold hover:bg-[var(--color-accent)] transition min-h-[48px] disabled:opacity-50"
            >
              {loading ? "⏳ உள்நுழைகிறது..." : "உள்நுழைக"}
            </button>
          </form>

          <div className="mt-4 p-3 bg-[var(--color-bg)] rounded-xl text-xs text-[var(--color-muted)]">
            <p className="font-medium mb-1">🔑 Demo Credentials:</p>
            <p>Admin: admin@mathat.com / Mathat@2026</p>
            <p>User: priya@mathat.com / Mathat@2026</p>
          </div>

          <div className="mt-4 text-center text-sm text-[var(--color-muted)]">
            புதிய பயனரா?{" "}
            <Link href="/register" className="text-[var(--color-primary)] font-semibold hover:underline">
              பதிவு செய்க
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
