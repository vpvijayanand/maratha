"use client";

import Link from "next/link";
import { useState } from "react";
import { Search, SlidersHorizontal, Shield, Crown } from "lucide-react";
import { PROFILES, formatHeight } from "@/lib/profiles-data";

const RASI_OPTIONS = ["All", "மேஷம்", "ரிஷபம்", "மிதுனம்", "கடகம்", "சிம்மம்", "கன்னி", "துலாம்", "விருச்சிகம்", "தனுசு", "மகரம்", "கும்பம்", "மீனம்"];
const NATCHATHIRAMS = ["All", "அஸ்வினி", "பரணி", "கார்த்திகை", "ரோகிணி", "மிருகசீரிஷம்", "திருவாதிரை", "புனர்பூசம்", "பூசம்", "ஆயில்யம்", "மகம்", "பூரம்", "உத்திரம்", "ஹஸ்தம்", "சித்திரை", "சுவாதி", "விசாகம்", "அனுஷம்", "கேட்டை", "மூலம்", "பூராடம்", "உத்திராடம்", "திருவோணம்", "அவிட்டம்", "சதயம்", "பூரட்டாதி", "உத்திரட்டாதி", "ரேவதி"];

export default function SearchPage() {
  const [search, setSearch] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [ageRange, setAgeRange] = useState([18, 60]);
  const [rasiFilter, setRasiFilter] = useState("All");
  const [foodFilter, setFoodFilter] = useState("All");
  const [sortBy, setSortBy] = useState("score");

  const filtered = PROFILES.filter((p) => {
    if (search && !p.name.toLowerCase().includes(search.toLowerCase()) && !p.nameTamil.includes(search)) return false;
    if (p.age < ageRange[0] || p.age > ageRange[1]) return false;
    if (rasiFilter !== "All" && p.rasiTamil !== rasiFilter) return false;
    if (foodFilter !== "All" && p.diet !== foodFilter) return false;
    return true;
  }).sort((a, b) => sortBy === "score" ? b.matchScore - a.matchScore : a.age - b.age);

  return (
    <div className="min-h-screen bg-[var(--color-bg)] py-8">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-3xl font-bold mb-6">🔍 மேம்பட்ட தேடல்</h1>

        {/* Search bar */}
        <div className="flex gap-3 mb-4">
          <div className="flex-1 flex items-center gap-2 bg-white border border-[var(--color-border)] rounded-xl px-4">
            <Search className="w-5 h-5 text-[var(--color-muted)]" />
            <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="பெயர் தேடுக..." className="flex-1 py-3 focus:outline-none min-h-[48px] text-base" />
          </div>
          <button onClick={() => setShowFilters(!showFilters)} className="px-4 py-3 bg-white border border-[var(--color-border)] rounded-xl hover:border-[var(--color-primary)] transition min-h-[48px]">
            <SlidersHorizontal className="w-5 h-5" />
          </button>
        </div>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Filters Sidebar */}
          <div className={`lg:w-72 space-y-4 ${showFilters ? "block" : "hidden lg:block"}`}>
            <div className="bg-white rounded-xl p-5 border border-[var(--color-border)]">
              <h3 className="font-bold mb-3">வடிகட்டிகள்</h3>

              <div className="space-y-4 text-sm">
                <div>
                  <label className="font-medium">வயது வரம்பு: {ageRange[0]}–{ageRange[1]}</label>
                  <div className="flex gap-2 mt-1">
                    <input type="range" min="18" max="60" value={ageRange[0]} onChange={(e) => setAgeRange([+e.target.value, ageRange[1]])} className="flex-1" />
                    <input type="range" min="18" max="60" value={ageRange[1]} onChange={(e) => setAgeRange([ageRange[0], +e.target.value])} className="flex-1" />
                  </div>
                </div>

                <div>
                  <label className="font-medium">ராசி</label>
                  <select value={rasiFilter} onChange={(e) => setRasiFilter(e.target.value)} className="w-full mt-1 px-3 py-2 border border-[var(--color-border)] rounded-lg min-h-[44px]">
                    {RASI_OPTIONS.map((r) => <option key={r} value={r}>{r === "All" ? "அனைத்தும்" : r}</option>)}
                  </select>
                </div>

                <div>
                  <label className="font-medium">உணவு</label>
                  <select value={foodFilter} onChange={(e) => setFoodFilter(e.target.value)} className="w-full mt-1 px-3 py-2 border border-[var(--color-border)] rounded-lg min-h-[44px]">
                    <option value="All">அனைத்தும்</option>
                    <option value="Vegetarian">Vegetarian</option>
                    <option value="Non-Vegetarian">Non-Vegetarian</option>
                    <option value="Eggetarian">Eggetarian</option>
                  </select>
                </div>

                <div>
                  <label className="font-medium">வரிசைப்படுத்து</label>
                  <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="w-full mt-1 px-3 py-2 border border-[var(--color-border)] rounded-lg min-h-[44px]">
                    <option value="score">Profile Score</option>
                    <option value="age">Age</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="flex-1">
            <p className="text-sm text-[var(--color-muted)] mb-4">{filtered.length} results found</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filtered.map((p) => (
                <Link key={p.id} href={`/profile/${p.id}`} className="bg-white rounded-xl p-4 border border-[var(--color-border)] hover:shadow-lg hover:border-[var(--color-primary)] transition">
                  <div className="flex gap-3">
                    <div className="w-16 h-16 rounded-xl bg-[var(--color-secondary)]/20 flex items-center justify-center text-xl font-bold text-[var(--color-primary)] flex-shrink-0">{p.nameTamil[0]}</div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5">
                        <h3 className="font-bold truncate">{p.nameTamil}</h3>
                        {p.isVerified && <Shield className="w-3.5 h-3.5 text-green-600 flex-shrink-0" />}
                        {p.isPremium && <Crown className="w-3.5 h-3.5 text-yellow-500 flex-shrink-0" />}
                      </div>
                      <p className="text-xs text-[var(--color-muted)]">{p.age} · {p.locationTamil} · {p.profession}</p>
                      <div className="flex gap-1.5 mt-1.5">
                        <span className="text-[10px] bg-[var(--color-bg)] px-1.5 py-0.5 rounded">{p.rasiTamil}</span>
                        <span className="text-[10px] bg-[var(--color-bg)] px-1.5 py-0.5 rounded">{p.starTamil}</span>
                      </div>
                    </div>
                    <div className="w-12 h-12 rounded-full border-3 border-[var(--color-primary)] flex items-center justify-center flex-shrink-0">
                      <span className="text-xs font-bold text-[var(--color-primary)]">{p.matchScore}%</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
