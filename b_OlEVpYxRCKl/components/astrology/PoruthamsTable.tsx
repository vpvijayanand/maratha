"use client";

import { PORUTHAMS } from "@/lib/astrology-data";
import type { Porutham } from "@/lib/astrology-data";

interface PoruthamsTableProps {
  poruthams?: Porutham[];
}

export function PoruthamsTable({ poruthams = PORUTHAMS }: PoruthamsTableProps) {
  const passed = poruthams.filter((p) => p.passed).length;
  const total = poruthams.length;
  const scoreColor =
    passed <= 4 ? "text-red-600" : passed <= 6 ? "text-amber-600" : passed <= 8 ? "text-green-600" : "text-yellow-600";
  const scoreBg =
    passed <= 4 ? "bg-red-100" : passed <= 6 ? "bg-amber-100" : passed <= 8 ? "bg-green-100" : "bg-yellow-100";

  return (
    <div className="bg-white rounded-xl border border-[var(--color-border)] overflow-hidden">
      <div className="p-4 border-b border-[var(--color-border)]">
        <h3 className="text-lg font-bold">10 பொருத்தங்கள்</h3>
        <p className="text-xs text-[var(--color-muted)]">Porutham Compatibility</p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-[var(--color-bg)]">
            <tr>
              <th className="text-left py-2 px-3 font-medium">தமிழ்</th>
              <th className="text-left py-2 px-3 font-medium">English</th>
              <th className="text-center py-2 px-3 font-medium">Result</th>
              <th className="text-center py-2 px-3 font-medium">Score</th>
            </tr>
          </thead>
          <tbody>
            {poruthams.map((p) => (
              <tr
                key={p.key}
                className={`border-b border-[var(--color-border)] ${
                  p.passed ? "bg-green-50/50" : "bg-red-50/50"
                }`}
              >
                <td className="py-2.5 px-3 font-medium">{p.tamil}</td>
                <td className="py-2.5 px-3 text-[var(--color-muted)]">{p.english}</td>
                <td className="py-2.5 px-3 text-center text-lg">{p.passed ? "✅" : "❌"}</td>
                <td className="py-2.5 px-3 text-center font-bold">{p.score}/{p.max}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className={`p-4 text-center ${scoreBg}`}>
        <span className={`text-3xl font-bold ${scoreColor}`}>{passed}</span>
        <span className="text-lg text-[var(--color-muted)]"> / {total} பொருத்தங்கள்</span>
        <div className="mt-1 text-sm">
          {passed >= 7 ? "🎉 நல்ல பொருத்தம்!" : passed >= 5 ? "⚠️ சராசரி பொருத்தம்" : "⛔ குறைவான பொருத்தம்"}
        </div>
      </div>
    </div>
  );
}
