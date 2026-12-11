import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import {
  checkPassword, createSessionToken, setSessionCookie,
  isAuthenticated, createAdminClient, SESSION_COOKIE,
} from "@/lib/auth";

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const action = body.action as string | undefined;

  if (action === "login") {
    if (!checkPassword(String(body.password ?? ""))) {
      return NextResponse.json({ error: "Invalid password." }, { status: 401 });
    }
    const token = createSessionToken();
    const c = setSessionCookie(token);
    (await cookies()).set(c.name, c.value, {
      httpOnly: c.httpOnly, secure: c.secure, sameSite: c.sameSite,
      path: c.path, maxAge: c.maxAge,
    });
    return NextResponse.json({ ok: true });
  }

  if (action === "logout") {
    (await cookies()).delete(SESSION_COOKIE);
    return NextResponse.json({ ok: true });
  }

  return NextResponse.json({ error: "Unknown action" }, { status: 400 });
}

export async function GET() {
  if (!(await isAuthenticated())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from("wishes")
    .select("id, name, message, approved, created_at")
    .order("created_at", { ascending: false });
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ wishes: data ?? [] });
}

export async function PATCH(req: Request) {
  if (!(await isAuthenticated())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = await req.json().catch(() => ({}));
  const id = body.id as string | undefined;
  const approved = body.approved as boolean | undefined;
  if (!id || typeof approved !== "boolean") {
    return NextResponse.json({ error: "id and approved required" }, { status: 400 });
  }
  const supabase = createAdminClient();
  const { error } = await supabase.from("wishes").update({ approved }).eq("id", id);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}

export async function DELETE(req: Request) {
  if (!(await isAuthenticated())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const id = new URL(req.url).searchParams.get("id");
  if (!id) return NextResponse.json({ error: "id required" }, { status: 400 });
  const supabase = createAdminClient();
  const { error } = await supabase.from("wishes").delete().eq("id", id);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}