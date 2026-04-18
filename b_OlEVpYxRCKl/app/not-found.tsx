import Link from "next/link";

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-[var(--color-bg)] flex items-center justify-center">
      <div className="text-center px-4">
        <div className="text-8xl mb-4">🙏</div>
        <h1 className="text-4xl font-bold text-[var(--color-primary)] mb-2">404</h1>
        <p className="text-xl font-medium mb-2">பக்கம் கிடைக்கவில்லை</p>
        <p className="text-[var(--color-muted)] mb-6">The page you are looking for does not exist.</p>
        <Link href="/" className="inline-block px-6 py-3 bg-[var(--color-primary)] text-white rounded-xl hover:opacity-90 font-medium">
          🏠 முகப்புக்குச் செல்க
        </Link>
      </div>
    </div>
  );
}
