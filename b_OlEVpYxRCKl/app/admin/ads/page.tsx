"use client";

import { useState } from "react";
import { MOCK_ADS } from "@/lib/mock-ads";

export default function AdminAdsPage() {
  const [ads] = useState(MOCK_ADS);
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="min-h-screen bg-[var(--color-bg)] py-8">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">📢 விளம்பர நிர்வாகம்</h1>
          <button onClick={() => setShowForm(!showForm)} className="px-4 py-2 bg-[var(--color-primary)] text-white rounded-lg hover:opacity-90 text-sm font-medium">+ புதிய விளம்பரம்</button>
        </div>
        {showForm && (
          <div className="bg-white rounded-xl border border-[var(--color-border)] p-6 mb-6 space-y-4">
            <input placeholder="Ad Title" className="w-full border border-[var(--color-border)] rounded-lg px-3 py-2 text-sm" />
            <input placeholder="Business Name" className="w-full border border-[var(--color-border)] rounded-lg px-3 py-2 text-sm" />
            <div className="grid grid-cols-2 gap-4">
              <input type="date" placeholder="Start Date" className="border border-[var(--color-border)] rounded-lg px-3 py-2 text-sm" />
              <input type="date" placeholder="End Date" className="border border-[var(--color-border)] rounded-lg px-3 py-2 text-sm" />
            </div>
            <div className="flex gap-2">
              <button className="px-4 py-2 bg-[var(--color-primary)] text-white rounded-lg text-sm">Save</button>
              <button onClick={() => setShowForm(false)} className="px-4 py-2 border border-[var(--color-border)] rounded-lg text-sm">Cancel</button>
            </div>
          </div>
        )}
        <div className="grid gap-4">
          {ads.map((ad) => (
            <div key={ad.id} className="bg-white rounded-xl border border-[var(--color-border)] p-4 flex justify-between items-center">
              <div>
                <div className="font-medium">{ad.titleTamil}</div>
                <div className="text-xs text-[var(--color-muted)]">{ad.type} · {ad.isActive ? "Active" : "Inactive"}</div>
              </div>
              <div className="flex gap-2">
                <button className="text-xs px-3 py-1.5 bg-blue-600 text-white rounded-lg">Edit</button>
                <button className="text-xs px-3 py-1.5 bg-red-600 text-white rounded-lg">Delete</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
