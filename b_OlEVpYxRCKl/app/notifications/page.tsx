"use client";

import Link from "next/link";
import { MOCK_NOTIFICATIONS } from "@/lib/mock-notifications";
import { Bell, Heart, MessageCircle, Shield, Info } from "lucide-react";

const ICON_MAP: Record<string, typeof Bell> = {
  interest_received: Heart,
  match_found: Heart,
  message: MessageCircle,
  profile_approved: Shield,
  subscription: Info,
  system: Bell,
};

export default function NotificationsPage() {
  return (
    <div className="min-h-screen bg-[var(--color-bg)] py-8">
      <div className="max-w-2xl mx-auto px-4">
        <h1 className="text-3xl font-bold mb-6">🔔 அறிவிப்புகள்</h1>

        <div className="space-y-3">
          {MOCK_NOTIFICATIONS.map((n) => {
            const Icon = ICON_MAP[n.type] || Bell;
            return (
              <Link key={n.id} href={n.link || "#"}
                className={`flex items-start gap-4 p-4 rounded-xl border transition ${n.read ? "bg-white border-[var(--color-border)]" : "bg-red-50 border-[var(--color-primary)]/30"}`}>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${n.read ? "bg-[var(--color-bg)]" : "bg-[var(--color-primary)]/10"}`}>
                  <Icon className={`w-5 h-5 ${n.read ? "text-[var(--color-muted)]" : "text-[var(--color-primary)]"}`} />
                </div>
                <div className="flex-1">
                  <h3 className={`font-medium text-sm ${!n.read ? "font-bold" : ""}`}>{n.title}</h3>
                  <p className="text-sm text-[var(--color-muted)]">{n.message}</p>
                  <p className="text-xs text-[var(--color-muted)] mt-1">{new Date(n.createdAt).toLocaleDateString("ta-IN")}</p>
                </div>
                {!n.read && <div className="w-2 h-2 rounded-full bg-[var(--color-primary)] mt-2 flex-shrink-0" />}
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
