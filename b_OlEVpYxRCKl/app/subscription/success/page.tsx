import Link from "next/link";
import { CheckCircle } from "lucide-react";

export default function SubscriptionSuccessPage() {
  return (
    <div className="min-h-screen bg-[var(--color-bg)] flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <CheckCircle className="w-20 h-20 mx-auto text-green-500 mb-6" />
        <h1 className="text-3xl font-bold mb-3">🎉 வாழ்த்துக்கள்!</h1>
        <p className="text-lg text-[var(--color-muted)] mb-6">உங்கள் சந்தா வெற்றிகரமாக மேம்படுத்தப்பட்டது.</p>
        <p className="text-sm text-[var(--color-muted)] mb-8">Your subscription has been upgraded successfully.</p>
        <div className="flex gap-4 justify-center">
          <Link href="/dashboard" className="px-6 py-3 bg-[var(--color-primary)] text-white rounded-xl font-bold hover:bg-[var(--color-accent)] transition min-h-[48px]">டாஷ்போர்டு</Link>
          <Link href="/matches" className="px-6 py-3 border-2 border-[var(--color-primary)] text-[var(--color-primary)] rounded-xl font-bold hover:bg-[var(--color-primary)] hover:text-white transition min-h-[48px]">பொருத்தம் காண்க</Link>
        </div>
      </div>
    </div>
  );
}
