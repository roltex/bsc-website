import { NextResponse } from "next/server";
import { signAdminJwt, COOKIE_NAME } from "@/lib/auth";

export async function POST(request: Request) {
  const body = (await request.json()) as { password?: string };
  const password = body.password ?? "";
  const expected = process.env.ADMIN_PASSWORD;
  const jwtSecret = process.env.JWT_SECRET;

  if (!expected || !jwtSecret) {
    return NextResponse.json(
      {
        error:
          "Missing environment variables. Copy .env.example to .env.local and set ADMIN_PASSWORD and JWT_SECRET, then restart the dev server.",
      },
      { status: 500 },
    );
  }

  if (password !== expected) {
    return NextResponse.json({ error: "Invalid password" }, { status: 401 });
  }

  let token: string;
  try {
    token = await signAdminJwt();
  } catch {
    return NextResponse.json(
      {
        error:
          "JWT_SECRET is invalid or missing. Set JWT_SECRET in .env.local and restart.",
      },
      { status: 500 },
    );
  }
  const res = NextResponse.json({ ok: true });
  res.cookies.set(COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24 * 7,
  });
  return res;
}
