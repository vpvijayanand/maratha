import Link from "next/link";

export default function UpgradePage() {
  return (
    <div className="min-h-screen bg-[var(--color-bg)] flex items-center justify-center">
      <div className="text-center px-4 max-w-md">
        <div className="text-8xl mb-4">💎</div>
        <h1 className="text-3xl font-bold mb-2">மேம்படுத்தவும்</h1>
        <p className="text-[var(--color-muted)] mb-6">
          This feature requires a premium subscription. Upgrade your plan to unlock unlimited profiles, chat, horoscope matching, and more.
        </p>
        <div className="space-y-3">
          <Link href="/subscription" className="block w-full py-3 bg-[var(--color-primary)] text-white rounded-xl hover:opacity-90 font-medium">
            💳 View Plans
          </Link>
          <Link href="/dashboard" className="block w-full py-3 border border-[var(--color-border)] rounded-xl hover:bg-white font-medium">
            ← Back to Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}
