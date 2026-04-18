"use client";

import { useParams } from "next/navigation";
import { PROFILES } from "@/lib/profiles-data";
import { PORUTHAMS, GROOM, BRIDE } from "@/lib/astrology-data";
import { KoduGrid } from "@/components/astrology/KoduGrid";
import { PoruthamsTable } from "@/components/astrology/PoruthamsTable";

export default function MatchDetailPage() {
  const { id } = useParams();
  const profile = PROFILES.find((p) => p.id === id) || PROFILES[0];
  const matchScore = profile.matchScore || 72;

  return (
    <div className="min-h-screen bg-[var(--color-bg)] py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="bg-white rounded-xl border border-[var(--color-border)] p-6 mb-6 flex flex-col md:flex-row gap-6">
          <div className="w-32 h-32 rounded-xl bg-[var(--color-secondary)]/20 flex items-center justify-center text-4xl">👤</div>
          <div className="flex-1">
            <h1 className="text-2xl font-bold">{profile.nameTamil}</h1>
            <p className="text-[var(--color-muted)]">{profile.name} · {profile.age} வயது</p>
            <p className="text-sm text-[var(--color-muted)] mt-1">{profile.locationTamil} · {profile.profession}</p>
            <div className="flex items-center gap-3 mt-4">
              <div className="flex items-center gap-2">
                <div className={`w-16 h-16 rounded-full border-4 flex items-center justify-center font-bold text-xl ${matchScore >= 70 ? "border-green-500 text-green-600" : matchScore >= 50 ? "border-amber-500 text-amber-600" : "border-red-500 text-red-600"}`}>
                  {matchScore}%
                </div>
                <span className="text-sm text-[var(--color-muted)]">Match Score</span>
              </div>
              <button className="ml-auto px-6 py-2 bg-[var(--color-primary)] text-white rounded-lg hover:opacity-90 font-medium">💬 Chat</button>
            </div>
          </div>
        </div>

        {/* Profile Details */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div className="bg-white rounded-xl border border-[var(--color-border)] p-6">
            <h2 className="font-bold text-lg mb-4">📋 Basic Details</h2>
            <div className="space-y-2 text-sm">
              {[
                ["Height", `${profile.heightCm} cm`],
                ["Education", profile.education],
                ["Profession", profile.profession],
                ["Location", profile.locationTamil],
                ["Community", profile.communityTamil],
                ["Diet", profile.diet],
                ["Star", profile.starTamil],
                ["Rasi", profile.rasiTamil],
              ].map(([label, value]) => (
                <div key={label} className="flex justify-between">
                  <span className="text-[var(--color-muted)]">{label}</span>
                  <span className="font-medium">{value}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-white rounded-xl border border-[var(--color-border)] p-6">
            <h2 className="font-bold text-lg mb-4">👨‍👩‍👧‍👦 Family</h2>
            <div className="space-y-2 text-sm">
              {[
                ["Father", profile.family?.father || "—"],
                ["Mother", profile.family?.mother || "—"],
                ["Siblings", profile.family?.siblings || "—"],
                ["Family Type", profile.family?.type || "—"],
              ].map(([label, value]) => (
                <div key={label} className="flex justify-between">
                  <span className="text-[var(--color-muted)]">{label}</span>
                  <span className="font-medium">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Horoscope */}
        <div className="bg-white rounded-xl border border-[var(--color-border)] p-6 mb-6">
          <h2 className="font-bold text-lg mb-4">🪐 ஜாதக பொருத்தம்</h2>
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div>
              <h3 className="text-sm font-medium text-center mb-2">Groom Chart</h3>
              <KoduGrid chart={GROOM.rasiChart} lagnaHouse={GROOM.lagna} mode="rasi" />
            </div>
            <div>
              <h3 className="text-sm font-medium text-center mb-2">Bride Chart</h3>
              <KoduGrid chart={BRIDE.rasiChart} lagnaHouse={BRIDE.lagna} mode="rasi" />
            </div>
          </div>
          <PoruthamsTable poruthams={PORUTHAMS} />
        </div>

        {/* Partner Preferences */}
        <div className="bg-white rounded-xl border border-[var(--color-border)] p-6">
          <h2 className="font-bold text-lg mb-4">💕 Partner Preferences</h2>
          <div className="space-y-2 text-sm">
            {profile.partnerPreferences && Object.entries(profile.partnerPreferences).map(([key, value]) => (
              <div key={key} className="flex justify-between">
                <span className="text-[var(--color-muted)] capitalize">{key.replace(/([A-Z])/g, " $1")}</span>
                <span className="font-medium">{String(value)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
