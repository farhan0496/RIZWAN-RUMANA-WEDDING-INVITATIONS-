import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { createHash } from "crypto";

export const dynamic = "force-dynamic";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

function getIp(req: Request): string {
  return req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
}

export async function GET() {
  const key = serviceKey || anonKey;
  if (!url || !key) return NextResponse.json({ wishes: [] });

  const supabase = createClient(url, key);
  const { data } = await supabase
    .from("wishes")
    .select("id, name, message, created_at")
    .eq("approved", true)
    .order("created_at", { ascending: false })
    .limit(100);

  return NextResponse.json({ wishes: data ?? [] });
}

export async function POST(req: Request) {
  if (!url || !serviceKey) {
    return NextResponse.json({ error: "Not configured" }, { status: 503 });
  }

  const body = await req.json();
  const name = (body.name ?? "").trim();
  const message = (body.message ?? "").trim();

  if (!name || message.length < 4) {
    return NextResponse.json({ error: "Invalid input" }, { status: 400 });
  }

  const ipHash = createHash("sha256")
    .update(getIp(req) + (process.env.AUTH_SECRET ?? ""))
    .digest("hex");

  const supabase = createClient(url, serviceKey);
  const { error } = await supabase.from("wishes").insert({
    name,
    message,
    approved: true,
    ip_hash: ipHash,
  });

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}