"use client";

import Link from "next/link";

export default function ContinuePage() {
  const steps = [
    { label: "சுயவிவரம் நிறைவு செய்க", labelEn: "Complete Profile", href: "/profile/create", done: true },
    { label: "புகைப்படம் சேர்க்க", labelEn: "Add Photos", href: "/profile/create", done: false },
    { label: "ஜாதகம் பதிவிடுக", labelEn: "Add Horoscope", href: "/profile/create", done: false },
    { label: "பொருத்தங்களைப் பாருங்கள்", labelEn: "View Matches", href: "/matches", done: false },
  ];

  return (
    <div className="min-h-screen bg-[var(--color-bg)] flex items-center justify-center py-12">
      <div className="max-w-md w-full px-4">
        <h1 className="text-2xl font-bold text-center mb-2">அடுத்த படிகள்</h1>
        <p className="text-center text-[var(--color-muted)] mb-8">Complete these steps to get the best matches</p>
        <div className="space-y-4">
          {steps.map((step, i) => (
            <Link key={i} href={step.href} className="flex items-center gap-4 bg-white rounded-xl border border-[var(--color-border)] p-4 hover:shadow-md transition">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${step.done ? "bg-green-100 text-green-600" : "bg-[var(--color-secondary)]/20 text-[var(--color-primary)]"}`}>
                {step.done ? "✓" : i + 1}
              </div>
              <div>
                <div className="font-medium">{step.label}</div>
                <div className="text-xs text-[var(--color-muted)]">{step.labelEn}</div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
