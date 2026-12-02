import { NextResponse, type NextRequest } from "next/server";
import { GATE_PATH, SESSION_COOKIE, isValidSession } from "@/lib/auth";

/**
 * Next 16 renamed "middleware" to "proxy"; this is the gate's middleware.
 * Any Product Design URL (index or case study) redirects to the password
 * entry page until the session cookie from /api/unlock is present.
 */
export async function proxy(request: NextRequest) {
  const unlocked = await isValidSession(request.cookies.get(SESSION_COOKIE)?.value);
  if (unlocked) return NextResponse.next();

  const url = request.nextUrl.clone();
  const next = request.nextUrl.pathname + request.nextUrl.search;
  url.pathname = GATE_PATH;
  url.search = "";
  url.searchParams.set("next", next);
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/product-design", "/product-design/:path*"],
};
