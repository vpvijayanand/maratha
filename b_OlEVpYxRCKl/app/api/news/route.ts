import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET() {
  const news = await prisma.newsPost.findMany({ orderBy: { createdAt: "desc" }, include: { author: { select: { name: true } } } });
  return NextResponse.json(news);
}
