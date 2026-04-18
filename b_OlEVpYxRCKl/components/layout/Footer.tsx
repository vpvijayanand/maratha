import Link from "next/link";
import { Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[var(--color-dark)] text-white/80 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 text-xl font-bold text-white mb-3">
              <Heart className="w-6 h-6 text-[var(--color-secondary)]" fill="var(--color-secondary)" />
              Mathat
            </div>
            <p className="text-sm leading-relaxed">
              மதத் சமூகத்தின் நம்பகமான திருமண & சமூக தளம்.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-3">விரைவு இணைப்புகள்</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="hover:text-[var(--color-secondary)]">எங்களைப் பற்றி</Link></li>
              <li><Link href="/pricing" className="hover:text-[var(--color-secondary)]">திட்டங்கள்</Link></li>
              <li><Link href="/matches" className="hover:text-[var(--color-secondary)]">பொருத்தங்கள்</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-white font-semibold mb-3">Support</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/login" className="hover:text-[var(--color-secondary)]">Login</Link></li>
              <li><Link href="/register" className="hover:text-[var(--color-secondary)]">Register</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-3">தொடர்பு</h4>
            <p className="text-sm">support@mathat.in</p>
            <p className="text-sm mt-1">+91 44 1234 5678</p>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 text-center text-xs text-white/50">
          © 2026 Mathat Community. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
