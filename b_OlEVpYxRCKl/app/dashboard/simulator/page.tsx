"use client";

import { useState } from "react";
import type { SubscriptionTier } from "@/types";

const TIER_LIMITS: Record<SubscriptionTier, { views: number; chats: number; horoscope: boolean; photoUnlock: boolean }> = {
  basic: { views: 5, chats: 0, horoscope: false, photoUnlock: false },
  silver: { views: 20, chats: 10, horoscope: true, photoUnlock: false },
  gold: { views: 999, chats: 999, horoscope: true, photoUnlock: true },
};

export default function SimulatorPage() {
  const [tier, setTier] = useState<SubscriptionTier>("basic");
  const limits = TIER_LIMITS[tier];

  return (
    <div className="min-h-screen bg-[var(--color-bg)] py-8">
      <div className="max-w-2xl mx-auto px-4">
        <h1 className="text-3xl font-bold mb-2">🧪 Subscription Simulator</h1>
        <p className="text-[var(--color-muted)] mb-6">Test how features behave across subscription tiers</p>

        <div className="flex gap-3 mb-8">
          {(["basic", "silver", "gold"] as SubscriptionTier[]).map((t) => (
            <button key={t} onClick={() => setTier(t)} className={`flex-1 py-3 rounded-xl font-medium text-sm capitalize transition ${tier === t ? "bg-[var(--color-primary)] text-white" : "bg-white border border-[var(--color-border)]"}`}>
              {t}
            </button>
          ))}
        </div>

        <div className="bg-white rounded-xl border border-[var(--color-border)] divide-y divide-[var(--color-border)]">
          {[
            { label: "Daily Profile Views", value: limits.views === 999 ? "Unlimited" : `${limits.views}/day` },
            { label: "Chat Messages", value: limits.chats === 999 ? "Unlimited" : limits.chats === 0 ? "❌ Locked" : `${limits.chats}/day` },
            { label: "Horoscope Matching", value: limits.horoscope ? "✅ Available" : "❌ Locked" },
            { label: "Photo Unlock", value: limits.photoUnlock ? "✅ Available" : "❌ Locked" },
          ].map((item) => (
            <div key={item.label} className="flex justify-between items-center p-4">
              <span className="font-medium">{item.label}</span>
              <span className="text-sm">{item.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
