import Link from "next/link";
import { Heart, Star, Users, MessageCircle, Newspaper, BookOpen, Shield, CheckCircle } from "lucide-react";
import { PROFILES } from "@/lib/profiles-data";

const FEATURES = [
  { icon: Heart, title: "திருமணப் பொருத்தம்", titleEn: "Matrimony", desc: "Find your perfect match within the Mathat community" },
  { icon: Star, title: "ஜோதிடம்", titleEn: "Astrology", desc: "Tamil Kodu horoscope with 10 porutham matching" },
  { icon: Users, title: "சமூகம்", titleEn: "Community", desc: "Connect with the Mathat community worldwide" },
  { icon: MessageCircle, title: "அரட்டை", titleEn: "Chat", desc: "Secure messaging with verified profiles" },
  { icon: Newspaper, title: "செய்திகள்", titleEn: "News", desc: "Community events, achievements & updates" },
  { icon: BookOpen, title: "கற்றல்", titleEn: "Learning", desc: "Culture, history & astrology basics" },
];

const STEPS = [
  { num: "01", title: "பதிவு செய்க", titleEn: "Register", desc: "Sign up with Google or Facebook" },
  { num: "02", title: "சுயவிவரம்", titleEn: "Create Profile", desc: "Fill your details & upload photos" },
  { num: "03", title: "பொருத்தம்", titleEn: "Find Matches", desc: "Get AI-powered match suggestions" },
  { num: "04", title: "இணைக", titleEn: "Connect", desc: "Chat and meet your partner" },
];

export default function LandingPage() {
  return (
    <div className="bg-[var(--color-bg)]">
      {/* Hero */}
      <section className="relative overflow-hidden py-20 md:py-32 bg-gradient-to-br from-[var(--color-dark)] via-[var(--color-accent)] to-[var(--color-primary)]">
        <div className="absolute inset-0 opacity-10">
          <div className="w-full h-full" style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, rgba(255,255,255,0.3) 1px, transparent 0)`,
            backgroundSize: '40px 40px',
          }} />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6 text-white">
            உங்கள் வாழ்க்கைத் துணையை<br />
            <span className="text-[var(--color-secondary)]">இங்கே கண்டறியுங்கள்</span>
          </h1>
          <p className="text-lg md:text-xl opacity-90 max-w-2xl mx-auto mb-8">
            Mathat சமூகத்தின் நம்பகமான திருமண & சமூக தளம். Tamil horoscope matching, verified profiles, and secure chat.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/register"
              className="px-8 py-4 bg-white text-[var(--color-primary)] rounded-xl text-lg font-bold hover:bg-[var(--color-secondary)] hover:text-white transition min-h-[44px]"
            >
              இலவசமாக பதிவு செய்க
            </Link>
            <Link
              href="/about"
              className="px-8 py-4 border-2 border-white rounded-xl text-lg font-semibold hover:bg-white/10 transition min-h-[44px]"
            >
              மேலும் அறிக
            </Link>
          </div>
          <div className="flex justify-center gap-8 mt-12 text-sm">
            <div><span className="text-3xl font-bold text-[var(--color-secondary)]">5,000+</span><br />Profiles</div>
            <div><span className="text-3xl font-bold text-[var(--color-secondary)]">1,200+</span><br />Marriages</div>
            <div><span className="text-3xl font-bold text-[var(--color-secondary)]">12</span><br />States</div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">எங்கள் அம்சங்கள்</h2>
        <p className="text-center text-[var(--color-muted)] mb-12 text-lg">Everything you need for a meaningful match</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((f, i) => (
            <div key={i} className="bg-white rounded-2xl p-6 border border-[var(--color-border)] hover:shadow-lg hover:border-[var(--color-primary)] transition group">
              <f.icon className="w-10 h-10 text-[var(--color-primary)] mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-bold mb-1">{f.title}</h3>
              <p className="text-xs text-[var(--color-muted)] mb-2">{f.titleEn}</p>
              <p className="text-sm text-[var(--color-text)]">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">எப்படி செயல்படுகிறது?</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {STEPS.map((s, i) => (
              <div key={i} className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[var(--color-primary)] text-white flex items-center justify-center text-xl font-bold">
                  {s.num}
                </div>
                <h3 className="text-lg font-bold">{s.title}</h3>
                <p className="text-xs text-[var(--color-muted)] mb-1">{s.titleEn}</p>
                <p className="text-sm text-[var(--color-text)]">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sample Profiles */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">சமீபத்திய சுயவிவரங்கள்</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROFILES.slice(0, 4).map((p) => (
            <Link key={p.id} href={`/profile/${p.id}`} className="bg-white rounded-2xl overflow-hidden border border-[var(--color-border)] hover:shadow-xl transition group">
              <div className="h-48 bg-[var(--color-secondary)]/20 flex items-center justify-center">
                <Users className="w-16 h-16 text-[var(--color-muted)]" />
              </div>
              <div className="p-4">
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-lg">{p.nameTamil}</h3>
                  {p.isVerified && <Shield className="w-4 h-4 text-green-600" />}
                  {p.isPremium && <span className="text-xs bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded-full font-medium">👑 Gold</span>}
                </div>
                <p className="text-sm text-[var(--color-muted)]">{p.age} வயது · {p.locationTamil}</p>
                <p className="text-sm text-[var(--color-text)] mt-1">{p.profession}</p>
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-xs bg-[var(--color-bg)] px-2 py-1 rounded">{p.rasiTamil}</span>
                  <span className="text-xs bg-[var(--color-bg)] px-2 py-1 rounded">{p.starTamil}</span>
                </div>
                <div className="mt-3 flex items-center gap-1">
                  <div className="w-full bg-[var(--color-border)] rounded-full h-2">
                    <div className="bg-[var(--color-primary)] h-2 rounded-full" style={{ width: `${p.matchScore}%` }} />
                  </div>
                  <span className="text-xs font-bold text-[var(--color-primary)]">{p.matchScore}%</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Trust */}
      <section className="py-16 bg-[var(--color-dark)] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-8 text-white">நம்பகமான தளம்</h2>
          <div className="flex flex-wrap justify-center gap-8">
            {["Admin Verified Profiles", "Privacy-First Platform", "Secure Encrypted Chat", "100% Tamil Support"].map((t, i) => (
              <div key={i} className="flex items-center gap-2 text-sm">
                <CheckCircle className="w-5 h-5 text-[var(--color-secondary)]" />
                {t}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
