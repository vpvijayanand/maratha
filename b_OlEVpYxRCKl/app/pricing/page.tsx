import Link from "next/link";
import { Check, Crown } from "lucide-react";

const PLANS = [
  {
    name: "Basic", nameTa: "அடிப்படை", price: "₹0", period: "/month",
    features: ["5 profiles/month", "Blurred photos", "Basic search"],
    notIncluded: ["Chat", "Astrology details", "Priority listing"],
    color: "var(--color-muted)", cta: "தொடங்குங்கள்",
  },
  {
    name: "Silver", nameTa: "வெள்ளி", price: "₹499", period: "/month",
    features: ["10 profiles/month", "Chat (10 msgs/month)", "Full astrology", "Photo access"],
    notIncluded: ["Priority listing"],
    color: "#94A3B8", cta: "மேம்படுத்து", popular: true,
  },
  {
    name: "Gold", nameTa: "தங்கம்", price: "₹999", period: "/month",
    features: ["50 profiles/month", "Unlimited chat", "Priority search", "Gold badge", "All features"],
    notIncluded: [],
    color: "#EAB308", cta: "Gold பெறுக",
  },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-[var(--color-bg)] py-20">
      <div className="max-w-6xl mx-auto px-4">
        <h1 className="text-4xl font-bold text-center mb-4">திட்டங்கள் & விலை</h1>
        <p className="text-center text-[var(--color-muted)] text-lg mb-12">Choose the right plan for your journey</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PLANS.map((plan, i) => (
            <div
              key={i}
              className={`bg-white rounded-2xl p-8 border-2 relative ${
                plan.popular ? "border-[var(--color-primary)] shadow-xl scale-105" : "border-[var(--color-border)]"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[var(--color-primary)] text-white text-xs font-bold px-4 py-1 rounded-full">
                  பிரபலமான
                </div>
              )}
              <div className="text-center mb-6">
                {plan.name === "Gold" && <Crown className="w-8 h-8 mx-auto mb-2 text-yellow-500" />}
                <h3 className="text-2xl font-bold">{plan.nameTa}</h3>
                <p className="text-sm text-[var(--color-muted)]">{plan.name}</p>
                <div className="mt-4">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className="text-[var(--color-muted)]">{plan.period}</span>
                </div>
              </div>
              <ul className="space-y-3 mb-8">
                {plan.features.map((f, j) => (
                  <li key={j} className="flex items-center gap-2 text-sm">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                href="/login"
                className={`block text-center py-3 rounded-xl font-bold text-base min-h-[48px] leading-[48px] ${
                  plan.popular
                    ? "bg-[var(--color-primary)] text-white hover:bg-[var(--color-accent)]"
                    : "border-2 border-[var(--color-primary)] text-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-white"
                } transition`}
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
