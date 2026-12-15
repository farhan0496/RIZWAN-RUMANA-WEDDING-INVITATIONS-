"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { config, isPlaceholder } from "@/lib/config";

/* ============ Design Components ============ */
function Medallion({ text, theme, position, size = "lg" }: { 
  text: string; theme: "dark" | "light"; position: string; size?: "lg" | "sm";
}) {
  return (
    <div className={`calligraphy-element medallion medallion-${size} design-${theme} pos-${position}`} aria-hidden="true">
      <span>{text}</span>
    </div>
  );
}

function EdgeBorder({ side, theme }: { side: "left" | "right"; theme: "dark" | "light" }) {
  return (
    <div className={`edge-border edge-${side} design-${theme}`} aria-hidden="true">
      <span>بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</span>
      <span>وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا</span>
      <span>لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً</span>
      <span>بَارَكَ اللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا</span>
    </div>
  );
}

/* ============ Reveal ============ */
function Reveal({ children, className = "", delay }: { children: ReactNode; className?: string; delay?: 1 | 2 | 3 }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    if (typeof IntersectionObserver === "undefined") { setVisible(true); return; }
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { setVisible(true); io.unobserve(e.target); } }), { threshold: 0.12, rootMargin: "0px 0px -50px 0px" });
    io.observe(el); return () => io.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${visible ? "in" : ""} ${delay ? `d${delay}` : ""} ${className}`.trim()}>{children}</div>;
}

/* ============ Intro: The Grand Double Doors ============ */
function EnvelopeIntro({ onComplete }: { onComplete: () => void }) {
  const [exiting, setExiting] = useState(false);
  
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  const handleEnter = () => {
    if (exiting) return;
    setExiting(true);
    setTimeout(onComplete, 1400); 
  };

  return (
    <div className={`fixed inset-0 z-50 flex overflow-hidden ${exiting ? "pointer-events-none" : ""}`}>
      
      {/* Left Door */}
      <div 
        onClick={handleEnter}
        className={`relative w-1/2 h-full bg-[#1A0710] border-r border-gold-500/30 flex flex-col items-end justify-center pr-4 md:pr-12 cursor-pointer transition-transform duration-[1200ms] ease-[cubic-bezier(0.77,0,0.175,1)] ${exiting ? "-translate-x-full" : "translate-x-0"}`}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-gold-500/5 pointer-events-none" />
        <h1 className="font-serif italic text-gold-300 text-[clamp(2.5rem,8vw,7rem)] leading-none mb-4 text-right">
          {config.couple.groomFirst}
        </h1>
        <p className="font-arabic text-gold-500/50 text-sm md:text-xl tracking-widest text-right">بِسْمِ اللَّهِ</p>
      </div>

      {/* Right Door */}
      <div 
        onClick={handleEnter}
        className={`relative w-1/2 h-full bg-[#1A0710] border-l border-gold-500/30 flex flex-col items-start justify-center pl-4 md:pl-12 cursor-pointer transition-transform duration-[1200ms] ease-[cubic-bezier(0.77,0,0.175,1)] ${exiting ? "translate-x-full" : "translate-x-0"}`}
      >
        <div className="absolute inset-0 bg-gradient-to-l from-transparent to-gold-500/5 pointer-events-none" />
        <h1 className="font-serif italic text-gold-300 text-[clamp(2.5rem,8vw,7rem)] leading-none mb-4 text-left">
          {config.couple.brideFirst}
        </h1>
        <p className="font-sans text-champagne-300/50 text-[0.6rem] md:text-sm tracking-[0.4em] uppercase text-left">
          The Wedding
        </p>
      </div>

      {/* Center Overlay (Monogram / Enter Button) */}
      <div className={`absolute inset-0 flex flex-col items-center justify-center pointer-events-none transition-opacity duration-500 ${exiting ? "opacity-0" : "opacity-100"}`}>
        <div 
          onClick={handleEnter}
          className="pointer-events-auto cursor-pointer group flex flex-col items-center bg-[#1A0710] p-6 md:p-10 rounded-full border border-gold-500/50 shadow-[0_0_50px_rgba(26,7,16,1)]"
        >
          <span className="font-serif italic text-gold-400 text-3xl md:text-5xl mb-2 group-hover:text-gold-200 transition-colors">&amp;</span>
          <button className="font-sans text-[0.55rem] md:text-[0.65rem] tracking-[0.3em] uppercase text-champagne-300 group-hover:text-gold-300 transition-colors">
            {exiting ? "Entering..." : "Click to Enter"}
          </button>
        </div>
        
        <div className="absolute bottom-12 flex flex-col items-center gap-2">
          <p className="font-sans text-[0.6rem] tracking-[0.4em] uppercase text-gold-500">{config.wedding.displayDateShort}</p>
          <div className="w-px h-12 bg-gradient-to-b from-gold-500 to-transparent" />
        </div>
      </div>
      
    </div>
  );
}

