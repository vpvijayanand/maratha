"use client";

import Link from "next/link";
import { useState } from "react";
import { MOCK_LEARNING, LEARNING_CATEGORIES } from "@/lib/mock-learning";

export default function LearnPage() {
  const [category, setCategory] = useState("all");
  const filtered = category === "all" ? MOCK_LEARNING : MOCK_LEARNING.filter((a) => a.category === category);

  return (
    <div className="min-h-screen bg-[var(--color-bg)] py-8">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-3xl font-bold mb-6">📚 கற்றல்</h1>
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {LEARNING_CATEGORIES.map((c) => (
            <button key={c.key} onClick={() => setCategory(c.key)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap min-h-[44px] transition ${category === c.key ? "bg-[var(--color-primary)] text-white" : "bg-white border border-[var(--color-border)] hover:border-[var(--color-primary)]"}`}>
              {c.label}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((article) => (
            <Link key={article.id} href={`/learn/${article.id}`} className="bg-white rounded-xl overflow-hidden border border-[var(--color-border)] hover:shadow-lg transition group">
              <div className="h-40 bg-[var(--color-secondary)]/20 flex items-center justify-center text-4xl">📖</div>
              <div className="p-5">
                <span className="text-xs bg-[var(--color-bg)] px-2 py-1 rounded-full">{article.category}</span>
                <h3 className="font-bold text-lg mt-2 group-hover:text-[var(--color-primary)] transition">{article.titleTamil}</h3>
                <p className="text-sm text-[var(--color-muted)] mt-1 line-clamp-2">{article.contentTamil}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
