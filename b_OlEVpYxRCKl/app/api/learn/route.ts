import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET() {
  const articles = await prisma.learningArticle.findMany({ orderBy: { createdAt: "desc" } });
  return NextResponse.json(articles);
}