/* ============ Audio Player ============ */
function AudioPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const a = audioRef.current;
    if (a) {
      a.play().then(() => setPlaying(true)).catch(() => {
        setPlaying(false);
      });
    }
  }, []);

  const toggle = () => {
    const a = audioRef.current; if (!a) return;
    if (playing) { a.pause(); setPlaying(false); }
    else { a.play().then(() => setPlaying(true)).catch(() => {}); }
  };

  return (
    <>
      <audio ref={audioRef} src="/music/wedding.mpeg" loop preload="auto" />
      <button type="button" className="audio-btn" onClick={toggle} aria-label={playing ? "Pause music" : "Play music"}>
        {playing ? (
          <svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>
        ) : (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>
        )}
      </button>
    </>
  );
}

/* ============ Hero ============ */
function HeroSection() {
  return (
    <section id="hero" className="relative min-h-[100svh] flex items-center justify-center px-5 overflow-hidden"
      style={{ background: "radial-gradient(ellipse at 50% 0%, #3E1428 0%, #240A17 45%, #1A0710 100%)" }}>
      <EdgeBorder side="left" theme="light" />
      <Medallion text="بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ" theme="dark" position="center" size="lg" />
      <Medallion text="الْحَمْدُ لِلَّهِ" theme="dark" position="tr" size="sm" />
      
      <div aria-hidden className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at 50% 90%, transparent 40%, rgba(26,7,16,0.85) 100%)" }} />
      <div className="relative z-10 text-center max-w-3xl mx-auto">
        <p className="font-arabic text-gold-300 mb-8 opacity-90" style={{ fontSize: "clamp(1.05rem, 3vw, 1.5rem)", lineHeight: 1.8 }}>
          بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
        </p>
        <h1 className="font-serif leading-[0.95] my-8">
          <span className="block gold-text italic" style={{ fontSize: "clamp(3.2rem, 13vw, 7rem)" }}>{config.couple.groomFirst}</span>
          <span className="block my-2 text-gold-400 font-serif italic opacity-85" style={{ fontSize: "clamp(1.4rem, 4vw, 2.4rem)" }}>&amp;</span>
          <span className="block gold-text italic" style={{ fontSize: "clamp(3.2rem, 13vw, 7rem)" }}>{config.couple.brideFirst}</span>
        </h1>
        <div className="gold-rule my-8"><span className="dot" /></div>
        <p className="font-serif italic text-champagne-300/75 max-w-lg mx-auto mt-8 leading-relaxed" style={{ fontSize: "clamp(0.98rem, 2.2vw, 1.15rem)" }}>
          With hearts full of gratitude to the Almighty, we invite you to witness the beginning of our forever.
        </p>
      </div>
      <a href="#family" className="scroll-cue" aria-label="Scroll to family">
        {/* <span>Scroll</span><span className="line" aria-hidden /> */}
      </a>
    </section>
  );
}

/* ============ Family ============ */
function PersonBlock({ role, name, parents }: { 
  role: string; 
  name: string; 
  parents: string;
}) {
  return (
    <div className="text-center px-2 relative z-10 flex flex-col items-center justify-center w-full">
      <span className="overline overline-dark mb-4">{role}</span>
      
      <h3 
        className="font-serif italic text-wine leading-tight mb-5 whitespace-nowrap" 
        style={{ fontSize: "clamp(1.8rem, 4.5vw, 2.8rem)" }}
      >
        {name}
      </h3>

      <div className="w-10 h-px bg-gold-400/40 mx-auto mb-6" />
      
      <div className="flex flex-col items-center gap-2">
        <span className="font-sans uppercase text-gold-600" style={{ fontSize: "0.6rem", letterSpacing: "0.3em" }}>
          {role === "The Groom" ? "Son of" : "Daughter of"}
        </span>
        <p className="font-serif text-wine/80 text-lg md:text-xl italic max-w-[280px] md:max-w-[320px] text-balance leading-relaxed">
          {parents}
        </p>
      </div>
    </div>
  );
}

