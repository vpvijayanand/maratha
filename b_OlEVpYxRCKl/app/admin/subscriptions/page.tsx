"use client";

const PLANS = [
  { id: "basic", name: "Basic", nameTamil: "அடிப்படை", price: 0, features: ["View 5 profiles/day", "Basic search"] },
  { id: "silver", name: "Silver", nameTamil: "வெள்ளி", price: 499, features: ["View 20 profiles/day", "Advanced search", "Chat"] },
  { id: "gold", name: "Gold", nameTamil: "தங்கம்", price: 999, features: ["Unlimited profiles", "Priority listing", "Chat", "Horoscope matching"] },
  { id: "platinum", name: "Platinum", nameTamil: "பிளாட்டினம்", price: 1999, features: ["All Gold features", "Dedicated support", "Profile boost", "Photo unlock"] },
];

export default function AdminSubscriptionsPage() {
  return (
    <div className="min-h-screen bg-[var(--color-bg)] py-8">
      <div className="max-w-6xl mx-auto px-4">
        <h1 className="text-3xl font-bold mb-6">💳 சந்தா நிர்வாகம்</h1>
        <div className="grid md:grid-cols-2 gap-6">
          {PLANS.map((plan) => (
            <div key={plan.id} className="bg-white rounded-xl border border-[var(--color-border)] p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold">{plan.nameTamil}</h3>
                  <p className="text-sm text-[var(--color-muted)]">{plan.name}</p>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-[var(--color-primary)]">₹{plan.price}</div>
                  <div className="text-xs text-[var(--color-muted)]">/month</div>
                </div>
              </div>
              <ul className="space-y-2 mb-4">
                {plan.features.map((f) => (
                  <li key={f} className="text-sm flex items-center gap-2"><span className="text-green-500">✓</span>{f}</li>
                ))}
              </ul>
              <button className="w-full py-2 border border-[var(--color-border)] rounded-lg text-sm hover:bg-[var(--color-bg)]">Edit Plan</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
