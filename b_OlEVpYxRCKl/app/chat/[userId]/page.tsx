"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, Send } from "lucide-react";
import { MOCK_MESSAGES } from "@/lib/mock-chat";
import { PROFILES } from "@/lib/profiles-data";
import { use } from "react";

export default function ChatWindowPage({ params }: { params: Promise<{ userId: string }> }) {
  const { userId } = use(params);
  const messages = MOCK_MESSAGES[userId] || [];
  const profile = PROFILES.find((p) => p.id === userId);
  const [text, setText] = useState("");
  const [msgs, setMsgs] = useState(messages);

  const send = () => {
    if (!text.trim()) return;
    setMsgs([...msgs, { id: `m-${Date.now()}`, senderId: "me", receiverId: userId, text, createdAt: new Date().toISOString(), read: false }]);
    setText("");
  };

  return (
    <div className="min-h-screen bg-[var(--color-bg)] flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-[var(--color-border)] px-4 py-3 flex items-center gap-3 sticky top-0 z-10">
        <Link href="/chat" className="p-2 hover:bg-[var(--color-bg)] rounded-lg"><ArrowLeft className="w-5 h-5" /></Link>
        <div className="w-10 h-10 rounded-full bg-[var(--color-secondary)]/20 flex items-center justify-center font-bold text-[var(--color-primary)]">
          {profile?.nameTamil?.[0] || "?"}
        </div>
        <div>
          <h2 className="font-bold">{profile?.nameTamil || userId}</h2>
          <p className="text-xs text-[var(--color-muted)]">Online</p>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
        {msgs.map((m) => (
          <div key={m.id} className={`flex ${m.senderId === "me" ? "justify-end" : "justify-start"}`}>
            <div className={`max-w-[75%] px-4 py-2.5 rounded-2xl text-sm ${
              m.senderId === "me"
                ? "bg-[var(--color-primary)] text-white rounded-br-md"
                : "bg-white border border-[var(--color-border)] rounded-bl-md"
            }`}>
              <p>{m.text}</p>
              <div className={`text-[10px] mt-1 ${m.senderId === "me" ? "text-white/70" : "text-[var(--color-muted)]"}`}>
                {new Date(m.createdAt).toLocaleTimeString("ta-IN", { hour: "2-digit", minute: "2-digit" })}
                {m.senderId === "me" && (m.read ? " ✓✓" : " ✓")}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Input */}
      <div className="bg-white border-t border-[var(--color-border)] p-3 flex gap-2">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send()}
          placeholder="செய்தி எழுதுங்கள்..."
          className="flex-1 px-4 py-3 border border-[var(--color-border)] rounded-xl focus:outline-none focus:border-[var(--color-primary)] text-base min-h-[48px]"
        />
        <button onClick={send} className="px-4 py-3 bg-[var(--color-primary)] text-white rounded-xl hover:bg-[var(--color-accent)] transition min-h-[48px]">
          <Send className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