function FamilySection() {
  return (
    <section id="family" className="section-py px-5 relative overflow-hidden" style={{ background: "radial-gradient(ellipse at 50% 100%, #EDE5D0 0%, #F5EFE0 50%, #FBF6EA 100%)" }}>
      
      <EdgeBorder side="right" theme="light" />
      <Medallion text="وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً" theme="light" position="center" size="sm" />
      
      <div className="wrap relative z-10">
        <Reveal>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <p className="font-serif italic text-wine/85 leading-relaxed text-xl md:text-2xl">
              With the blessings of the Almighty,<br className="hidden md:block" />
              we are delighted to invite you to<br className="hidden md:block" />
              the wedding celebration of
            </p>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-[1fr_auto_1fr] gap-10 md:gap-6 items-center">
          
          <Reveal delay={1} className="w-full flex justify-center md:justify-end">
            <PersonBlock 
              role="The Groom" 
              name="Muhammed Rizwan TV" 
              parents="Mr. A.C Eramullan & Mrs. Hyrunnissa Sulaiman Haji" 
            />
          </Reveal>

          <div className="hidden md:block w-px h-48 bg-gradient-to-b from-transparent via-gold-500/40 to-transparent mx-8 z-20 pointer-events-none" />

          <Reveal delay={2} className="w-full flex justify-center md:justify-start">
            <PersonBlock 
              role="The Bride" 
              name="Rumana Asmi TP" 
              parents="Mr. Ismail TP & Mrs. Sareena K" 
            />
          </Reveal>
          
        </div>
      </div>
    </section>
  );
}

/* ============ Celebration ============ */
function CelebrationSection() {
  return (
    <section className="py-16 md:py-24 px-5 relative overflow-hidden" style={{ background: "linear-gradient(170deg, #3E1428 0%, #2E0F1E 50%, #240A17 100%)" }}>
      
      <EdgeBorder side="left" theme="dark" />
      
      <div className="wrap relative z-10 max-w-4xl mx-auto">
        
        <div className="grid md:grid-cols-[1fr_auto_1fr] gap-10 md:gap-8 items-center">
          
          {/* Nikah Content */}
          <Reveal className="text-center md:text-right flex flex-col items-center md:items-end">
            <h3 className="font-serif italic text-gold-300 mb-3" style={{ fontSize: "clamp(1.8rem, 4vw, 2.4rem)" }}>
              Nikah
            </h3>
            <p className="font-serif text-ivory-50 text-xl md:text-2xl mb-1">
              Saturday, 26th December 2026
            </p>
            <p className="font-sans text-champagne-300/70 text-[0.65rem] tracking-[0.25em] uppercase mb-4">
              After Asr
            </p>
            <p className="font-serif italic text-ivory-50 text-lg md:text-xl mb-6">
              Thillanur Juma Masjid
            </p>
            
            <a 
              href="https://www.google.com/maps/dir/?api=1&destination=Thillanur+Juma+Masjid" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="inline-flex items-center gap-2 px-5 py-2.5 font-sans uppercase text-gold-300 bg-gold-500/5 border border-gold-500/30 rounded-full hover:bg-gold-500/15 hover:border-gold-500/60 transition-all duration-300 shadow-sm"
              style={{ fontSize: "0.6rem", letterSpacing: "0.15em" }}
            >
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M12 22s7-7 7-12a7 7 0 1 0-14 0c0 5 7 12 7 12Z" /><circle cx="12" cy="10" r="3" />
              </svg>
              Get Directions
            </a>
          </Reveal>

          {/* Divider */}
          <div className="flex flex-row md:flex-col items-center justify-center gap-3 w-full md:w-auto md:h-full py-2">
            <div className="h-px w-12 md:w-px md:h-24 bg-gradient-to-r md:bg-gradient-to-b from-transparent via-gold-500/40 to-transparent" />
            <span className="text-gold-500 text-[0.6rem] md:text-sm leading-none">◆</span>
            <div className="h-px w-12 md:w-px md:h-24 bg-gradient-to-r md:bg-gradient-to-b from-transparent via-gold-500/40 to-transparent" />
          </div>

          {/* Reception Content */}
          <Reveal delay={1} className="text-center md:text-left flex flex-col items-center md:items-start">
            <h3 className="font-serif italic text-gold-300 mb-3" style={{ fontSize: "clamp(1.8rem, 4vw, 2.4rem)" }}>
              Reception
            </h3>
            <p className="font-serif text-ivory-50 text-xl md:text-2xl mb-4">
              Sunday, 27th December 2026
            </p>
            <p className="font-serif italic text-ivory-50 text-lg md:text-xl mb-6">
              Groom&apos;s Residence
            </p>
            
            <a 
              href="https://www.google.com/maps/dir/?api=1&destination=Groom's+Residence" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="inline-flex items-center gap-2 px-5 py-2.5 font-sans uppercase text-gold-300 bg-gold-500/5 border border-gold-500/30 rounded-full hover:bg-gold-500/15 hover:border-gold-500/60 transition-all duration-300 shadow-sm"
              style={{ fontSize: "0.6rem", letterSpacing: "0.15em" }}
            >
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M12 22s7-7 7-12a7 7 0 1 0-14 0c0 5 7 12 7 12Z" /><circle cx="12" cy="10" r="3" />
              </svg>
              Get Directions
            </a>
          </Reveal>

        </div>
      </div>
    </section>
  );
}

