import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { getDb } from "@/lib/db";
import { createSession } from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    const { uname, password, email, phone } = await req.json();

    if (!uname || !password || !email) {
      return NextResponse.json(
        { error: "Username, password, and email are required" },
        { status: 400 }
      );
    }

    if (password.length < 8) {
      return NextResponse.json(
        { error: "Password must be at least 8 characters" },
        { status: 400 }
      );
    }

    const sql = getDb();

    // Check if user already exists
    const existing = await sql`
      SELECT uid FROM users WHERE email = ${email} OR uname = ${uname}
    `;

    if (existing.length > 0) {
      return NextResponse.json(
        { error: "Username or email already exists" },
        { status: 409 }
      );
    }

    // Hash the password with bcrypt (12 rounds)
    const hashedPassword = await bcrypt.hash(password, 12);

    // Insert the new user with encrypted password
    const result = await sql`
      INSERT INTO users (uname, password, email, phone)
      VALUES (${uname}, ${hashedPassword}, ${email}, ${phone || null})
      RETURNING uid, uname, email
    `;

    const user = result[0];

    // Create session
    await createSession({
      uid: user.uid,
      uname: user.uname,
      email: user.email,
    });

    return NextResponse.json({
      message: "Account created successfully",
      user: { uid: user.uid, uname: user.uname, email: user.email },
    });
  } catch (error) {
    console.error("Signup error:", error);
    return NextResponse.json(
      { error: "An error occurred during signup" },
      { status: 500 }
    );
  }
}
