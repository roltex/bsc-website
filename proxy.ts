import createMiddleware from "next-intl/middleware";
import { type NextRequest, NextResponse } from "next/server";
import { jwtVerify } from "jose";
import { routing } from "./i18n/routing";

const intlMiddleware = createMiddleware(routing);

async function isValidAdminSession(request: NextRequest): Promise<boolean> {
  const token = request.cookies.get("bsc_admin")?.value;
  if (!token) return false;
  const secret = process.env.JWT_SECRET;
  if (!secret) return false;
  try {
    await jwtVerify(token, new TextEncoder().encode(secret));
    return true;
  } catch {
    return false;
  }
}

export default async function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const isProtectedAdmin = /^\/(ka|en|ru)\/admin\/?$/.test(pathname);

  if (isProtectedAdmin) {
    const ok = await isValidAdminSession(request);
    if (!ok) {
      const locale = pathname.split("/")[1] ?? routing.defaultLocale;
      const url = request.nextUrl.clone();
      url.pathname = `/${locale}/admin/login`;
      return NextResponse.redirect(url);
    }
  }

  return intlMiddleware(request);
}

export const config = {
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
