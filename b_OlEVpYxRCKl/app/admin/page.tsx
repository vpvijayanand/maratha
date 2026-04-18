import Link from "next/link";
import { Users, FileCheck, Newspaper, BookOpen, Megaphone, CreditCard, Settings, TrendingUp } from "lucide-react";

const STATS = [
  { label: "Total Users", value: "5,234", icon: Users, color: "text-blue-600" },
  { label: "Active This Month", value: "1,890", icon: TrendingUp, color: "text-green-600" },
  { label: "New This Week", value: "127", icon: Users, color: "text-purple-600" },
  { label: "Pending Approvals", value: "34", icon: FileCheck, color: "text-orange-600" },
];

const ADMIN_LINKS = [
  { href: "/admin/users", label: "பயனர் நிர்வாகம்", labelEn: "User Management", icon: Users },
  { href: "/admin/profiles", label: "சுயவிவர ஒப்புதல்", labelEn: "Profile Approvals", icon: FileCheck },
  { href: "/admin/news", label: "செய்தி நிர்வாகம்", labelEn: "News Manager", icon: Newspaper },
  { href: "/admin/learn", label: "கற்றல் நிர்வாகம்", labelEn: "Learning Manager", icon: BookOpen },
  { href: "/admin/ads", label: "விளம்பர நிர்வாகம்", labelEn: "Ads Manager", icon: Megaphone },
  { href: "/admin/subscriptions", label: "சந்தா நிர்வாகம்", labelEn: "Subscriptions", icon: CreditCard },
  { href: "/admin/settings", label: "தள அமைப்புகள்", labelEn: "Platform Settings", icon: Settings },
];

export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-[var(--color-bg)] py-8">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-3xl font-bold mb-2">🛡️ நிர்வாக டாஷ்போர்டு</h1>
        <p className="text-[var(--color-muted)] mb-8">Admin Dashboard</p>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {STATS.map((s, i) => (
            <div key={i} className="bg-white rounded-xl p-5 border border-[var(--color-border)]">
              <s.icon className={`w-8 h-8 ${s.color} mb-2`} />
              <div className="text-2xl font-bold">{s.value}</div>
              <div className="text-sm text-[var(--color-muted)]">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Subscription chart placeholder */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 border border-[var(--color-border)]">
            <h3 className="font-bold mb-4">Subscription Distribution</h3>
            <div className="space-y-3">
              {[
                { tier: "Basic", count: 3200, pct: 61, color: "bg-gray-400" },
                { tier: "Silver", count: 1400, pct: 27, color: "bg-gray-500" },
                { tier: "Gold", count: 634, pct: 12, color: "bg-yellow-500" },
              ].map((t) => (
                <div key={t.tier}>
                  <div className="flex justify-between text-sm mb-1"><span>{t.tier}</span><span>{t.count} ({t.pct}%)</span></div>
                  <div className="w-full bg-[var(--color-border)] rounded-full h-3"><div className={`${t.color} h-3 rounded-full`} style={{ width: `${t.pct}%` }} /></div>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-white rounded-xl p-6 border border-[var(--color-border)]">
            <h3 className="font-bold mb-4">Monthly Revenue</h3>
            <div className="text-4xl font-bold text-[var(--color-primary)]">₹8,34,500</div>
            <p className="text-sm text-green-600 mt-1">↑ 12% from last month</p>
            <div className="mt-4 h-24 bg-[var(--color-bg)] rounded-lg flex items-end gap-1 p-2">
              {[30, 45, 55, 50, 65, 70, 80, 75, 90, 85, 95, 100].map((h, i) => (
                <div key={i} className="flex-1 bg-[var(--color-primary)]/70 rounded-t" style={{ height: `${h}%` }} />
              ))}
            </div>
          </div>
        </div>

        {/* Quick links */}
        <h2 className="text-xl font-bold mb-4">நிர்வாக பக்கங்கள்</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {ADMIN_LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="flex items-center gap-4 bg-white rounded-xl p-5 border border-[var(--color-border)] hover:shadow-md hover:border-[var(--color-primary)] transition">
              <l.icon className="w-8 h-8 text-[var(--color-primary)]" />
              <div>
                <h3 className="font-bold">{l.label}</h3>
                <p className="text-xs text-[var(--color-muted)]">{l.labelEn}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
