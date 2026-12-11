"use client";

import { useCallback, useEffect, useState } from "react";

type Wish = { id: string; name: string; message: string; approved: boolean; created_at: string };

export default function AdminPage() {
  const [authed, setAuthed] = useState<boolean | null>(null);
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState<string | null>(null);
  const [wishes, setWishes] = useState<Wish[]>([]);
  const [tab, setTab] = useState<"pending" | "approved">("pending");
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    const r = await fetch("/api/admin", { cache: "no-store" });
    if (r.status === 401) { setAuthed(false); return; }
    if (!r.ok) { setAuthed(false); return; }
    const d = await r.json();
    setWishes(d.wishes ?? []);
    setAuthed(true);
  }, []);

  useEffect(() => { load(); }, [load]);

  const login = async (e: React.FormEvent) => {
    e.preventDefault(); setLoginError(null); setBusy(true);
    const r = await fetch("/api/admin", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "login", password }) });
    const d = await r.json();
    if (!r.ok) setLoginError(d.error || "Login failed");
    else { setPassword(""); await load(); }
    setBusy(false);
  };

  const logout = async () => {
    await fetch("/api/admin", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "logout" }) });
    setAuthed(false); setWishes([]);
  };

  const update = async (id: string, approved: boolean) => {
    setBusy(true);
    const r = await fetch("/api/admin", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id, approved }) });
    if (r.ok) await load(); else alert("Update failed");
    setBusy(false);
  };

  const remove = async (id: string) => {
    if (!confirm("Delete this wish permanently?")) return;
    setBusy(true);
    const r = await fetch(`/api/admin?id=${id}`, { method: "DELETE" });
    if (r.ok) await load(); else alert("Delete failed");
    setBusy(false);
  };

  if (authed === null) {
    return <main className="min-h-screen flex items-center justify-center text-ivory-50 font-sans">Loading…</main>;
  }

  if (!authed) {
    return (
      <main className="min-h-screen flex items-center justify-center px-5 bg-burgundy-950">
        <form onSubmit={login} className="w-full max-w-sm p-10 border border-gold-400/30 rounded-sm bg-burgundy-900/50">
          <h1 className="font-serif italic text-ivory-50 text-center mb-2" style={{ fontSize: "2rem" }}>Admin</h1>
          <p className="font-sans text-center text-champagne-300/60 text-xs mb-8 tracking-widest uppercase">Lumière · Rizwan &amp; Rumana</p>
          <label className="block font-sans uppercase text-gold-400 mb-2" style={{ fontSize: "0.6rem", letterSpacing: "0.32em" }}>Password</label>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required autoFocus
            className="w-full font-serif text-lg text-ivory-50 bg-transparent border-b border-gold-400/50 focus:border-gold-500 outline-none py-2 mb-6" />
          {loginError && <p className="text-red-400 text-sm mb-4 font-sans">{loginError}</p>}
          <button type="submit" disabled={busy} className="w-full font-sans uppercase text-burgundy-950 bg-gold-400 hover:bg-gold-300 disabled:opacity-60 py-3 rounded-sm" style={{ fontSize: "0.66rem", letterSpacing: "0.42em" }}>
            {busy ? "Checking…" : "Sign In"}
          </button>
        </form>
      </main>
    );
  }

  const pending = wishes.filter((w) => !w.approved);
  const approved = wishes.filter((w) => w.approved);
  const list = tab === "pending" ? pending : approved;

  return (
    <main className="min-h-screen bg-burgundy-950 text-ivory-50 px-5 py-10">
      <div className="max-w-4xl mx-auto">
        <header className="flex items-center justify-between flex-wrap gap-4 mb-10">
          <div>
            <h1 className="font-serif italic text-ivory-50" style={{ fontSize: "2rem" }}>Guest Wishes</h1>
            <p className="font-sans text-xs uppercase tracking-widest text-gold-400 mt-1">Lumière · Rizwan &amp; Rumana</p>
          </div>
          <button onClick={logout} className="font-sans uppercase text-gold-400 hover:text-gold-300 border border-gold-400/40 px-4 py-2 rounded-sm" style={{ fontSize: "0.6rem", letterSpacing: "0.32em" }}>Sign Out</button>
        </header>

        <div className="flex gap-3 mb-6">
          <button onClick={() => setTab("pending")} className={`font-sans uppercase px-4 py-2 rounded-sm ${tab === "pending" ? "bg-gold-400 text-burgundy-950" : "text-gold-400 border border-gold-400/40"}`} style={{ fontSize: "0.6rem", letterSpacing: "0.32em" }}>
            Pending ({pending.length})
          </button>
          <button onClick={() => setTab("approved")} className={`font-sans uppercase px-4 py-2 rounded-sm ${tab === "approved" ? "bg-gold-400 text-burgundy-950" : "text-gold-400 border border-gold-400/40"}`} style={{ fontSize: "0.6rem", letterSpacing: "0.32em" }}>
            Approved ({approved.length})
          </button>
        </div>

        {list.length === 0 ? (
          <div className="p-10 border border-gold-400/20 rounded-sm text-center">
            <p className="font-serif italic text-champagne-300/60">No {tab} wishes yet.</p>
          </div>
        ) : (
          <ul className="space-y-4">
            {list.map((w) => (
              <li key={w.id} className="p-6 border border-gold-400/20 rounded-sm bg-burgundy-900/40">
                <p className="font-serif italic text-ivory-50 leading-relaxed" style={{ fontSize: "1.05rem" }}>“{w.message}”</p>
                <p className="font-sans uppercase text-gold-400 mt-3" style={{ fontSize: "0.55rem", letterSpacing: "0.34em" }}>— {w.name} · {new Date(w.created_at).toLocaleDateString()}</p>
                <div className="flex gap-3 mt-4 flex-wrap">
                  {!w.approved ? (
                    <button disabled={busy} onClick={() => update(w.id, true)} className="font-sans uppercase bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-sm disabled:opacity-60" style={{ fontSize: "0.6rem", letterSpacing: "0.32em" }}>Approve</button>
                  ) : (
                    <button disabled={busy} onClick={() => update(w.id, false)} className="font-sans uppercase text-gold-400 border border-gold-400/40 hover:border-gold-300 px-4 py-2 rounded-sm disabled:opacity-60" style={{ fontSize: "0.6rem", letterSpacing: "0.32em" }}>Unpublish</button>
                  )}
                  <button disabled={busy} onClick={() => remove(w.id)} className="font-sans uppercase text-red-400 border border-red-400/40 hover:border-red-300 px-4 py-2 rounded-sm disabled:opacity-60" style={{ fontSize: "0.6rem", letterSpacing: "0.32em" }}>Delete</button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}