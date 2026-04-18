import { Heart, Users, Shield, Star } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="bg-[var(--color-bg)] min-h-screen">
      <section className="py-20 max-w-4xl mx-auto px-4">
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-6">
          எங்களைப் பற்றி
        </h1>
        <p className="text-center text-[var(--color-muted)] text-lg mb-12">About Mathat Community Platform</p>

        <div className="bg-white rounded-2xl p-8 border border-[var(--color-border)] mb-8">
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
            <Heart className="w-6 h-6 text-[var(--color-primary)]" /> எங்கள் நோக்கம்
          </h2>
          <p className="text-[var(--color-text)] leading-relaxed mb-4">
            Mathat is a trusted community and matrimony platform built exclusively for the Mathat community.
            Our mission is to help families find compatible life partners through traditional Tamil astrology
            matching combined with modern technology.
          </p>
          <p className="text-[var(--color-text)] leading-relaxed">
            மதத் சமூகத்தின் குடும்பங்களுக்கு நம்பகமான திருமணத் துணையை கண்டறிய
            இந்த தளம் உருவாக்கப்பட்டுள்ளது. பாரம்பரிய தமிழ் ஜோதிடப் பொருத்தம் மற்றும் நவீன தொழில்நுட்பத்தை
            ஒருங்கிணைத்து சிறந்த சேவையை வழங்குகிறோம்.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: Users, title: "5,000+", desc: "Registered Profiles" },
            { icon: Star, title: "1,200+", desc: "Successful Marriages" },
            { icon: Shield, title: "100%", desc: "Verified Profiles" },
          ].map((s, i) => (
            <div key={i} className="bg-white rounded-xl p-6 text-center border border-[var(--color-border)]">
              <s.icon className="w-10 h-10 mx-auto mb-3 text-[var(--color-primary)]" />
              <div className="text-3xl font-bold text-[var(--color-dark)]">{s.title}</div>
              <div className="text-sm text-[var(--color-muted)]">{s.desc}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
