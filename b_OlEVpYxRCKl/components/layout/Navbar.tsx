"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Heart, Globe } from "lucide-react";

const NAV_LINKS = [
  { href: "/", label: "முகப்பு", labelEn: "Home" },
  { href: "/matches", label: "பொருத்தங்கள்", labelEn: "Matches" },
  { href: "/search", label: "தேடல்", labelEn: "Search" },
  { href: "/news", label: "செய்திகள்", labelEn: "News" },
  { href: "/learn", label: "கற்றல்", labelEn: "Learn" },
  { href: "/chat", label: "அரட்டை", labelEn: "Chat" },
  { href: "/dashboard", label: "டாஷ்போர்டு", labelEn: "Dashboard" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [lang, setLang] = useState<"ta" | "en">("ta");

  return (
    <nav className="sticky top-0 z-50 bg-[var(--color-dark)] text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 text-xl font-bold">
            <Heart className="w-7 h-7 text-[var(--color-secondary)]" fill="var(--color-secondary)" />
            <span>Mathat</span>
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-6">
            {NAV_LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-sm font-medium hover:text-[var(--color-secondary)] transition-colors"
              >
                {lang === "ta" ? l.label : l.labelEn}
              </Link>
            ))}
            <button
              onClick={() => setLang(lang === "ta" ? "en" : "ta")}
              className="flex items-center gap-1 px-3 py-1.5 rounded-full border border-white/30 text-xs hover:bg-white/10 transition"
            >
              <Globe className="w-4 h-4" />
              {lang === "ta" ? "EN" : "தமிழ்"}
            </button>
            <Link
              href="/login"
              className="px-4 py-2 bg-[var(--color-primary)] rounded-lg text-sm font-semibold hover:bg-[var(--color-accent)] transition"
            >
              {lang === "ta" ? "உள்நுழைக" : "Login"}
            </Link>
          </div>

          {/* Mobile toggle */}
          <button className="md:hidden" onClick={() => setOpen(!open)}>
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-[var(--color-dark)] border-t border-white/10 pb-4">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block px-6 py-3 text-sm hover:bg-white/10"
            >
              {lang === "ta" ? l.label : l.labelEn}
            </Link>
          ))}
          <div className="px-6 pt-2 flex gap-3">
            <button
              onClick={() => setLang(lang === "ta" ? "en" : "ta")}
              className="px-3 py-2 rounded border border-white/30 text-xs"
            >
              <Globe className="w-4 h-4 inline mr-1" />
              {lang === "ta" ? "EN" : "தமிழ்"}
            </button>
            <Link
              href="/login"
              className="px-4 py-2 bg-[var(--color-primary)] rounded-lg text-sm font-semibold"
            >
              {lang === "ta" ? "உள்நுழைக" : "Login"}
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
