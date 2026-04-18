import Link from "next/link";
import { Check, Crown, Zap } from "lucide-react";

export default function SubscriptionPage() {
  const currentPlan = "basic";

  return (
    <div className="min-h-screen bg-[var(--color-bg)] py-8">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-3xl font-bold mb-2">💳 சந்தா திட்டங்கள்</h1>
        <p className="text-[var(--color-muted)] mb-8">Your current plan: <span className="font-bold capitalize">{currentPlan}</span></p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { tier: "basic", name: "அடிப்படை", price: "₹0", features: ["5 profiles/month", "Blurred photos", "Basic search"], limit: "5 profiles" },
            { tier: "silver", name: "வெள்ளி", price: "₹499", features: ["10 profiles/month", "Chat (10/month)", "Full astrology", "Photo access"], limit: "10 profiles", popular: true },
            { tier: "gold", name: "தங்கம்", price: "₹999", features: ["50 profiles/month", "Unlimited chat", "Priority search", "Gold badge", "All features"], limit: "50 profiles" },
          ].map((plan) => (
            <div key={plan.tier} className={`bg-white rounded-2xl p-6 border-2 relative ${plan.popular ? "border-[var(--color-primary)] shadow-xl" : "border-[var(--color-border)]"} ${currentPlan === plan.tier ? "ring-2 ring-green-500" : ""}`}>
              {currentPlan === plan.tier && <div className="absolute -top-3 left-4 bg-green-500 text-white text-xs px-3 py-0.5 rounded-full font-bold">Current</div>}
              {plan.popular && <div className="absolute -top-3 right-4 bg-[var(--color-primary)] text-white text-xs px-3 py-0.5 rounded-full font-bold">Popular</div>}
              <div className="text-center mb-4">
                {plan.tier === "gold" && <Crown className="w-8 h-8 mx-auto mb-2 text-yellow-500" />}
                <h3 className="text-xl font-bold">{plan.name}</h3>
                <div className="text-3xl font-bold mt-2">{plan.price}<span className="text-sm text-[var(--color-muted)]">/month</span></div>
              </div>
              <ul className="space-y-2 mb-6">
                {plan.features.map((f, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm"><Check className="w-4 h-4 text-green-600" />{f}</li>
                ))}
              </ul>
              {currentPlan !== plan.tier && (
                <Link href="/subscription/success" className="block text-center py-3 rounded-xl font-bold bg-[var(--color-primary)] text-white hover:bg-[var(--color-accent)] transition min-h-[48px] leading-[48px]">
                  மேம்படுத்து
                </Link>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
