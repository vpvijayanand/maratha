"use client";

import { RASIS, PLANETS, type RasiKey, type PlanetCode, type Chart } from "@/lib/astrology-data";

interface KoduGridProps {
  chart: Chart;
  lagnaHouse: RasiKey;
  mode: "rasi" | "navamsa";
  personName?: string;
  dob?: string;
  onToggle?: () => void;
}

const GRID_LAYOUT: (RasiKey | "center")[][] = [
  ["Meenam", "Mesham", "Rishabam", "Mithunam"],
  ["Kumbam", "center", "center", "Kadagam"],
  ["Magaram", "center", "center", "Simmam"],
  ["Dhanusu", "Viruchigam", "Thulam", "Kanni"],
];

export function KoduGrid({ chart, lagnaHouse, mode, personName, dob, onToggle }: KoduGridProps) {
  const renderCell = (rasi: RasiKey) => {
    const info = RASIS[rasi];
    const planets = chart[rasi] || [];
    const isLagna = rasi === lagnaHouse;

    return (
      <div
        key={rasi}
        className={`relative border border-[var(--color-border)] p-1.5 sm:p-2 flex flex-col items-center justify-center min-h-[60px] sm:min-h-[80px] transition-colors ${
          isLagna
            ? "border-2 border-[var(--color-primary)] bg-red-50"
            : planets.length > 0
            ? "bg-orange-50/50"
            : "bg-white"
        }`}
      >
        {/* House number */}
        <span className="absolute top-0.5 left-1 text-[9px] sm:text-[10px] text-[var(--color-muted)]">
          {info.number}
        </span>
        {isLagna && (
          <span className="absolute top-0.5 right-1 text-[8px] sm:text-[9px] font-bold text-[var(--color-primary)]">
            ல
          </span>
        )}

        {/* Planets */}
        <div className="flex flex-wrap gap-0.5 justify-center items-center">
          {planets.map((p) => (
            <span
              key={p}
              className={`text-xs sm:text-sm font-bold ${
                p === "La" ? "text-[var(--color-primary)]" : "text-[var(--color-dark)]"
              }`}
            >
              {PLANETS[p]?.tamil || p}
            </span>
          ))}
        </div>

        {/* Rasi name */}
        <span className="absolute bottom-0.5 text-[7px] sm:text-[8px] text-[var(--color-muted)] truncate max-w-full px-0.5">
          {info.tamil}
        </span>
      </div>
    );
  };

  return (
    <div className="w-full max-w-sm mx-auto">
      <div className="grid grid-cols-4 border border-[var(--color-border)] rounded-lg overflow-hidden">
        {/* Row 0 */}
        {(["Meenam", "Mesham", "Rishabam", "Mithunam"] as RasiKey[]).map(renderCell)}

        {/* Row 1: left cell, center (2 cols), right cell */}
        {renderCell("Kumbam")}
        <div className="col-span-2 row-span-2 border border-[var(--color-border)] bg-[var(--color-bg)] flex flex-col items-center justify-center p-2">
          <span className="text-sm sm:text-base font-bold text-[var(--color-primary)]">ஜாதகம்</span>
          {personName && (
            <span className="text-xs text-[var(--color-dark)] mt-1">{personName}</span>
          )}
          {dob && (
            <span className="text-[10px] text-[var(--color-muted)]">{dob}</span>
          )}
          <span className="text-[10px] text-[var(--color-muted)] mt-1">
            {mode === "rasi" ? "ராசி கட்டம்" : "நவாம்ச கட்டம்"}
          </span>
        </div>
        {renderCell("Kadagam")}

        {/* Row 2 */}
        {renderCell("Magaram")}
        {renderCell("Simmam")}

        {/* Row 3 */}
        {(["Dhanusu", "Viruchigam", "Thulam", "Kanni"] as RasiKey[]).map(renderCell)}
      </div>

      {/* Toggle */}
      {onToggle && (
        <div className="flex justify-center mt-3">
          <button
            onClick={onToggle}
            className="px-4 py-2 rounded-lg border border-[var(--color-border)] text-sm font-medium hover:bg-[var(--color-secondary)]/20 transition min-h-[44px]"
          >
            {mode === "rasi" ? "நவாம்சம் காண்க →" : "← ராசி காண்க"}
          </button>
        </div>
      )}
    </div>
  );
}
