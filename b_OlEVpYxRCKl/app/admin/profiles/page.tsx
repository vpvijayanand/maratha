"use client";

import { useState } from "react";
import { PROFILES } from "@/lib/profiles-data";

export default function AdminProfilesPage() {
  const [profiles] = useState(PROFILES.map((p, i) => ({ ...p, approvalStatus: i < 3 ? "approved" : i < 5 ? "pending" : "approved" })));

  return (
    <div className="min-h-screen bg-[var(--color-bg)] py-8">
      <div className="max-w-6xl mx-auto px-4">
        <h1 className="text-3xl font-bold mb-6">📋 சுயவிவர ஒப்புதல் வரிசை</h1>
        <div className="bg-white rounded-xl border border-[var(--color-border)] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-[var(--color-bg)]">
                <tr>
                  <th className="text-left py-3 px-4">Name</th>
                  <th className="text-left py-3 px-4">Age / Location</th>
                  <th className="text-center py-3 px-4">Status</th>
                  <th className="text-center py-3 px-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {profiles.map((p) => (
                  <tr key={p.id} className="border-t border-[var(--color-border)]">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-[var(--color-secondary)]/20 flex items-center justify-center text-sm font-bold text-[var(--color-primary)]">{p.nameTamil[0]}</div>
                        <div><div className="font-medium">{p.nameTamil}</div><div className="text-xs text-[var(--color-muted)]">{p.name}</div></div>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-[var(--color-muted)]">{p.age} · {p.locationTamil}</td>
                    <td className="py-3 px-4 text-center">
                      <span className={`text-xs px-2 py-1 rounded-full font-medium ${p.approvalStatus === "approved" ? "bg-green-100 text-green-700" : p.approvalStatus === "pending" ? "bg-amber-100 text-amber-700" : "bg-red-100 text-red-700"}`}>
                        {p.approvalStatus}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-center space-x-2">
                      {p.approvalStatus === "pending" && (
                        <>
                          <button className="text-xs px-3 py-1.5 bg-green-600 text-white rounded-lg hover:bg-green-700">Approve</button>
                          <button className="text-xs px-3 py-1.5 bg-red-600 text-white rounded-lg hover:bg-red-700">Reject</button>
                        </>
                      )}
                      {p.approvalStatus !== "pending" && <span className="text-xs text-[var(--color-muted)]">—</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
