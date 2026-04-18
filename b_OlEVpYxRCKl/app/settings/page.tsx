"use client";

import { useState } from "react";
import { User, Lock, Bell } from "lucide-react";

export default function SettingsPage() {
  const [tab, setTab] = useState<"account" | "privacy" | "notifications">("account");

  return (
    <div className="min-h-screen bg-[var(--color-bg)] py-8">
      <div className="max-w-3xl mx-auto px-4">
        <h1 className="text-3xl font-bold mb-6">⚙️ அமைப்புகள்</h1>

        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          {[
            { key: "account" as const, icon: User, label: "கணக்கு" },
            { key: "privacy" as const, icon: Lock, label: "தனியுரிமை" },
            { key: "notifications" as const, icon: Bell, label: "அறிவிப்புகள்" },
          ].map((t) => (
            <button key={t.key} onClick={() => setTab(t.key)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium min-h-[44px] transition ${tab === t.key ? "bg-[var(--color-primary)] text-white" : "bg-white border border-[var(--color-border)]"}`}>
              <t.icon className="w-4 h-4" /> {t.label}
            </button>
          ))}
        </div>

        <div className="bg-white rounded-2xl p-6 border border-[var(--color-border)]">
          {tab === "account" && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold mb-4">கணக்கு அமைப்புகள்</h2>
              <div>
                <label className="block text-sm font-medium mb-1">பெயர் (Name)</label>
                <input type="text" defaultValue="Arun Velan" className="w-full px-4 py-3 rounded-xl border border-[var(--color-border)] focus:border-[var(--color-primary)] focus:outline-none min-h-[48px]" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">மின்னஞ்சல் (Email)</label>
                <input type="email" defaultValue="arun@example.com" className="w-full px-4 py-3 rounded-xl border border-[var(--color-border)] focus:border-[var(--color-primary)] focus:outline-none min-h-[48px]" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">மொழி (Language)</label>
                <select className="w-full px-4 py-3 rounded-xl border border-[var(--color-border)] min-h-[48px]">
                  <option value="ta">தமிழ்</option>
                  <option value="en">English</option>
                </select>
              </div>
              <button className="px-6 py-3 bg-[var(--color-primary)] text-white rounded-xl font-bold hover:bg-[var(--color-accent)] transition min-h-[48px]">
                சேமி
              </button>
            </div>
          )}
          {tab === "privacy" && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold mb-4">தனியுரிமை அமைப்புகள்</h2>
              {[
                { label: "புகைப்படங்களை மங்கலாக்கு (Blur photos for non-Gold)", id: "blurPhotos", defaultChecked: true },
                { label: "சம்பளத்தை மறை (Hide salary)", id: "hideSalary", defaultChecked: false },
                { label: "தொடர்பு எண்ணை மறை (Hide contact)", id: "hideContact", defaultChecked: true },
                { label: "சுயவிவரத்தை பொதுவாக காட்டு (Public profile)", id: "publicProfile", defaultChecked: true },
              ].map((item) => (
                <label key={item.id} className="flex items-center justify-between p-4 bg-[var(--color-bg)] rounded-xl cursor-pointer min-h-[48px]">
                  <span className="text-sm font-medium">{item.label}</span>
                  <input type="checkbox" defaultChecked={item.defaultChecked} className="w-5 h-5 accent-[var(--color-primary)]" />
                </label>
              ))}
            </div>
          )}
          {tab === "notifications" && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold mb-4">அறிவிப்பு அமைப்புகள்</h2>
              {[
                { label: "புதிய பொருத்தங்கள் (New matches)", id: "newMatches", defaultChecked: true },
                { label: "ஆர்வ அறிவிப்புகள் (Interest alerts)", id: "interests", defaultChecked: true },
                { label: "செய்தி அறிவிப்புகள் (Message alerts)", id: "messages", defaultChecked: true },
                { label: "செய்தி & புதுப்பிப்புகள் (News & updates)", id: "news", defaultChecked: false },
              ].map((item) => (
                <label key={item.id} className="flex items-center justify-between p-4 bg-[var(--color-bg)] rounded-xl cursor-pointer min-h-[48px]">
                  <span className="text-sm font-medium">{item.label}</span>
                  <input type="checkbox" defaultChecked={item.defaultChecked} className="w-5 h-5 accent-[var(--color-primary)]" />
                </label>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
