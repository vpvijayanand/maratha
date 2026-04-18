"use client";

import { useState } from "react";
import Link from "next/link";
import { Shield, Edit, Star, Users, Briefcase, MapPin } from "lucide-react";
import { KoduGrid } from "@/components/astrology/KoduGrid";
import { GROOM } from "@/lib/astrology-data";
import type { RasiKey } from "@/lib/astrology-data";

export default function OwnProfilePage() {
  const [chartMode, setChartMode] = useState<"rasi" | "navamsa">("rasi");
  const chart = chartMode === "rasi" ? GROOM.rasiChart : GROOM.navamsaChart;

  return (
    <div className="min-h-screen bg-[var(--color-bg)] py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold">என் சுயவிவரம்</h1>
          <Link href="/profile/create" className="flex items-center gap-2 px-4 py-2 bg-[var(--color-primary)] text-white rounded-xl text-sm font-semibold hover:bg-[var(--color-accent)] transition min-h-[44px]">
            <Edit className="w-4 h-4" /> திருத்து
          </Link>
        </div>

        {/* Profile Header */}
        <div className="bg-white rounded-2xl p-8 border border-[var(--color-border)] mb-6">
          <div className="flex flex-col md:flex-row gap-6 items-center">
            <div className="w-32 h-32 rounded-2xl bg-[var(--color-secondary)]/20 flex items-center justify-center text-4xl font-bold text-[var(--color-primary)]">
              அ
            </div>
            <div className="flex-1 text-center md:text-left">
              <div className="flex items-center gap-2 justify-center md:justify-start">
                <h2 className="text-2xl font-bold">அருண் வேலன்</h2>
                <Shield className="w-5 h-5 text-green-600" />
                <span className="bg-yellow-100 text-yellow-700 text-xs px-3 py-1 rounded-full font-bold">👑 Gold</span>
              </div>
              <p className="text-[var(--color-muted)]">29 வயது · ஆண் · Never Married</p>
              <p className="text-sm mt-1">மதுரை, தமிழ்நாடு</p>
              <div className="flex gap-2 mt-3 justify-center md:justify-start">
                <span className="text-xs bg-[var(--color-bg)] px-3 py-1 rounded-full">மீனம்</span>
                <span className="text-xs bg-[var(--color-bg)] px-3 py-1 rounded-full">உத்திரட்டாதி</span>
                <span className="text-xs bg-[var(--color-bg)] px-3 py-1 rounded-full">Vegetarian</span>
              </div>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 rounded-full border-4 border-green-500 flex items-center justify-center">
                <span className="text-xl font-bold text-green-600">92%</span>
              </div>
              <span className="text-xs text-[var(--color-muted)]">Profile Complete</span>
            </div>
          </div>
        </div>

        {/* Sections */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            { icon: Briefcase, title: "தொழில்", items: [["பதவி", "Senior Software Engineer"], ["நிறுவனம்", "Google"], ["இடம்", "Bengaluru"], ["வருமானம்", "₹20–50 Lakh"]] },
            { icon: Users, title: "குடும்பம்", items: [["குடும்ப வகை", "Nuclear"], ["தந்தை", "Professor, IIT Madras"], ["தாய்", "Doctor"], ["மதிப்புகள்", "Moderate"]] },
            { icon: Star, title: "ஜோதிடம்", items: [["ராசி", "மீனம் (Pisces)"], ["நட்சத்திரம்", "உத்திரட்டாதி"], ["லக்னம்", "சிம்மம்"], ["பிறப்பு நேரம்", "06:42 AM"]] },
            { icon: MapPin, title: "இருப்பிடம்", items: [["நகரம்", "Madurai"], ["மாநிலம்", "Tamil Nadu"], ["சொந்த ஊர்", "Madurai"], ["இடமாற்றம்", "Open"]] },
          ].map((section, i) => (
            <div key={i} className="bg-white rounded-xl p-6 border border-[var(--color-border)]">
              <h3 className="text-lg font-bold mb-3 flex items-center gap-2">
                <section.icon className="w-5 h-5 text-[var(--color-primary)]" /> {section.title}
              </h3>
              <div className="space-y-2 text-sm">
                {section.items.map(([label, value], j) => (
                  <div key={j} className="flex justify-between">
                    <span className="text-[var(--color-muted)]">{label}</span>
                    <span className="font-medium">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Rasi & Navamsa Charts */}
        <div className="bg-white rounded-xl p-6 border border-[var(--color-border)] mt-6">
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
            <Star className="w-5 h-5 text-[var(--color-primary)]" /> ராசி / நவாம்ச கட்டம்
          </h3>
          <KoduGrid
            chart={chart}
            lagnaHouse={GROOM.lagna}
            mode={chartMode}
            personName="அருண் வேலன்"
            dob="1997-03-15"
            onToggle={() => setChartMode(chartMode === "rasi" ? "navamsa" : "rasi")}
          />
        </div>
      </div>
    </div>
  );
}
