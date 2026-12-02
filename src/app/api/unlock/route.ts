import { NextResponse, type NextRequest } from "next/server";
import {
  GATE_PATH,
  SESSION_COOKIE,
  checkPassword,
  getPassword,
  safeNext,
  sessionToken,
} from "@/lib/auth";

export const dynamic = "force-dynamic";

const wantsJson = (request: NextRequest) =>
  (request.headers.get("accept") ?? "").includes("application/json");

async function readBody(request: NextRequest): Promise<{ password: string; next: string }> {
  const contentType = request.headers.get("content-type") ?? "";
  if (contentType.includes("application/json")) {
    const body = (await request.json().catch(() => ({}))) as {
      password?: unknown;
      next?: unknown;
    };
    return {
      password: typeof body.password === "string" ? body.password : "",
      next: safeNext(typeof body.next === "string" ? body.next : null),
    };
  }
  const form = await request.formData().catch(() => null);
  const password = form?.get("password");
  const next = form?.get("next");
  return {
    password: typeof password === "string" ? password : "",
    next: safeNext(typeof next === "string" ? next : null),
  };
}

export async function POST(request: NextRequest) {
  if (!getPassword()) {
    console.error("PORTFOLIO_PASSWORD is not set; the gate cannot be unlocked.");
  }

  const { password, next } = await readBody(request);
  const ok = password.length > 0 && (await checkPassword(password));

  if (!ok) {
    // Small delay slows down scripted guessing without hurting a real visitor.
    await new Promise((resolve) => setTimeout(resolve, 400));
    if (wantsJson(request)) {
      return NextResponse.json({ ok: false }, { status: 401 });
    }
    const url = new URL(GATE_PATH, request.url);
    url.searchParams.set("error", "1");
    url.searchParams.set("next", next);
    return NextResponse.redirect(url, 303);
  }

  const token = (await sessionToken()) as string;
  const response = wantsJson(request)
    ? NextResponse.json({ ok: true, next })
    : NextResponse.redirect(new URL(next, request.url), 303);

  // No maxAge/expires: a session cookie that ends when the browser closes.
  response.cookies.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
  });
  return response;
}
