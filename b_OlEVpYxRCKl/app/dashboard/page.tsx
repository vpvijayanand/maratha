import Link from "next/link";
import { Heart, Bell, TrendingUp, Users } from "lucide-react";
import { PROFILES } from "@/lib/profiles-data";

export default function DashboardPage() {
  const stats = [
    { icon: Users, label: "Profile Views", value: "23", color: "text-blue-600" },
    { icon: Heart, label: "Interests Received", value: "5", color: "text-pink-600" },
    { icon: TrendingUp, label: "Match Score", value: "85%", color: "text-green-600" },
    { icon: Bell, label: "Notifications", value: "3", color: "text-orange-600" },
  ];

  return (
    <div className="min-h-screen bg-[var(--color-bg)] py-8">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-3xl font-bold mb-2">வணக்கம்! 👋</h1>
        <p className="text-[var(--color-muted)] mb-8">Welcome to your Mathat dashboard</p>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {stats.map((s, i) => (
            <div key={i} className="bg-white rounded-xl p-5 border border-[var(--color-border)]">
              <s.icon className={`w-8 h-8 ${s.color} mb-2`} />
              <div className="text-2xl font-bold">{s.value}</div>
              <div className="text-sm text-[var(--color-muted)]">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Match Suggestions */}
        <h2 className="text-xl font-bold mb-4">பரிந்துரைக்கப்பட்ட பொருத்தங்கள்</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {PROFILES.slice(0, 3).map((p) => (
            <Link key={p.id} href={`/profile/${p.id}`} className="bg-white rounded-xl p-5 border border-[var(--color-border)] hover:shadow-lg transition">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-[var(--color-secondary)]/30 flex items-center justify-center text-xl font-bold text-[var(--color-primary)]">
                  {p.nameTamil[0]}
                </div>
                <div>
                  <h3 className="font-bold">{p.nameTamil}</h3>
                  <p className="text-sm text-[var(--color-muted)]">{p.age} · {p.locationTamil} · {p.rasiTamil}</p>
                </div>
                <div className="ml-auto">
                  <span className="text-lg font-bold text-[var(--color-primary)]">{p.matchScore}%</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="flex flex-wrap gap-4">
          <Link href="/matches" className="px-6 py-3 bg-[var(--color-primary)] text-white rounded-xl font-semibold hover:bg-[var(--color-accent)] transition min-h-[44px]">
            பொருத்தம் காண்க
          </Link>
          <Link href="/pricing" className="px-6 py-3 border-2 border-[var(--color-primary)] text-[var(--color-primary)] rounded-xl font-semibold hover:bg-[var(--color-primary)] hover:text-white transition min-h-[44px]">
            மேம்படுத்து
          </Link>
        </div>
      </div>
    </div>
  );
}
