import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { getDb } from "@/lib/db";

export async function GET() {
  const session = await getSession();

  if (!session) {
    return NextResponse.json({ user: null }, { status: 401 });
  }

  // Fetch full user details from DB
  try {
    const sql = getDb();
    const users = await sql`
      SELECT uid, uname, email, phone, created_at FROM users WHERE uid = ${session.uid}
    `;
    if (users.length > 0) {
      return NextResponse.json({ user: users[0] });
    }
  } catch {
    // Fall back to session data
  }

  return NextResponse.json({ user: session });
}
