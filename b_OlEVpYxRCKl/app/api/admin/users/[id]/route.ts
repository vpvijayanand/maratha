import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

// GET single user with profile
export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await prisma.user.findUnique({
    where: { id },
    include: { profile: true },
  });
  if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 });
  return NextResponse.json(user);
}

// PUT update user + profile
export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body = await req.json();

  try {
    const { profile: profileData, ...userData } = body;

    // Update user fields
    const userUpdate: Record<string, unknown> = {};
    if (userData.name !== undefined) userUpdate.name = userData.name;
    if (userData.nameTamil !== undefined) userUpdate.nameTamil = userData.nameTamil;
    if (userData.email !== undefined) userUpdate.email = userData.email;
    if (userData.phone !== undefined) userUpdate.phone = userData.phone;
    if (userData.role !== undefined) userUpdate.role = userData.role;
    if (userData.subscription !== undefined) userUpdate.subscription = userData.subscription;
    if (userData.isVerified !== undefined) userUpdate.isVerified = userData.isVerified;

    const user = await prisma.user.update({
      where: { id },
      data: userUpdate,
    });

    // Update or create profile
    if (profileData) {
      const existing = await prisma.profile.findUnique({ where: { userId: id } });
      if (existing) {
        await prisma.profile.update({ where: { userId: id }, data: profileData });
      } else {
        await prisma.profile.create({ data: { ...profileData, userId: id } });
      }
    }

    const updated = await prisma.user.findUnique({ where: { id }, include: { profile: true } });
    return NextResponse.json(updated);
  } catch (err) {
    console.error("Admin update error:", err);
    return NextResponse.json({ error: "Update failed" }, { status: 500 });
  }
}
