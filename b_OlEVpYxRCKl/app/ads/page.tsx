import { MOCK_ADS } from "@/lib/mock-ads";

export default function AdsPage() {
  const activeAds = MOCK_ADS.filter((a) => a.isActive);

  return (
    <div className="min-h-screen bg-[var(--color-bg)] py-8">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-3xl font-bold mb-6">📢 விளம்பரங்கள் & அழைப்பிதழ்கள்</h1>

        {/* Banner Carousel */}
        <div className="bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-accent)] rounded-2xl p-8 text-white mb-8">
          <h2 className="text-2xl font-bold mb-2">{activeAds[0]?.titleTamil || activeAds[0]?.title}</h2>
          <p className="opacity-90">{activeAds[0]?.description}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {activeAds.map((ad) => (
            <div key={ad.id} className="bg-white rounded-xl overflow-hidden border border-[var(--color-border)] hover:shadow-lg transition">
              <div className="h-40 bg-[var(--color-secondary)]/20 flex items-center justify-center text-4xl">
                {ad.type === "wedding_invitation" ? "💒" : ad.type === "festival_greeting" ? "🎉" : ad.type === "business_ad" ? "🏪" : "📅"}
              </div>
              <div className="p-5">
                <span className="text-xs bg-[var(--color-bg)] px-2 py-1 rounded-full">{ad.type.replace("_", " ")}</span>
                <h3 className="font-bold text-lg mt-2">{ad.titleTamil || ad.title}</h3>
                <p className="text-sm text-[var(--color-muted)] mt-1">{ad.description}</p>
                <p className="text-xs text-[var(--color-muted)] mt-3">{ad.startDate} — {ad.endDate}</p>
                {ad.link && (
                  <a href={ad.link} target="_blank" rel="noopener" className="inline-block mt-3 text-sm text-[var(--color-primary)] font-medium hover:underline">
                    மேலும் →
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
