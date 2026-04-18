import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import bcrypt from "bcryptjs";

export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json({ error: "Email and password are required" }, { status: 400 });
    }

    const user = await prisma.user.findUnique({
      where: { email },
      include: { profile: { select: { id: true, status: true } } },
    });

    if (!user) {
      return NextResponse.json({ error: "Invalid email or password" }, { status: 401 });
    }

    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) {
      return NextResponse.json({ error: "Invalid email or password" }, { status: 401 });
    }

    // Update last active
    await prisma.user.update({ where: { id: user.id }, data: { lastActive: new Date() } });

    return NextResponse.json({
      id: user.id,
      name: user.name,
      nameTamil: user.nameTamil,
      email: user.email,
      role: user.role,
      subscription: user.subscription,
      isVerified: user.isVerified,
      profileId: user.profile?.id || null,
      profileStatus: user.profile?.status || null,
    });
  } catch (err) {
    console.error("Login error:", err);
    return NextResponse.json({ error: "Login failed" }, { status: 500 });
  }
}
