import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET() {
  const profiles = await prisma.profile.findMany({
    where: { status: "APPROVED" },
    include: { user: { select: { name: true, nameTamil: true, email: true, subscription: true, isVerified: true } } },
    orderBy: { matchScore: "desc" },
  });

  return NextResponse.json(profiles);
}