/* ============ Countdown ============ */
function Countdown() {
  const [time, setTime] = useState({ d: "00", h: "00", m: "00", s: "00" });
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
    const target = new Date(config.wedding.isoDateTime).getTime();
    const pad = (n: number) => String(n).padStart(2, "0");
    const tick = () => {
      const diff = target - Date.now();
      if (diff <= 0) { setTime({ d: "00", h: "00", m: "00", s: "00" }); return; }
      const sec = Math.floor(diff / 1000);
      setTime({ d: pad(Math.floor(sec / 86400)), h: pad(Math.floor((sec % 86400) / 3600)), m: pad(Math.floor((sec % 3600) / 60)), s: pad(sec % 60) });
    };
    tick(); const id = setInterval(tick, 1000); return () => clearInterval(id);
  }, []);
  
  return (
    <section className="section-py px-5 relative overflow-hidden" style={{ background: "radial-gradient(ellipse at 50% 0%, #FBF6EA 0%, #F5EFE0 60%, #EDE5D0 100%)" }}>
       <EdgeBorder side="right" theme="light" />
      <Medallion text="إِنَّ مَعَ الْعُسْرِ يُسْرًا" theme="light" position="center" size="lg" />
      <Medallion text="قَرِيبًا" theme="light" position="tl" size="sm" />
      
      <Reveal className="wrap relative z-10">
        <div className="text-center max-w-2xl mx-auto">
          {/* <span className="overline overline-dark">Counting the Moments</span> */}
          <p className="font-serif italic text-wine/70 mt-4" style={{ fontSize: "clamp(0.98rem, 2.3vw, 1.12rem)" }}>
            Every second brings us closer to the beginning of forever.
          </p>
        </div>

        <div className="flex justify-center items-center gap-6 sm:gap-10 md:gap-16 mt-16">
          {[{ l: "Days", v: time.d }, { l: "Hours", v: time.h }, { l: "Minutes", v: time.m }, { l: "Seconds", v: time.s }].map((b) => (
            <div key={b.l} className="flex flex-col items-center justify-center">
              
              <div 
                className="font-serif text-wine tabular-nums leading-none tracking-tight" 
                style={{ fontSize: "clamp(2.5rem, 7vw, 4.5rem)", fontWeight: 400 }}
              >
                {mounted ? b.v : "00"}
              </div>
              
              <div 
                className="font-serif italic text-gold-600 mt-4 md:mt-5" 
                style={{ fontSize: "clamp(0.8rem, 1.5vw, 1.1rem)" }}
              >
                {b.l}
              </div>
              
            </div>
          ))}
        </div>

        <p className="text-center font-serif italic text-wine/55 text-sm mt-16">
          “And He has put love and mercy between your hearts.”
        </p>
      </Reveal>
    </section>
  );
}

