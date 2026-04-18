import Link from "next/link";
import { notFound } from "next/navigation";
import { Shield, Crown, Heart, MessageCircle, Star } from "lucide-react";
import { PROFILES, formatHeight } from "@/lib/profiles-data";
import { PORUTHAMS, GROOM } from "@/lib/astrology-data";
import { KoduGrid } from "@/components/astrology/KoduGrid";

export default async function ProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const profile = PROFILES.find((p) => p.id === id);
  if (!profile) return notFound();

  return (
    <div className="min-h-screen bg-[var(--color-bg)] py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="bg-white rounded-2xl p-8 border border-[var(--color-border)] mb-6">
          <div className="flex flex-col md:flex-row gap-6">
            <div className="w-32 h-32 rounded-2xl bg-[var(--color-secondary)]/20 flex items-center justify-center text-4xl font-bold text-[var(--color-primary)] flex-shrink-0">
              {profile.nameTamil[0]}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <h1 className="text-3xl font-bold">{profile.nameTamil}</h1>
                {profile.isVerified && <Shield className="w-5 h-5 text-green-600" />}
                {profile.isPremium && <span className="bg-yellow-100 text-yellow-700 text-xs px-3 py-1 rounded-full font-bold">👑 Gold</span>}
              </div>
              <p className="text-[var(--color-muted)] text-lg">{profile.name} · {profile.age} வயது</p>
              <p className="text-sm mt-1">{profile.locationTamil} · {formatHeight(profile.heightCm)}</p>
              <p className="text-sm mt-1">{profile.profession}{profile.company ? ` @ ${profile.company}` : ""}</p>

              <div className="flex gap-3 mt-4">
                <button className="px-6 py-3 bg-[var(--color-primary)] text-white rounded-xl font-semibold hover:bg-[var(--color-accent)] transition min-h-[44px] flex items-center gap-2">
                  <Heart className="w-5 h-5" /> ஆர்வம் தெரிவிக்க
                </button>
                <button className="px-6 py-3 border-2 border-[var(--color-primary)] text-[var(--color-primary)] rounded-xl font-semibold hover:bg-[var(--color-primary)] hover:text-white transition min-h-[44px] flex items-center gap-2">
                  <MessageCircle className="w-5 h-5" /> Chat
                </button>
              </div>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-24 h-24 rounded-full border-4 border-[var(--color-primary)] flex items-center justify-center">
                <span className="text-2xl font-bold text-[var(--color-primary)]">{profile.matchScore}%</span>
              </div>
              <span className="text-xs text-[var(--color-muted)] mt-1">Match Score</span>
            </div>
          </div>
        </div>

        {/* About */}
        <div className="bg-white rounded-xl p-6 border border-[var(--color-border)] mb-6">
          <h2 className="text-xl font-bold mb-3">பற்றி</h2>
          <p className="text-[var(--color-text)] leading-relaxed">{profile.about}</p>
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {/* Astrology */}
          <div className="bg-white rounded-xl p-6 border border-[var(--color-border)]">
            <h2 className="text-xl font-bold mb-3 flex items-center gap-2">
              <Star className="w-5 h-5 text-[var(--color-primary)]" /> ஜோதிடம்
            </h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-[var(--color-muted)]">ராசி</span><span className="font-medium">{profile.rasiTamil} ({profile.rasi})</span></div>
              <div className="flex justify-between"><span className="text-[var(--color-muted)]">நட்சத்திரம்</span><span className="font-medium">{profile.starTamil} ({profile.star})</span></div>
              <div className="flex justify-between"><span className="text-[var(--color-muted)]">உணவு</span><span className="font-medium">{profile.diet}</span></div>
            </div>
          </div>

          {/* Family */}
          <div className="bg-white rounded-xl p-6 border border-[var(--color-border)]">
            <h2 className="text-xl font-bold mb-3">குடும்பம்</h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-[var(--color-muted)]">தந்தை</span><span className="font-medium">{profile.family.father}</span></div>
              <div className="flex justify-between"><span className="text-[var(--color-muted)]">தாய்</span><span className="font-medium">{profile.family.mother}</span></div>
              <div className="flex justify-between"><span className="text-[var(--color-muted)]">உடன்பிறப்புகள்</span><span className="font-medium">{profile.family.siblings}</span></div>
              <div className="flex justify-between"><span className="text-[var(--color-muted)]">குடும்ப வகை</span><span className="font-medium">{profile.family.type}</span></div>
              <div className="flex justify-between"><span className="text-[var(--color-muted)]">மதிப்புகள்</span><span className="font-medium">{profile.family.values}</span></div>
            </div>
          </div>
        </div>

        {/* Rasi & Navamsa Charts */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div className="bg-white rounded-xl p-6 border border-[var(--color-border)]">
            <h2 className="text-lg font-bold mb-3 text-center">ராசி கட்டம்</h2>
            <KoduGrid chart={GROOM.rasiChart} lagnaHouse={GROOM.lagna} mode="rasi" personName={profile.nameTamil} />
          </div>
          <div className="bg-white rounded-xl p-6 border border-[var(--color-border)]">
            <h2 className="text-lg font-bold mb-3 text-center">நவாம்ச கட்டம்</h2>
            <KoduGrid chart={GROOM.navamsaChart} lagnaHouse={GROOM.lagna} mode="navamsa" personName={profile.nameTamil} />
          </div>
        </div>

        {/* Poruthams */}
        <div className="bg-white rounded-xl p-6 border border-[var(--color-border)]">
          <h2 className="text-xl font-bold mb-4">10 பொருத்தங்கள்</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[var(--color-border)]">
                  <th className="text-left py-2 px-3">Tamil</th>
                  <th className="text-left py-2 px-3">English</th>
                  <th className="text-center py-2 px-3">Result</th>
                  <th className="text-center py-2 px-3">Score</th>
                </tr>
              </thead>
              <tbody>
                {PORUTHAMS.map((p) => (
                  <tr key={p.key} className={`border-b border-[var(--color-border)] ${p.passed ? "bg-green-50" : "bg-red-50"}`}>
                    <td className="py-2 px-3 font-medium">{p.tamil}</td>
                    <td className="py-2 px-3">{p.english}</td>
                    <td className="py-2 px-3 text-center">{p.passed ? "✅" : "❌"}</td>
                    <td className="py-2 px-3 text-center font-bold">{p.score}/{p.max}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-4 text-center">
            <span className="text-2xl font-bold text-[var(--color-primary)]">
              {PORUTHAMS.filter((p) => p.passed).length} / 10
            </span>
            <span className="text-[var(--color-muted)] ml-2">பொருத்தங்கள்</span>
          </div>
        </div>

        <div className="mt-6">
          <Link href="/matches" className="text-[var(--color-primary)] font-semibold hover:underline">
            ← பொருத்தங்கள் பக்கத்திற்கு திரும்பு
          </Link>
        </div>
      </div>
    </div>
  );
}
