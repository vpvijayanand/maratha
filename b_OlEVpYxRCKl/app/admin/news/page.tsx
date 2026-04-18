"use client";

import { useState } from "react";
import { MOCK_NEWS } from "@/lib/mock-news";

export default function AdminNewsPage() {
  const [posts] = useState(MOCK_NEWS);
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="min-h-screen bg-[var(--color-bg)] py-8">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">📰 செய்தி நிர்வாகம்</h1>
          <button onClick={() => setShowForm(!showForm)} className="px-4 py-2 bg-[var(--color-primary)] text-white rounded-lg hover:opacity-90 text-sm font-medium">+ புதிய செய்தி</button>
        </div>
        {showForm && (
          <div className="bg-white rounded-xl border border-[var(--color-border)] p-6 mb-6 space-y-4">
            <input placeholder="Title (Tamil)" className="w-full border border-[var(--color-border)] rounded-lg px-3 py-2 text-sm" />
            <input placeholder="Title (English)" className="w-full border border-[var(--color-border)] rounded-lg px-3 py-2 text-sm" />
            <textarea placeholder="Content (Tamil)" rows={4} className="w-full border border-[var(--color-border)] rounded-lg px-3 py-2 text-sm" />
            <textarea placeholder="Content (English)" rows={4} className="w-full border border-[var(--color-border)] rounded-lg px-3 py-2 text-sm" />
            <div className="flex gap-2">
              <button className="px-4 py-2 bg-[var(--color-primary)] text-white rounded-lg text-sm">Save</button>
              <button onClick={() => setShowForm(false)} className="px-4 py-2 border border-[var(--color-border)] rounded-lg text-sm">Cancel</button>
            </div>
          </div>
        )}
        <div className="bg-white rounded-xl border border-[var(--color-border)] overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-[var(--color-bg)]"><tr><th className="text-left py-3 px-4">Title</th><th className="text-left py-3 px-4">Category</th><th className="text-left py-3 px-4">Date</th><th className="text-center py-3 px-4">Actions</th></tr></thead>
            <tbody>
              {posts.map((p) => (
                <tr key={p.id} className="border-t border-[var(--color-border)]">
                  <td className="py-3 px-4"><div className="font-medium">{p.titleTamil}</div><div className="text-xs text-[var(--color-muted)]">{p.title}</div></td>
                  <td className="py-3 px-4"><span className="text-xs px-2 py-1 bg-[var(--color-secondary)]/20 rounded-full">{p.category}</span></td>
                  <td className="py-3 px-4 text-[var(--color-muted)]">{p.createdAt}</td>
                  <td className="py-3 px-4 text-center space-x-2">
                    <button className="text-xs px-3 py-1.5 bg-blue-600 text-white rounded-lg">Edit</button>
                    <button className="text-xs px-3 py-1.5 bg-red-600 text-white rounded-lg">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