/* ============ Guestbook ============ */
type Wish = { id: string; name: string; message: string; created_at: string };
function GuestbookSection() {
  const [wishes, setWishes] = useState<Wish[]>([]);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState(""); const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false); const [error, setError] = useState<string | null>(null); const [success, setSuccess] = useState(false);

  const load = useCallback(async () => {
    try { const r = await fetch("/api/wishes", { cache: "no-store" }); const d = await r.json(); setWishes(d.wishes ?? []); }
    catch { setWishes([]); } finally { setLoading(false); }
  }, []);
  useEffect(() => { load(); }, [load]);

    const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(false);

    const n = name.trim();
    const m = message.trim();

    if (!n) return setError("Please share your name.");
    if (m.length < 4) return setError("Please write a slightly longer wish.");

    setSubmitting(true);

    try {
      const r = await fetch("/api/wishes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: n, message: m }),
      });
      const d = await r.json();

      if (!r.ok) {
        setError(d.error || "Could not send your wish.");
      } else {
        // Show it on screen immediately
        setWishes((prev) => [
          { id: `temp-${Date.now()}`, name: n, message: m, created_at: new Date().toISOString() },
          ...prev,
        ]);
        setSuccess(true);
        setName("");
        setMessage("");
        load();
      }
    } catch {
      setError("Network error — please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="section-py px-5 relative overflow-hidden" style={{ background: "radial-gradient(ellipse at 50% 0%, #FBF6EA 0%, #F5EFE0 60%, #EDE5D0 100%)" }}>
      
      <EdgeBorder side="left" theme="light" />
      <Medallion text="رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً" theme="light" position="br" size="sm" />
      
      <div className="wrap relative z-10">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-16">
            {/* <span className="overline overline-dark">Guest Wishes</span> */}
            <h2 className="font-serif italic text-wine mt-3" style={{ fontSize: "clamp(2rem, 5.5vw, 3.2rem)" }}>
              Leave a Wish for the Couple
            </h2>
            <div className="gold-rule my-6"><span className="dot" /></div>
            <p className="font-serif italic text-wine/70" style={{ fontSize: "clamp(0.98rem, 2.3vw, 1.12rem)" }}>
              Your words of love and prayers will be treasured forever.
            </p>
          </div>
        </Reveal>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 mt-14">
          
          {/* FORM */}
          <Reveal delay={1} className="lg:col-span-5">
            <div className="bg-white/40 backdrop-blur-sm border border-gold-400/20 p-8 md:p-10 rounded-sm shadow-[0_20px_50px_-30px_rgba(0,0,0,0.1)]">
              {success ? (
                <div className="text-center py-10">
                  <p className="font-serif italic text-wine" style={{ fontSize: "clamp(1.4rem, 3vw, 1.8rem)" }}>Jazakum Allahu Khairan</p>
                  <p className="font-serif text-wine/70 mt-4 leading-relaxed text-sm">Your heartfelt words have been received and added to our forever memories, InshaAllah.</p>
                  <button 
                    type="button" 
                    onClick={() => setSuccess(false)} 
                    className="mt-8 font-sans uppercase text-gold-600 border-b border-gold-600/30 hover:border-gold-600 pb-1 transition-colors" 
                    style={{ fontSize: "0.6rem", letterSpacing: "0.3em" }}
                  >
                    Write another
                  </button>
                </div>
              ) : (
                <form onSubmit={onSubmit} className="flex flex-col gap-6">
                  <div>
                    <label htmlFor="wn" className="font-sans uppercase text-gold-600 block mb-2" style={{ fontSize: "0.55rem", letterSpacing: "0.3em" }}>Your Name</label>
                    <input 
                      id="wn" 
                      value={name} 
                      onChange={(e) => setName(e.target.value)} 
                      maxLength={60} 
                      required
                      className="w-full font-serif text-xl italic text-wine bg-transparent border-b border-gold-400/40 focus:border-gold-600 outline-none py-2 placeholder:text-wine/20 transition-colors" 
                      placeholder="e.g. Ayesha" 
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="wm" className="font-sans uppercase text-gold-600 block mb-2" style={{ fontSize: "0.55rem", letterSpacing: "0.3em" }}>Your Dua &amp; Wishes</label>
                    <textarea 
                      id="wm" 
                      value={message} 
                      onChange={(e) => setMessage(e.target.value)} 
                      maxLength={500} 
                      rows={4} 
                      required
                      className="w-full font-serif text-lg text-wine bg-transparent border-b border-gold-400/40 focus:border-gold-600 outline-none py-2 placeholder:text-wine/20 resize-none transition-colors" 
                      placeholder="Barakallahu lakuma…" 
                    />
                    <p className="text-right font-sans text-[0.6rem] text-wine/40 mt-2 tracking-widest">{message.length}/500</p>
                  </div>

                  {error && <p className="font-sans text-xs text-red-700 tracking-wide">{error}</p>}
                  
                  <button 
                    type="submit" 
                    disabled={submitting}
                    className="w-full mt-2 font-sans uppercase text-ivory-50 bg-wine hover:bg-burgundy-700 disabled:opacity-50 transition-all duration-300 py-4 rounded-sm shadow-md"
                    style={{ fontSize: "0.65rem", letterSpacing: "0.35em" }}
                  >
                    {submitting ? "Sending…" : "Send Your Wish"}
                  </button>
                  
                  <p className="font-serif italic text-[0.8rem] text-wine/50 text-center">Wishes appear instantly.</p>
                </form>
              )}
            </div>
          </Reveal>

          {/* WISHES GRID */}
          <Reveal delay={2} className="lg:col-span-7">
            <div className="h-full">
              <p className="font-sans uppercase text-gold-600 mb-8" style={{ fontSize: "0.6rem", letterSpacing: "0.3em" }}>
                Wishes from loved ones
              </p>
              
              {loading ? (
                <p className="font-serif italic text-wine/50 text-lg">Loading wishes…</p>
              ) : wishes.length === 0 ? (
                <div className="border-l-2 border-gold-400/30 pl-6 py-2">
                  <p className="font-serif italic text-wine/70 text-xl">Be the first to leave a dua for Rizwan &amp; Rumana.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-h-[480px] overflow-y-auto pr-4 scrollbar-thin scrollbar-thumb-gold-400/30 scrollbar-track-transparent">
                  {wishes.map((w) => (
                    <div 
                      key={w.id} 
                      className="relative flex flex-col h-[220px] group p-[1px] rounded-md bg-gradient-to-br from-gold-400/60 via-gold-300/20 to-gold-500/60 shadow-[0_15px_30px_-15px_rgba(42,14,26,0.2)] hover:-translate-y-1 hover:shadow-[0_20px_40px_-15px_rgba(42,14,26,0.3)] transition-all duration-300"
                    >
                      {/* Inner Card Background */}
                      <div className="relative flex flex-col h-full bg-gradient-to-b from-[#FDFBF7] to-[#F6EFE1] p-5 sm:p-6 rounded-md overflow-hidden">
                        
                        {/* Delicate Inner Border */}
                        <div className="absolute inset-1.5 border border-gold-400/25 rounded-sm pointer-events-none" />

                        {/* Top Decorative Quote (Right) */}
                        <span className="absolute top-1 right-3 font-serif text-6xl text-gold-500/10 leading-none select-none pointer-events-none">
                          ”
                        </span>

                        {/* Name (Header) - Left Aligned */}
                        <div className="relative z-10 text-left mb-2 w-full flex-shrink-0">
                          <p className="font-serif italic text-wine text-lg md:text-xl pl-1 truncate">
                            {w.name}
                          </p>
                          
                          {/* Ornamental Divider (Left) */}
                          <div className="flex items-center justify-start gap-2 mt-1.5 opacity-60 pl-1">
                            <span className="text-gold-500 text-[0.55rem]">◆</span>
                            <div className="h-px w-12 bg-gradient-to-r from-gold-500 to-transparent" />
                          </div>
                        </div>

                        {/* Message (Body) - Left Aligned with Internal Scroll */}
                        <div className="relative z-10 flex-1 overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-gold-400/30 scrollbar-track-transparent mt-1">
                          <p className="font-serif text-wine/85 leading-relaxed text-left break-words whitespace-pre-wrap" style={{ fontSize: "0.95rem" }}>
                            “{w.message}”
                          </p>
                        </div>

                        {/* Bottom Decorative Quote (Left) */}
                        <span className="absolute bottom-0 left-3 font-serif text-6xl text-gold-500/10 leading-none select-none pointer-events-none rotate-180">
                          ”
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ============ Footer ============ */
function Footer() {
  return (
    <footer className="py-16 px-5 text-center border-t border-gold-400/20 relative overflow-hidden" style={{ background: "linear-gradient(180deg, #1A0710 0%, #0A0308 100%)" }}>
      
      <Medallion text="الْحَمْدُ لِلَّهِ" theme="dark" position="tl" size="sm" />
      <Medallion text="رَبِّ الْعَالَمِينَ" theme="dark" position="br" size="sm" />
      
      <div className="max-w-2xl mx-auto relative z-10">
        <p className="font-serif italic gold-text" style={{ fontSize: "clamp(2rem, 6vw, 2.8rem)" }}>{config.couple.order}</p>
        <div className="gold-rule my-6"><span className="dot" /></div>
        <p className="font-sans uppercase text-gold-400" style={{ fontSize: "0.62rem", letterSpacing: "0.42em" }}>{config.wedding.displayDateShort}</p>
        <p className="font-serif italic text-champagne-300/65 mt-8 leading-relaxed" style={{ fontSize: "clamp(0.95rem, 2.3vw, 1.08rem)" }}>{config.footer.thanks}</p>
        <p className="font-arabic text-gold-300/70 mt-8" style={{ fontSize: "clamp(0.9rem, 2.4vw, 1.1rem)" }}>بَارَكَ اللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ</p>
      </div>
    </footer>
  );
}

/* ============ Page ============ */
export default function HomePage() {
  const [envelopeDone, setEnvelopeDone] = useState(false);
  const handleDone = useCallback(() => setEnvelopeDone(true), []);

  // Auto-scroll effect (8-second pause on interaction)
  useEffect(() => {
    if (!envelopeDone) return;

    const originalScrollBehavior = document.documentElement.style.scrollBehavior;
    document.documentElement.style.scrollBehavior = "auto";

    let scrollPos = window.scrollY;
    let requestRef = 0;
    let lastTime = performance.now();
    let isInteracting = false;
    let resumeTimeout: ReturnType<typeof setTimeout>;
    
    const SPEED = 0.04;

    const animate = (time: number) => {
      if (!isInteracting) {
        const delta = time - lastTime;
        scrollPos += SPEED * delta;

        const max = document.documentElement.scrollHeight - window.innerHeight;
        
        if (scrollPos >= max) {
          window.scrollTo(0, max);
          return; 
        }

        window.scrollTo(0, scrollPos);
      } else {
        scrollPos = window.scrollY;
      }
      lastTime = time;
      requestRef = requestAnimationFrame(animate);
    };

    requestRef = requestAnimationFrame(animate);

    // CHANGED: Added 'e: Event' to check what was clicked
    const handleInteraction = (e: Event) => {
      // If the user clicked the music button, do NOT pause the auto-scroll!
      if (e.target instanceof Element && e.target.closest('.audio-btn')) {
        return; 
      }

      isInteracting = true;
      clearTimeout(resumeTimeout);
      resumeTimeout = setTimeout(() => {
        isInteracting = false;
        lastTime = performance.now();
      }, 8000);
    };

    window.addEventListener("wheel", handleInteraction, { passive: true });
    window.addEventListener("touchmove", handleInteraction, { passive: true });
    window.addEventListener("keydown", handleInteraction);
    window.addEventListener("mousedown", handleInteraction);

    return () => {
      cancelAnimationFrame(requestRef);
      window.removeEventListener("wheel", handleInteraction);
      window.removeEventListener("touchmove", handleInteraction);
      window.removeEventListener("keydown", handleInteraction);
      window.removeEventListener("mousedown", handleInteraction);
      clearTimeout(resumeTimeout);
      document.documentElement.style.scrollBehavior = originalScrollBehavior;
    };
  }, [envelopeDone]);

  return (
    <>
      {!envelopeDone && <EnvelopeIntro onComplete={handleDone} />}
      <main className={`transition-opacity duration-1000 ${envelopeDone ? "opacity-100" : "opacity-0 pointer-events-none select-none"}`} aria-hidden={!envelopeDone}>
        <HeroSection />
        <FamilySection />
        <CelebrationSection />
        <Countdown />
        <GuestbookSection />
        <Footer />
      </main>
      {envelopeDone && <AudioPlayer />}
    </>
  );
}