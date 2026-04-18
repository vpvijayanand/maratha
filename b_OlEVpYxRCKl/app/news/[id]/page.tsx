import Link from "next/link";
import { notFound } from "next/navigation";
import { MOCK_NEWS } from "@/lib/mock-news";
import { ArrowLeft } from "lucide-react";

export default async function NewsDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const news = MOCK_NEWS.find((n) => n.id === id);
  if (!news) return notFound();

  return (
    <div className="min-h-screen bg-[var(--color-bg)] py-8">
      <div className="max-w-3xl mx-auto px-4">
        <Link href="/news" className="inline-flex items-center gap-2 text-[var(--color-primary)] font-medium mb-6 hover:underline">
          <ArrowLeft className="w-4 h-4" /> செய்திகள் பக்கம்
        </Link>
        <div className="bg-white rounded-2xl p-8 border border-[var(--color-border)]">
          <span className="text-xs bg-[var(--color-bg)] px-3 py-1 rounded-full">{news.category.replace("_", " ")}</span>
          <h1 className="text-3xl font-bold mt-4 mb-2">{news.titleTamil}</h1>
          <p className="text-sm text-[var(--color-muted)] mb-2">{news.title}</p>
          <p className="text-xs text-[var(--color-muted)] mb-6">{new Date(news.createdAt).toLocaleDateString("ta-IN")}</p>
          <div className="prose max-w-none">
            <p className="text-[var(--color-text)] leading-relaxed mb-4">{news.contentTamil}</p>
            <hr className="my-4 border-[var(--color-border)]" />
            <p className="text-[var(--color-text)] leading-relaxed">{news.content}</p>
          </div>
          {news.tags.length > 0 && (
            <div className="flex gap-2 mt-6">
              {news.tags.map((t) => (
                <span key={t} className="text-xs bg-[var(--color-bg)] px-2 py-1 rounded">{t}</span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
