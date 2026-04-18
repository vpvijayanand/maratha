"use client";

import Link from "next/link";
import { useState } from "react";
import { Search, Filter, Shield, Crown } from "lucide-react";
import { PROFILES, formatHeight } from "@/lib/profiles-data";

const RASI_OPTIONS = ["All", "ரிஷபம்", "சிம்மம்", "கன்னி", "துலாம்", "தனுசு", "விருச்சிகம்", "மிதுனம்", "மீனம்"];

export default function MatchesPage() {
  const [search, setSearch] = useState("");
  const [rasiFilter, setRasiFilter] = useState("All");
  const [sortBy, setSortBy] = useState<"score" | "age">("score");

  const filtered = PROFILES
    .filter((p) => {
      if (search && !p.name.toLowerCase().includes(search.toLowerCase()) && !p.nameTamil.includes(search)) return false;
      if (rasiFilter !== "All" && p.rasiTamil !== rasiFilter) return false;
      return true;
    })
    .sort((a, b) => sortBy === "score" ? b.matchScore - a.matchScore : a.age - b.age);

  return (
    <div className="min-h-screen bg-[var(--color-bg)] py-8">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-3xl font-bold mb-6">பொருத்தங்கள்</h1>

        {/* Filters */}
        <div className="bg-white rounded-xl p-4 border border-[var(--color-border)] mb-6 flex flex-wrap gap-4 items-center">
          <div className="flex items-center gap-2 flex-1 min-w-[200px]">
            <Search className="w-5 h-5 text-[var(--color-muted)]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="பெயர் தேடுக..."
              className="flex-1 px-3 py-2 border border-[var(--color-border)] rounded-lg focus:outline-none focus:border-[var(--color-primary)] min-h-[44px]"
            />
          </div>
          <select
            value={rasiFilter}
            onChange={(e) => setRasiFilter(e.target.value)}
            className="px-3 py-2 border border-[var(--color-border)] rounded-lg min-h-[44px]"
          >
            {RASI_OPTIONS.map((r) => <option key={r} value={r}>{r === "All" ? "அனைத்து ராசி" : r}</option>)}
          </select>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as "score" | "age")}
            className="px-3 py-2 border border-[var(--color-border)] rounded-lg min-h-[44px]"
          >
            <option value="score">Score</option>
            <option value="age">Age</option>
          </select>
        </div>

        {/* Results */}
        <p className="text-sm text-[var(--color-muted)] mb-4">{filtered.length} profiles found</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((p) => (
            <Link key={p.id} href={`/profile/${p.id}`} className="bg-white rounded-xl p-5 border border-[var(--color-border)] hover:shadow-lg hover:border-[var(--color-primary)] transition">
              <div className="flex gap-4">
                <div className="w-20 h-20 rounded-xl bg-[var(--color-secondary)]/20 flex items-center justify-center text-2xl font-bold text-[var(--color-primary)] flex-shrink-0">
                  {p.nameTamil[0]}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-bold text-lg">{p.nameTamil}</h3>
                    {p.isVerified && <Shield className="w-4 h-4 text-green-600" />}
                    {p.isPremium && <Crown className="w-4 h-4 text-yellow-500" />}
                  </div>
                  <p className="text-sm text-[var(--color-muted)]">{p.age} வயது · {formatHeight(p.heightCm)} · {p.locationTamil}</p>
                  <p className="text-sm mt-1">{p.profession}{p.company ? ` @ ${p.company}` : ""}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-xs bg-[var(--color-bg)] px-2 py-1 rounded">{p.rasiTamil}</span>
                    <span className="text-xs bg-[var(--color-bg)] px-2 py-1 rounded">{p.starTamil}</span>
                    <span className="text-xs bg-[var(--color-bg)] px-2 py-1 rounded">{p.diet}</span>
                  </div>
                </div>
                <div className="flex flex-col items-center justify-center">
                  <div className="w-14 h-14 rounded-full border-4 border-[var(--color-primary)] flex items-center justify-center">
                    <span className="text-sm font-bold text-[var(--color-primary)]">{p.matchScore}%</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
