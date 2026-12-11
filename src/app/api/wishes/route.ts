import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { createHash } from "crypto";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

const rateMap = new Map<string, number[]>();
const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 3;

function getIp(req: Request): string {
  return (
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "unknown"
  );
}

function checkRate(key: string): boolean {
  const now = Date.now();
  const arr = (rateMap.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  if (arr.length >= MAX_PER_WINDOW) { rateMap.set(key, arr); return false; }
  arr.push(now);
  rateMap.set(key, arr);
  return true;
}

export async function GET() {
  if (!url || !anonKey) {
    return NextResponse.json({ wishes: [], warning: "Supabase not configured" });
  }
  const supabase = createClient(url, anonKey, { auth: { persistSession: false } });
  const { data, error } = await supabase
    .from("wishes")
    .select("id, name, message, created_at")
    .eq("approved", true)
    .order("created_at", { ascending: false })
    .limit(100);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ wishes: data ?? [] });
}

export async function POST(req: Request) {
  if (!url || !serviceKey) {
    return NextResponse.json(
      { error: "Guestbook not configured. Please try again later." },
      { status: 503 }
    );
  }

  const ip = getIp(req);
  if (!checkRate(ip)) {
    return NextResponse.json(
      { error: "Too many requests — please wait a minute and try again." },
      { status: 429 }
    );
  }

  let body: { name?: string; message?: string };
  try { body = await req.json(); } catch { return NextResponse.json({ error: "Invalid JSON" }, { status: 400 }); }

  const name = (body.name ?? "").trim();
  const message = (body.message ?? "").trim();

  if (name.length < 1 || name.length > 60) {
    return NextResponse.json({ error: "Name must be 1–60 characters." }, { status: 400 });
  }
  if (message.length < 4 || message.length > 500) {
    return NextResponse.json({ error: "Message must be 4–500 characters." }, { status: 400 });
  }
  if (!/[a-zA-Z\u0600-\u06FF]/.test(message)) {
    return NextResponse.json({ error: "Please write a meaningful message." }, { status: 400 });
  }

  const ipHash = createHash("sha256").update(ip + (process.env.AUTH_SECRET ?? "")).digest("hex");

  const supabase = createClient(url, serviceKey, { auth: { persistSession: false, autoRefreshToken: false } });
  
  // CHANGED HERE: approved is now true
  const { error } = await supabase.from("wishes").insert({
    name, message, approved: true, ip_hash: ipHash,
  });

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}