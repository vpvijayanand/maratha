import Link from "next/link";
import { notFound } from "next/navigation";
import { MOCK_LEARNING } from "@/lib/mock-learning";
import { ArrowLeft } from "lucide-react";

export default async function LearnDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const article = MOCK_LEARNING.find((a) => a.id === id);
  if (!article) return notFound();

  return (
    <div className="min-h-screen bg-[var(--color-bg)] py-8">
      <div className="max-w-3xl mx-auto px-4">
        <Link href="/learn" className="inline-flex items-center gap-2 text-[var(--color-primary)] font-medium mb-6 hover:underline">
          <ArrowLeft className="w-4 h-4" /> கற்றல் பக்கம்
        </Link>
        <div className="bg-white rounded-2xl p-8 border border-[var(--color-border)]">
          <span className="text-xs bg-[var(--color-bg)] px-3 py-1 rounded-full">{article.category}</span>
          <h1 className="text-3xl font-bold mt-4 mb-2">{article.titleTamil}</h1>
          <p className="text-sm text-[var(--color-muted)] mb-6">{article.title}</p>
          <div className="prose max-w-none">
            <p className="text-[var(--color-text)] leading-relaxed mb-4">{article.contentTamil}</p>
            <hr className="my-4 border-[var(--color-border)]" />
            <p className="text-[var(--color-text)] leading-relaxed">{article.content}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
