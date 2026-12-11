import { createHmac, timingSafeEqual, randomBytes } from "crypto";
import { cookies } from "next/headers";
import { createClient } from "@supabase/supabase-js";

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD ?? "";
const AUTH_SECRET = process.env.AUTH_SECRET ?? "";
export const SESSION_COOKIE = "lum_admin_session";
const SESSION_MAX_AGE = 60 * 60 * 8;

const hmac = (s: string) => createHmac("sha256", AUTH_SECRET).update(s).digest("hex");

export function createSessionToken(): string {
  const nonce = randomBytes(16).toString("hex");
  const issued = Date.now().toString();
  const payload = `${nonce}.${issued}`;
  return `${payload}.${hmac(payload)}`;
}

export function verifySessionToken(token: string): boolean {
  const p = token.split(".");
  if (p.length !== 3) return false;
  const [nonce, issued, sig] = p;
  const expected = hmac(`${nonce}.${issued}`);
  if (sig.length !== expected.length) return false;
  try {
    if (!timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return false;
  } catch { return false; }
  const age = Date.now() - Number(issued);
  return Number.isFinite(age) && age >= 0 && age < SESSION_MAX_AGE * 1000;
}

export function checkPassword(pw: string): boolean {
  if (!ADMIN_PASSWORD) return false;
  const a = Buffer.from(pw); const b = Buffer.from(ADMIN_PASSWORD);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

export async function isAuthenticated(): Promise<boolean> {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  return !!token && verifySessionToken(token);
}

export function createAdminClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error("Missing Supabase server env vars");
  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

export const setSessionCookie = (token: string) => {
  return {
    name: SESSION_COOKIE, value: token, httpOnly: true, secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const, path: "/", maxAge: SESSION_MAX_AGE,
  };
};