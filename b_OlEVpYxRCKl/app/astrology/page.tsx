"use client";

import { GROOM, BRIDE, PORUTHAMS } from "@/lib/astrology-data";
import { KoduGrid } from "@/components/astrology/KoduGrid";
import { PoruthamsTable } from "@/components/astrology/PoruthamsTable";

export default function AstrologyPage() {
  const totalScore = PORUTHAMS.reduce((s, p) => s + p.score, 0);
  const totalMax = PORUTHAMS.reduce((s, p) => s + p.max, 0);

  return (
    <div className="min-h-screen bg-[var(--color-bg)] py-8">
      <div className="max-w-5xl mx-auto px-4">
        <h1 className="text-3xl font-bold mb-2">🪐 ஜாதக பொருத்தம்</h1>
        <p className="text-[var(--color-muted)] mb-8">Traditional Tamil horoscope matching with 10 Poruthams</p>

        {/* Score Overview */}
        <div className="bg-white rounded-xl border border-[var(--color-border)] p-6 mb-6 text-center">
          <div className="text-5xl font-bold text-[var(--color-primary)]">{totalScore}/{totalMax}</div>
          <p className="text-[var(--color-muted)] mt-1">Overall Porutham Score</p>
          <div className="w-full bg-gray-200 rounded-full h-3 mt-4 max-w-md mx-auto">
            <div className="bg-[var(--color-primary)] h-3 rounded-full" style={{ width: `${(totalScore / totalMax) * 100}%` }} />
          </div>
        </div>

        {/* Charts */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-xl border border-[var(--color-border)] p-6">
            <h2 className="font-bold text-lg mb-4 text-center">🤵 மணமகன் ராசி கட்டம்</h2>
            <KoduGrid chart={GROOM.rasiChart} lagnaHouse={GROOM.lagna} mode="rasi" personName={GROOM.name} />
          </div>
          <div className="bg-white rounded-xl border border-[var(--color-border)] p-6">
            <h2 className="font-bold text-lg mb-4 text-center">👰 மணமகள் ராசி கட்டம்</h2>
            <KoduGrid chart={BRIDE.rasiChart} lagnaHouse={BRIDE.lagna} mode="rasi" personName={BRIDE.name} />
          </div>
        </div>

        {/* Poruthams Table */}
        <div className="bg-white rounded-xl border border-[var(--color-border)] p-6">
          <h2 className="font-bold text-lg mb-4">📊 பொருத்தங்கள் விவரம்</h2>
          <PoruthamsTable poruthams={PORUTHAMS} />
        </div>
      </div>
    </div>
  );
}
