"use client";

import { useState } from "react";

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState({
    maintenanceMode: false,
    maxProfilePhotos: 6,
    maxDailyViewsBasic: 5,
    maxDailyViewsSilver: 20,
    autoApproveProfiles: false,
    minAge: 18,
    chatCooldownMinutes: 1,
  });

  return (
    <div className="min-h-screen bg-[var(--color-bg)] py-8">
      <div className="max-w-3xl mx-auto px-4">
        <h1 className="text-3xl font-bold mb-6">⚙️ தளம் அமைப்புகள்</h1>
        <div className="bg-white rounded-xl border border-[var(--color-border)] divide-y divide-[var(--color-border)]">
          {/* Toggle settings */}
          {[
            { key: "maintenanceMode" as const, label: "Maintenance Mode", labelTamil: "பராமரிப்பு நிலை" },
            { key: "autoApproveProfiles" as const, label: "Auto-approve Profiles", labelTamil: "சுயவிவரங்களை தானாக ஒப்புக்கொள்" },
          ].map((item) => (
            <div key={item.key} className="flex justify-between items-center p-4">
              <div><div className="font-medium">{item.labelTamil}</div><div className="text-xs text-[var(--color-muted)]">{item.label}</div></div>
              <button
                onClick={() => setSettings((s) => ({ ...s, [item.key]: !s[item.key] }))}
                className={`w-12 h-6 rounded-full transition-colors relative ${settings[item.key] ? "bg-green-500" : "bg-gray-300"}`}
              >
                <span className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${settings[item.key] ? "left-6" : "left-0.5"}`} />
              </button>
            </div>
          ))}
          {/* Number settings */}
          {[
            { key: "maxProfilePhotos" as const, label: "Max Profile Photos", labelTamil: "அதிகபட்ச புகைப்படங்கள்" },
            { key: "maxDailyViewsBasic" as const, label: "Daily Views (Basic)", labelTamil: "தினசரி பார்வைகள் (அடிப்படை)" },
            { key: "maxDailyViewsSilver" as const, label: "Daily Views (Silver)", labelTamil: "தினசரி பார்வைகள் (வெள்ளி)" },
            { key: "minAge" as const, label: "Minimum Age", labelTamil: "குறைந்தபட்ச வயது" },
            { key: "chatCooldownMinutes" as const, label: "Chat Cooldown (min)", labelTamil: "அரட்டை இடைவெளி (நிமிடங்கள்)" },
          ].map((item) => (
            <div key={item.key} className="flex justify-between items-center p-4">
              <div><div className="font-medium">{item.labelTamil}</div><div className="text-xs text-[var(--color-muted)]">{item.label}</div></div>
              <input
                type="number"
                value={settings[item.key]}
                onChange={(e) => setSettings((s) => ({ ...s, [item.key]: Number(e.target.value) }))}
                className="w-20 border border-[var(--color-border)] rounded-lg px-2 py-1 text-sm text-center"
              />
            </div>
          ))}
        </div>
        <div className="mt-6 flex justify-end">
          <button className="px-6 py-2 bg-[var(--color-primary)] text-white rounded-lg hover:opacity-90 font-medium">Save Settings</button>
        </div>
      </div>
    </div>
  );
}
