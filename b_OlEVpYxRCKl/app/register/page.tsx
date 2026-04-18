"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", nameTamil: "", email: "", phone: "", password: "", confirmPassword: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const set = (key: string, value: string) => setForm((f) => ({ ...f, [key]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!form.name || !form.email || !form.password) {
      setError("பெயர், மின்னஞ்சல் மற்றும் கடவுச்சொல் தேவை");
      return;
    }
    if (form.password.length < 6) {
      setError("கடவுச்சொல் குறைந்தது 6 எழுத்துகள் இருக்க வேண்டும்");
      return;
    }
    if (form.password !== form.confirmPassword) {
      setError("கடவுச்சொற்கள் பொருந்தவில்லை");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          nameTamil: form.nameTamil,
          email: form.email,
          phone: form.phone,
          password: form.password,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Registration failed");
        return;
      }

      setSuccess(true);
      setTimeout(() => router.push("/login"), 2000);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen bg-[var(--color-bg)] flex items-center justify-center px-4">
        <div className="bg-white rounded-2xl p-8 border border-[var(--color-border)] shadow-lg text-center max-w-md">
          <div className="text-6xl mb-4">🎉</div>
          <h2 className="text-2xl font-bold mb-2">பதிவு வெற்றி!</h2>
          <p className="text-[var(--color-muted)]">Your account has been created successfully. Redirecting to login...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--color-bg)] flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl p-8 border border-[var(--color-border)] shadow-lg">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold mb-2">பதிவு செய்க</h1>
            <p className="text-[var(--color-muted)]">Create your Mathat account</p>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm">
              ❌ {error}
            </div>
          )}

          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <label className="block text-sm font-medium mb-1">பெயர் (Name) *</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => set("name", e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-[var(--color-border)] focus:border-[var(--color-primary)] focus:outline-none text-base min-h-[48px]"
                placeholder="Full Name"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">பெயர் தமிழில் (Tamil Name)</label>
              <input
                type="text"
                value={form.nameTamil}
                onChange={(e) => set("nameTamil", e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-[var(--color-border)] focus:border-[var(--color-primary)] focus:outline-none text-base min-h-[48px]"
                placeholder="உங்கள் பெயர் தமிழில்"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">மின்னஞ்சல் (Email) *</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => set("email", e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-[var(--color-border)] focus:border-[var(--color-primary)] focus:outline-none text-base min-h-[48px]"
                placeholder="name@example.com"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">தொலைபேசி (Phone)</label>
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => set("phone", e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-[var(--color-border)] focus:border-[var(--color-primary)] focus:outline-none text-base min-h-[48px]"
                placeholder="+91 98765 43210"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">கடவுச்சொல் (Password) *</label>
              <input
                type="password"
                value={form.password}
                onChange={(e) => set("password", e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-[var(--color-border)] focus:border-[var(--color-primary)] focus:outline-none text-base min-h-[48px]"
                placeholder="••••••••"
                required
                minLength={6}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">கடவுச்சொல் உறுதிப்படுத்து *</label>
              <input
                type="password"
                value={form.confirmPassword}
                onChange={(e) => set("confirmPassword", e.target.value)}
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
              {loading ? "⏳ பதிவு செய்கிறது..." : "பதிவு செய்க"}
            </button>
          </form>

          <div className="mt-4 text-center text-sm text-[var(--color-muted)]">
            ஏற்கனவே கணக்கு உள்ளதா?{" "}
            <Link href="/login" className="text-[var(--color-primary)] font-semibold hover:underline">
              உள்நுழைக
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
