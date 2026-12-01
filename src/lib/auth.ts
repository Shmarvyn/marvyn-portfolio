/**
 * Password gate helpers. Uses only Web Crypto so it runs in both the proxy
 * (edge-style runtime) and Node route handlers.
 *
 * The session cookie never contains the password: it holds an HMAC of a fixed
 * label keyed with the password, so rotating PORTFOLIO_PASSWORD invalidates
 * every existing session.
 */

import { GATED_PREFIX } from "./routes";

export { GATED_PREFIX, GATE_PATH } from "./routes";

export const SESSION_COOKIE = "pf_unlocked";

const SESSION_LABEL = "marvyn-portfolio:unlocked:v1";
const DEV_DEFAULT_PASSWORD = "marvyn-dev";

export function getPassword(): string | null {
  const fromEnv = process.env.PORTFOLIO_PASSWORD;
  if (fromEnv && fromEnv.length > 0) return fromEnv;
  if (process.env.NODE_ENV !== "production") return DEV_DEFAULT_PASSWORD;
  return null;
}

const encoder = new TextEncoder();

function toHex(buf: ArrayBuffer): string {
  return Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, "0")).join("");
}

async function hmac(key: string, message: string): Promise<string> {
  const cryptoKey = await crypto.subtle.importKey(
    "raw",
    encoder.encode(key),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  return toHex(await crypto.subtle.sign("HMAC", cryptoKey, encoder.encode(message)));
}

function safeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

export async function sessionToken(): Promise<string | null> {
  const password = getPassword();
  if (!password) return null;
  return hmac(password, SESSION_LABEL);
}

export async function checkPassword(input: string): Promise<boolean> {
  const password = getPassword();
  if (!password) return false;
  const [a, b] = await Promise.all([
    hmac("compare", input),
    hmac("compare", password),
  ]);
  return safeEqual(a, b);
}

export async function isValidSession(cookieValue: string | undefined): Promise<boolean> {
  if (!cookieValue) return false;
  const expected = await sessionToken();
  if (!expected) return false;
  return safeEqual(cookieValue, expected);
}

/** Only allow redirects back into the gated area. */
export function safeNext(value: string | null | undefined): string {
  if (
    value &&
    value.startsWith(GATED_PREFIX) &&
    !value.startsWith("//") &&
    !value.includes("\\")
  ) {
    return value;
  }
  return GATED_PREFIX;
}
