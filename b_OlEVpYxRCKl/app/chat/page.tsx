"use client";

import Link from "next/link";
import { MOCK_CONVERSATIONS } from "@/lib/mock-chat";
import { MessageCircle, Lock } from "lucide-react";

export default function ChatListPage() {
  const userTier = "silver"; // mock
  const isLocked = userTier === "basic";

  if (isLocked) {
    return (
      <div className="min-h-screen bg-[var(--color-bg)] flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <Lock className="w-16 h-16 mx-auto text-[var(--color-muted)] mb-4" />
          <h1 className="text-2xl font-bold mb-2">அரட்டை பூட்டப்பட்டுள்ளது</h1>
          <p className="text-[var(--color-muted)] mb-6">Chat is available for Silver and Gold members only.</p>
          <Link href="/pricing" className="px-6 py-3 bg-[var(--color-primary)] text-white rounded-xl font-bold hover:bg-[var(--color-accent)] transition min-h-[48px] inline-block">
            மேம்படுத்து
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--color-bg)] py-8">
      <div className="max-w-2xl mx-auto px-4">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold">💬 அரட்டை</h1>
          <span className="text-sm bg-amber-100 text-amber-700 px-3 py-1 rounded-full">3/10 used this month</span>
        </div>

        <div className="space-y-3">
          {MOCK_CONVERSATIONS.map((conv) => (
            <Link key={conv.id} href={`/chat/${conv.participantId}`}
              className="flex items-center gap-4 bg-white rounded-xl p-4 border border-[var(--color-border)] hover:shadow-md hover:border-[var(--color-primary)] transition">
              <div className="w-12 h-12 rounded-full bg-[var(--color-secondary)]/20 flex items-center justify-center text-lg font-bold text-[var(--color-primary)] flex-shrink-0">
                {conv.participantName[0]}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-bold">{conv.participantName}</h3>
                <p className="text-sm text-[var(--color-muted)] truncate">{conv.lastMessage}</p>
              </div>
              <div className="text-right flex-shrink-0">
                <p className="text-xs text-[var(--color-muted)]">{new Date(conv.lastMessageAt).toLocaleDateString("ta-IN")}</p>
                {conv.unreadCount > 0 && (
                  <span className="inline-block mt-1 w-5 h-5 bg-[var(--color-primary)] text-white text-xs rounded-full leading-5 text-center">{conv.unreadCount}</span>
                )}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
