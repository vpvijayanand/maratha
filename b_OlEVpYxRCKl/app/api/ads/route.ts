import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET() {
  const ads = await prisma.advertisement.findMany({ where: { isActive: true }, orderBy: { createdAt: "desc" } });
  return NextResponse.json(ads);
}
