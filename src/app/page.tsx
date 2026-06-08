"use client";
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";

/* ── tokens (white design) ── */
const t = {
  bg: "#FFFFFF", bg2: "#F4F5F1", ink: "#0B0C0E", ink2: "#54595F", ink3: "#8B9098",
  inkBg: "#0A0B0D",
  accent: "#BBF246", accentDeep: "#A6E62F", accentInk: "#10150A",
  line: "rgba(10,11,13,.09)", line2: "rgba(10,11,13,.16)",
  orange: "#FF6A3D", blue: "#3A82FF", green: "#18C98A", violet: "#8A6BFF",
};
const D: React.CSSProperties = { fontFamily: "var(--font-display)", fontWeight: 600, letterSpacing: "-.035em", lineHeight: .96 };
const B: React.CSSProperties = { fontFamily: "var(--font-sans)" };
const WRAP: React.CSSProperties = { maxWidth: 1200, margin: "0 auto", padding: "0 28px" };

/* ── reveal ── */
function Reveal({ children, style, delay = 0 }: { children: React.ReactNode; style?: React.CSSProperties; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    el.style.opacity = "0"; el.style.transform = "translateY(22px)";
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.style.opacity = "1"; el.style.transform = "none"; io.disconnect(); }
    }, { threshold: .1 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} style={{ transition: `opacity .75s ${delay}ms, transform .75s ${delay}ms cubic-bezier(.2,.7,.2,1)`, ...style }}>{children}</div>;
}

/* ── nav ── */
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);
  return (
    <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, transition: ".3s", background: scrolled ? `color-mix(in srgb, ${t.bg} 82%, transparent)` : "transparent", backdropFilter: scrolled ? "blur(18px)" : "none", WebkitBackdropFilter: scrolled ? "blur(18px)" : "none", borderBottom: scrolled ? `1px solid ${t.line}` : "none" }}>
      <div style={{ ...WRAP, display: "flex", alignItems: "center", justifyContent: "space-between", height: 76 }}>
        <a href="#top" style={{ display: "flex", alignItems: "center", gap: 11, ...D, fontWeight: 700, fontSize: 22, textDecoration: "none", color: t.ink }}>
          <span style={{ width: 32, height: 32, borderRadius: 10, background: t.ink, display: "grid", placeItems: "center" }}>
            <svg width="17" height="17" viewBox="0 0 24 24" fill={t.accent}><path d="M13 3 5 13h5l-1 8 8-11h-5z"/></svg>
          </span>
          Superfit
        </a>
        <div style={{ display: "flex", alignItems: "center", gap: 36 }} className="nav-links-desktop">
          {[["#pillars","The app"],["#experts","Coaching"],["#how","How it works"]].map(([h,l]) => (
            <a key={l} href={h} style={{ ...B, fontWeight: 600, fontSize: 15, color: t.ink2, textDecoration: "none" }}>{l}</a>
          ))}
        </div>
        <Link href="/sign-in" style={{ display: "inline-flex", alignItems: "center", gap: 8, height: 48, padding: "0 24px", borderRadius: 999, background: t.ink, color: "#fff", ...B, fontWeight: 700, fontSize: 15, textDecoration: "none" }}>
          Try Superfit
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.4"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
        </Link>
      </div>
    </nav>
  );
}

/* ── hero art: activity rings ── */
function RingsArt() {
  return (
    <div style={{ position: "relative", height: 600, display: "grid", placeItems: "center" }}>
      <div style={{ position: "absolute", width: 480, height: 520, borderRadius: "46% 54% 52% 48%/48% 46% 54% 52%", background: `radial-gradient(circle at 40% 35%, color-mix(in srgb, ${t.accent} 60%, transparent), transparent 66%)`, filter: "blur(8px)", opacity: .85 }} />
      <svg width="300" height="300" viewBox="0 0 300 300" style={{ position: "relative", zIndex: 2 }}>
        {[80,100,120,140,160,180].map((r,i) => <circle key={i} cx="150" cy="150" r={r} fill="none" stroke={t.ink} strokeWidth=".7" opacity=".07"/>)}
        <circle cx="150" cy="150" r="118" fill="none" stroke={t.ink} strokeWidth="22" strokeLinecap="round" pathLength="100" strokeDasharray="72 28" transform="rotate(-90 150 150)" style={{ animation: "lnd-draw1 1.6s .1s cubic-bezier(.4,0,.2,1) both" }}/>
        <circle cx="150" cy="150" r="86" fill="none" stroke={t.accentDeep} strokeWidth="22" strokeLinecap="round" pathLength="100" strokeDasharray="84 16" transform="rotate(-90 150 150)" style={{ animation: "lnd-draw2 1.6s .3s cubic-bezier(.4,0,.2,1) both" }}/>
        <circle cx="150" cy="150" r="54" fill="none" stroke={t.orange} strokeWidth="22" strokeLinecap="round" pathLength="100" strokeDasharray="62 38" transform="rotate(-90 150 150)" style={{ animation: "lnd-draw3 1.6s .5s cubic-bezier(.4,0,.2,1) both" }}/>
        <circle r="9" fill={t.ink} style={{ offsetPath: "path('M150 32 a118 118 0 1 1 -.001 0')", offsetDistance: "72%", animation: "lnd-spin 8s linear infinite" } as React.CSSProperties}/>
        <g style={{ animation: "lnd-beat 2.4s ease-in-out infinite" }}>
          <circle cx="150" cy="150" r="22" fill={t.ink} opacity=".06"/>
          <path d="M154 138l-8 14h6l-1 10 9-14h-6l2-10z" fill={t.ink}/>
        </g>
        {([["Move",t.ink,184],["Fuel",t.accentDeep,200],["Rest",t.orange,216]] as [string,string,number][]).map(([l,c,y]) => (
          <g key={l}><circle cx="84" cy={y} r="5" fill={c}/><text x="96" y={y+4.5} fontFamily="var(--font-sans)" fontSize="13" fontWeight="600" fill={t.ink3}>{l}</text></g>
        ))}
      </svg>
      {/* floating chip 1 */}
      <div style={{ position: "absolute", top: 64, left: -26, zIndex: 4, background: "#fff", border: `1px solid ${t.line}`, borderRadius: 16, padding: "13px 16px", boxShadow: "0 22px 44px -18px rgba(10,11,13,.34)", display: "flex", alignItems: "center", gap: 12, animation: "floaty 5s ease-in-out infinite" }}>
        <span style={{ width: 38, height: 38, borderRadius: 11, background: `color-mix(in srgb, ${t.accent} 30%, #fff)`, display: "grid", placeItems: "center" }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={t.accentInk} strokeWidth="2"><path d="M4 19l5-9 3 5 2-3 6 7"/></svg>
        </span>
        <div>
          <div style={{ ...D, fontWeight: 800, fontSize: 16, lineHeight: 1 }}>Plan ready</div>
          <div style={{ ...B, fontSize: 11, color: t.ink3, fontWeight: 700, textTransform: "uppercase", letterSpacing: ".05em", marginTop: 3 }}>Tuned to you</div>
        </div>
      </div>
      {/* floating chip 2 */}
      <div style={{ position: "absolute", bottom: 54, right: -30, zIndex: 4, background: "#fff", border: `1px solid ${t.line}`, borderRadius: 16, padding: "13px 16px", boxShadow: "0 22px 44px -18px rgba(10,11,13,.34)", display: "flex", alignItems: "center", gap: 12, animation: "floaty 5.5s ease-in-out infinite .3s" }}>
        <span style={{ width: 38, height: 38, borderRadius: 11, background: `color-mix(in srgb, ${t.blue} 16%, #fff)`, display: "grid", placeItems: "center" }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={t.blue} strokeWidth="2"><circle cx="12" cy="8" r="4"/><path d="M5 21a7 7 0 0 1 14 0"/></svg>
        </span>
        <div>
          <div style={{ ...D, fontWeight: 800, fontSize: 16, lineHeight: 1 }}>Coach matched</div>
          <div style={{ ...B, fontSize: 11, color: t.ink3, fontWeight: 700, textTransform: "uppercase", letterSpacing: ".05em", marginTop: 3 }}>Says hi 👋</div>
        </div>
      </div>
    </div>
  );
}

function ChkIcon({ color }: { color: string }) {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.6" style={{ flexShrink: 0, marginTop: 2 }}><path d="M4 12l5 5L20 6"/></svg>;
}
function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ display: "inline-flex", alignItems: "center", gap: 9, ...B, fontWeight: 700, fontSize: 11.5, letterSpacing: ".18em", textTransform: "uppercase", color: t.ink3, marginBottom: 14 }}>
      <span style={{ width: 7, height: 7, borderRadius: 99, background: t.accentDeep }}/>{children}
    </div>
  );
}

/* ── page ── */
export default function LandingPage() {
  return (
    <div style={{ background: t.bg, color: t.ink, overflowX: "hidden" }}>
      <style>{`
        @keyframes floaty{0%,100%{transform:translateY(0)}50%{transform:translateY(-12px)}}
        @keyframes lnd-spin{to{transform:rotate(360deg)}}
        @keyframes lnd-beat{0%,100%{transform:scale(1)}50%{transform:scale(1.09)}}
        @keyframes lnd-draw1{from{stroke-dashoffset:754}to{stroke-dashoffset:186}}
        @keyframes lnd-draw2{from{stroke-dashoffset:603}to{stroke-dashoffset:96}}
        @keyframes lnd-draw3{from{stroke-dashoffset:452}to{stroke-dashoffset:172}}
        .nav-links-desktop{display:flex}
        @media(max-width:768px){.nav-links-desktop{display:none!important}.hero-two-col{grid-template-columns:1fr!important}.three-col{grid-template-columns:1fr!important}.two-col{grid-template-columns:1fr!important}.spot-two-col{grid-template-columns:1fr!important}.foot-grid{grid-template-columns:1fr 1fr!important}}
        @media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
      `}</style>

      <Nav/>

      {/* HERO */}
      <header id="top" style={{ padding: "148px 0 56px" }}>
        <div style={{ ...WRAP, display: "grid", gridTemplateColumns: "1.02fr .98fr", gap: 48, alignItems: "center" }} className="hero-two-col">
          <div>
            <Reveal><Eyebrow>Train · Fuel · Recover</Eyebrow></Reveal>
            <Reveal delay={60}><h1 style={{ ...D, fontWeight: 600, fontSize: "clamp(50px,7.6vw,94px)", letterSpacing: "-.045em", marginTop: 4, marginBottom: 0 }}>Train like<br/>you mean it.</h1></Reveal>
            <Reveal delay={120}><p style={{ ...B, fontSize: "clamp(16px,1.55vw,19px)", color: t.ink2, maxWidth: 460, margin: "26px 0 34px", fontWeight: 500, lineHeight: 1.5 }}>A performance system that adapts to your body, fuels every session, and puts a real coach and nutritionist in your corner whenever you want one.</p></Reveal>
            <Reveal delay={160}>
              <div style={{ display: "flex", gap: 13, flexWrap: "wrap", alignItems: "center" }}>
                <Link href="/sign-up" style={{ display: "inline-flex", alignItems: "center", gap: 9, height: 58, padding: "0 32px", borderRadius: 999, background: t.ink, color: "#fff", ...B, fontWeight: 700, fontSize: 16.5, textDecoration: "none" }}>
                  Try Superfit
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.4"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
                </Link>
                <a href="#experts" style={{ display: "inline-flex", alignItems: "center", height: 58, padding: "0 32px", borderRadius: 999, border: `1.5px solid ${t.line2}`, color: t.ink, ...B, fontWeight: 700, fontSize: 16.5, textDecoration: "none" }}>Meet the experts</a>
              </div>
            </Reveal>
            <Reveal delay={200}>
              <div style={{ display: "flex", alignItems: "center", gap: 13, marginTop: 30 }}>
                <div style={{ display: "flex" }}>
                  {([["#FF6A3D","SC"],["#3A82FF","MK"],["#18C98A","RJ"]] as [string,string][]).map(([bg,init]) => (
                    <span key={init} style={{ width: 38, height: 38, borderRadius: 99, border: `2.5px solid ${t.bg}`, marginLeft: -12, display: "grid", placeItems: "center", background: bg, ...B, fontWeight: 700, fontSize: 12, color: "#fff" }}>{init}</span>
                  ))}
                </div>
                <div style={{ ...B, fontSize: 14, color: t.ink2, fontWeight: 600, maxWidth: 220, lineHeight: 1.35 }}>Get matched with <strong style={{ color: t.ink }}>certified coaches &amp; nutritionists</strong></div>
              </div>
            </Reveal>
          </div>
          <Reveal delay={80}><RingsArt/></Reveal>
        </div>
      </header>

      {/* PILLARS */}
      <section id="pillars" style={{ padding: "40px 0 30px" }}>
        <div style={WRAP}>
          <Reveal style={{ maxWidth: 680, marginBottom: 44 }}>
            <Eyebrow>The whole system</Eyebrow>
            <h2 style={{ ...D, fontWeight: 600, fontSize: "clamp(32px,4.6vw,54px)" }}>Everything you need to keep moving — in one place.</h2>
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20 }} className="three-col">
            {[
              { delay: 0, icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={t.ink} strokeWidth="1.8"><path d="M4 17l5-9 3.5 6 2-3L20 17"/></svg>, bg: `color-mix(in srgb,${t.accent} 24%,#fff)`, title: "Adaptive training", desc: "A 12-week roadmap built around your body, goals and the gear you actually own — recalibrated after every session.", items: ["Body-aware load & recovery","Swap any exercise on demand"] },
              { delay: 80, icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0F9E6C" strokeWidth="1.8"><path d="M12 2C8 2 5 5 5 9c0 5 7 13 7 13s7-8 7-13c0-4-3-7-7-7z"/></svg>, bg: `color-mix(in srgb,${t.green} 18%,#fff)`, title: "Daily nutrition", desc: "Tell Superfit how you feel and what's in your kitchen — get meals that hit your macros, from a four-minute breakfast to a recovery bowl.", items: ["Macros matched to your training","Regenerate any meal in a tap"] },
              { delay: 160, icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#E0552B" strokeWidth="1.8"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>, bg: `color-mix(in srgb,${t.orange} 18%,#fff)`, title: "Community", desc: "Share every run, ride and lift to a feed with routes and splits. Trade kudos, join clubs and climb the boards.", items: ["Feed with routes & kudos","Clubs, challenges & group goals"] },
            ].map(p => (
              <Reveal key={p.title} delay={p.delay} style={{ background: "#fff", border: `1px solid ${t.line}`, borderRadius: 24, padding: 32 }}>
                <div style={{ width: 52, height: 52, borderRadius: 14, background: p.bg, display: "grid", placeItems: "center", marginBottom: 22 }}>{p.icon}</div>
                <h3 style={{ ...D, fontWeight: 600, fontSize: 23, marginBottom: 10 }}>{p.title}</h3>
                <p style={{ ...B, color: t.ink2, fontSize: 15, fontWeight: 500, marginBottom: 18, lineHeight: 1.5 }}>{p.desc}</p>
                <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 9 }}>
                  {p.items.map(i => <li key={i} style={{ display: "flex", alignItems: "flex-start", gap: 10, ...B, fontWeight: 600, fontSize: 14 }}><ChkIcon color={t.ink}/>{i}</li>)}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SPOTLIGHT */}
      <section style={{ padding: "50px 0" }}>
        <div style={WRAP}>
          <Reveal style={{ background: t.inkBg, color: "#fff", borderRadius: 36, overflow: "hidden" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40, alignItems: "center" }} className="spot-two-col">
              <div style={{ padding: "72px 16px 72px 64px" }}>
                <div style={{ display: "inline-flex", alignItems: "center", gap: 9, ...B, fontWeight: 700, fontSize: 11.5, letterSpacing: ".18em", textTransform: "uppercase", color: "rgba(255,255,255,.55)", marginBottom: 16 }}>
                  <span style={{ width: 7, height: 7, borderRadius: 99, background: t.blue }}/>Train with me
                </div>
                <h2 style={{ ...D, fontWeight: 600, fontSize: "clamp(32px,4.6vw,54px)", color: "#fff" }}>Real coaches.<br/>Live cues.<br/>Rep for rep.</h2>
                <p style={{ ...B, color: "rgba(255,255,255,.66)", fontSize: 18, fontWeight: 500, margin: "20px 0 28px", lineHeight: 1.5 }}>Move alongside a coach in a full-screen follow-along — live classes you join with others, plus on-demand sessions for any time of day.</p>
                <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                  {["Guided countdowns & spoken coaching cues","Live classes with the whole community","HIIT, strength, mobility, run & yoga"].map(tick => (
                    <div key={tick} style={{ display: "flex", alignItems: "flex-start", gap: 13, ...B, fontWeight: 600, fontSize: 15.5, color: "#fff" }}>
                      <span style={{ width: 25, height: 25, borderRadius: 99, background: t.accent, color: t.accentInk, display: "grid", placeItems: "center", flexShrink: 0, marginTop: 1, fontSize: 13, fontWeight: 800 }}>✓</span>{tick}
                    </div>
                  ))}
                </div>
              </div>
              <div style={{ position: "relative", display: "grid", placeItems: "center", padding: "50px 56px", minHeight: 520 }}>
                <div style={{ position: "absolute", width: 380, height: 380, borderRadius: "50%", background: `radial-gradient(circle, color-mix(in srgb, ${t.blue} 40%, transparent), transparent 66%)`, filter: "blur(20px)" }}/>
                <svg viewBox="0 0 380 460" style={{ position: "relative", zIndex: 2, width: "100%", maxWidth: 340, borderRadius: 26, boxShadow: "0 40px 80px -28px rgba(0,0,0,.6)" }}>
                  <rect width="380" height="460" fill="#16181D" rx="26"/>
                  <g stroke="#fff" opacity=".06" strokeWidth="1"><path d="M0 100H380M0 180H380M0 260H380M0 340H380M70 0V460M150 0V460M230 0V460M310 0V460"/></g>
                  <path d="M70 380C60 300 150 300 150 230C150 160 250 180 250 120C250 90 300 80 320 110" fill="none" stroke={t.accent} strokeWidth="8" strokeLinecap="round"/>
                  <circle cx="70" cy="380" r="12" fill="#16181D" stroke={t.accent} strokeWidth="6"/>
                  <circle cx="70" cy="380" r="5" fill={t.accent}/>
                  <path d="M320 88a18 18 0 0 1 18 18c0 13-18 30-18 30s-18-17-18-30a18 18 0 0 1 18-18z" fill={t.orange}/>
                  <circle cx="320" cy="106" r="6" fill="#16181D"/>
                  <rect x="20" y="20" width="130" height="44" rx="13" fill="rgba(255,255,255,.07)"/>
                  <text x="36" y="38" fontFamily="var(--font-sans)" fontSize="10" fontWeight="700" fill="rgba(255,255,255,.5)" letterSpacing=".1em">PACE</text>
                  <text x="36" y="55" fontFamily="var(--font-display)" fontSize="15" fontWeight="700" fill="#fff">4:52 /km</text>
                  <rect x="230" y="20" width="130" height="44" rx="13" fill="rgba(255,255,255,.07)"/>
                  <text x="246" y="38" fontFamily="var(--font-sans)" fontSize="10" fontWeight="700" fill="rgba(255,255,255,.5)" letterSpacing=".1em">DISTANCE</text>
                  <text x="246" y="55" fontFamily="var(--font-display)" fontSize="15" fontWeight="700" fill="#fff">8.4 km</text>
                </svg>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* EXPERTS */}
      <section id="experts" style={{ padding: "96px 0" }}>
        <div style={WRAP}>
          <div style={{ textAlign: "center", maxWidth: 640, margin: "0 auto 52px" }}>
            <Reveal>
              <Eyebrow>In your corner</Eyebrow>
              <h2 style={{ ...D, fontWeight: 600, fontSize: "clamp(32px,4.6vw,54px)", marginBottom: 18 }}>Connect with a real coach &amp; nutritionist.</h2>
              <p style={{ ...B, color: t.ink2, fontSize: 18, fontWeight: 500, lineHeight: 1.5 }}>The app does the day-to-day. When you want it truly dialled in, get matched with certified experts who tailor everything around you.</p>
            </Reveal>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 22 }} className="two-col">
            {[
              { delay: 0, role: "Personal trainer", name: "Maya Kessler", cred: "NASM-CPT · 9 yrs · Strength & conditioning", quote: "We'll build the plan together, then I'll tune the load and review your form every week. You'll never wonder if you're doing too much — or too little.", items: ["Plan personalised & reviewed with you","Weekly form reviews on your lifts","Message anytime, adjust as you go"], cta: "Get matched with a coach", ic: "#3A82FF", avatarBg: "linear-gradient(180deg,#E6EEFF,#CFE0FF)" },
              { delay: 80, role: "Nutritionist", name: "Rafael Jordan", cred: "RD · 11 yrs · Sports nutrition", quote: "Hard day, rest day, race week — your fuel should change with it. I'll set your targets and coach the meals so recovery is never the thing holding you back.", items: ["Macro & meal coaching, tailored to you","Guidance for training vs. rest days","Plans that fit how you actually eat"], cta: "Get matched with a nutritionist", ic: "#0F9E6C", avatarBg: "linear-gradient(180deg,#DEF6EA,#C3EFD7)" },
            ].map(ex => (
              <Reveal key={ex.name} delay={ex.delay} style={{ background: "#fff", border: `1.5px solid ${t.line}`, borderRadius: 28, padding: 34, overflow: "hidden" }}>
                <div style={{ ...B, fontSize: 12, fontWeight: 700, letterSpacing: ".12em", textTransform: "uppercase", color: t.ink3 }}>{ex.role}</div>
                <div style={{ display: "flex", alignItems: "center", gap: 16, margin: "20px 0 22px" }}>
                  <div style={{ width: 64, height: 64, borderRadius: "50%", background: ex.avatarBg, display: "grid", placeItems: "center", flexShrink: 0, boxShadow: "0 8px 20px -8px rgba(10,11,13,.35)", overflow: "hidden" }}>
                    <svg viewBox="0 0 64 64" width="64" height="64"><circle cx="32" cy="26" r="12" fill={ex.ic}/><path d="M11 60C11 46 21 41 32 41C43 41 53 46 53 60Z" fill={ex.ic}/></svg>
                  </div>
                  <div>
                    <h3 style={{ ...D, fontWeight: 600, fontSize: 21 }}>{ex.name}</h3>
                    <div style={{ ...B, color: t.ink2, fontSize: 13.5, fontWeight: 600, marginTop: 3 }}><span style={{ color: t.accentDeep }}>✓ Certified</span> · {ex.cred}</div>
                  </div>
                </div>
                <p style={{ ...B, color: t.ink, fontSize: 16, fontWeight: 500, lineHeight: 1.5, borderLeft: `2px solid ${t.accent}`, paddingLeft: 16, marginBottom: 22 }}>"{ex.quote}"</p>
                <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 11, marginBottom: 26 }}>
                  {ex.items.map(i => <li key={i} style={{ display: "flex", alignItems: "flex-start", gap: 11, ...B, fontSize: 14.5, fontWeight: 600 }}><ChkIcon color={ex.ic}/>{i}</li>)}
                </ul>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 14, flexWrap: "wrap", paddingTop: 22, borderTop: `1px solid ${t.line}` }}>
                  <Link href="/sign-up" style={{ display: "inline-flex", alignItems: "center", height: 48, padding: "0 24px", borderRadius: 999, background: t.ink, color: "#fff", ...B, fontWeight: 700, fontSize: 15, textDecoration: "none" }}>{ex.cta}</Link>
                  <span style={{ ...B, fontSize: 13, color: t.ink3, fontWeight: 600 }}>Chat in-app · video sessions</span>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={120} style={{ marginTop: 24, background: t.bg2, borderRadius: 24, padding: "30px 34px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 24, flexWrap: "wrap" }}>
            <div>
              <div style={{ ...D, fontWeight: 600, fontSize: 22 }}>Free to start. Add an expert when you're ready.</div>
              <div style={{ ...B, color: t.ink2, fontSize: 15, fontWeight: 500, marginTop: 5, maxWidth: 520 }}>Answer a few questions and we'll match you with experts who fit your goals, schedule and the way you like to train.</div>
            </div>
            <Link href="/sign-up" style={{ display: "inline-flex", alignItems: "center", height: 58, padding: "0 32px", borderRadius: 999, background: t.accent, color: t.accentInk, ...B, fontWeight: 700, fontSize: 16.5, textDecoration: "none", whiteSpace: "nowrap" }}>Try Superfit</Link>
          </Reveal>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how" style={{ padding: "30px 0 96px" }}>
        <div style={WRAP}>
          <Reveal>
            <Eyebrow>How it works</Eyebrow>
            <h2 style={{ ...D, fontWeight: 600, fontSize: "clamp(32px,4.6vw,54px)", maxWidth: 600 }}>From first click to first session in minutes.</h2>
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20, marginTop: 44 }} className="three-col">
            {[
              { n:"1", title:"Set your goals", desc:"Tell us your body, your goals and the equipment you actually have on hand.", delay:0 },
              { n:"2", title:"Get your plan", desc:"Receive a training roadmap and daily nutrition tuned to how you feel that day.", delay:80 },
              { n:"3", title:"Add an expert", desc:"Want it dialled in? Get matched with a coach and nutritionist who stay with you.", delay:160 },
            ].map(s => (
              <Reveal key={s.n} delay={s.delay}>
                <div style={{ width: 46, height: 46, borderRadius: 13, background: t.accent, color: t.accentInk, ...D, fontWeight: 800, fontSize: 19, display: "grid", placeItems: "center", marginBottom: 20 }}>{s.n}</div>
                <h3 style={{ ...D, fontWeight: 600, fontSize: 22, marginBottom: 9 }}>{s.title}</h3>
                <p style={{ ...B, color: t.ink2, fontSize: 15, fontWeight: 500, lineHeight: 1.5 }}>{s.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section style={{ padding: "0 0 96px" }}>
        <div style={WRAP}>
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 30, marginBottom: 42, flexWrap: "wrap" }}>
            <Reveal>
              <Eyebrow>In their words</Eyebrow>
              <h2 style={{ ...D, fontWeight: 600, fontSize: "clamp(32px,4.6vw,54px)" }}>People who stopped<br/>guessing.</h2>
            </Reveal>
            <Reveal style={{ maxWidth: 300, ...B, color: t.ink2, fontWeight: 500, fontSize: 16 }}>Runners, lifters and weekend movers — all chasing the same thing.</Reveal>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20 }} className="three-col">
            {[
              { feature: true, text: "Having a nutritionist actually message me on a hard week changed everything. The plan backs off when I'm wrecked instead of burying me — that's the part I never got right alone.", name: "Priya N.", sub: "Half-marathon · London", initials: "PN", color: t.orange, delay: 0 },
              { feature: false, text: "My coach reviews my squat video every week and tweaks the load. It feels like having a PT in my pocket without the gym price tag.", name: "Dan O.", sub: "Strength · Lagos", initials: "DO", color: t.blue, delay: 80 },
              { feature: false, text: "Finally something that tells me what to eat on a training day vs. a rest day. My recovery is night and day, and I didn't have to figure it out myself.", name: "Aria V.", sub: "Triathlon · Austin", initials: "AV", color: t.green, delay: 160 },
            ].map(q => (
              <Reveal key={q.name} delay={q.delay} style={{ background: q.feature ? t.inkBg : "#fff", border: `1px solid ${q.feature ? t.inkBg : t.line}`, borderRadius: 24, padding: 30, display: "flex", flexDirection: "column", gap: 20 }}>
                <div style={{ ...B, fontSize: 14, color: q.feature ? t.accent : t.accentDeep, letterSpacing: 1 }}>★★★★★</div>
                <p style={{ ...B, fontSize: 17, fontWeight: 500, lineHeight: 1.5, letterSpacing: "-.01em", color: q.feature ? "#fff" : t.ink }}>{q.text}</p>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: "auto" }}>
                  <span style={{ width: 44, height: 44, borderRadius: 99, background: q.color, display: "grid", placeItems: "center", ...B, fontWeight: 700, fontSize: 15, color: "#fff", flexShrink: 0 }}>{q.initials}</span>
                  <div>
                    <div style={{ ...B, fontWeight: 700, fontSize: 15, color: q.feature ? "#fff" : t.ink }}>{q.name}</div>
                    <div style={{ ...B, fontSize: 12.5, fontWeight: 600, color: q.feature ? "rgba(255,255,255,.5)" : t.ink3 }}>{q.sub}</div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "0 0 100px" }}>
        <div style={WRAP}>
          <Reveal style={{ position: "relative", overflow: "hidden", borderRadius: 36, background: t.accent, padding: "80px 40px", textAlign: "center", color: t.accentInk }}>
            <div style={{ position: "absolute", width: 320, height: 320, borderRadius: "50%", background: "rgba(16,21,10,.06)", top: -130, right: -60 }}/>
            <div style={{ position: "absolute", width: 240, height: 240, borderRadius: "50%", background: "rgba(16,21,10,.06)", bottom: -120, left: -50 }}/>
            <h2 style={{ ...D, fontWeight: 600, fontSize: "clamp(36px,5.4vw,66px)", letterSpacing: "-.04em", position: "relative" }}>Your strongest<br/>year starts today.</h2>
            <p style={{ ...B, fontWeight: 600, fontSize: 18, margin: "18px 0 34px", opacity: .72, position: "relative" }}>Free to start. No equipment required.</p>
            <div style={{ display: "flex", gap: 13, justifyContent: "center", position: "relative" }}>
              <Link href="/sign-up" style={{ display: "inline-flex", alignItems: "center", gap: 9, height: 58, padding: "0 34px", borderRadius: 999, background: t.ink, color: "#fff", ...B, fontWeight: 700, fontSize: 16.5, textDecoration: "none" }}>
                Try Superfit
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.4"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ padding: "64px 0 44px", borderTop: `1px solid ${t.line}` }}>
        <div style={WRAP}>
          <div style={{ display: "grid", gridTemplateColumns: "1.7fr 1fr 1fr 1fr", gap: 30, marginBottom: 48 }} className="foot-grid">
            <div>
              <a href="#top" style={{ display: "inline-flex", alignItems: "center", gap: 11, ...D, fontWeight: 700, fontSize: 22, textDecoration: "none", color: t.ink, marginBottom: 16 }}>
                <span style={{ width: 32, height: 32, borderRadius: 10, background: t.ink, display: "grid", placeItems: "center" }}>
                  <svg width="17" height="17" viewBox="0 0 24 24" fill={t.accent}><path d="M13 3 5 13h5l-1 8 8-11h-5z"/></svg>
                </span>
                Superfit
              </a>
              <p style={{ ...B, color: t.ink3, fontSize: 14, maxWidth: 260, fontWeight: 500, lineHeight: 1.5 }}>Your body. Your plan. Your people. Personalised fitness, built around your real life.</p>
            </div>
            <div>
              <h4 style={{ ...B, fontSize: 12.5, letterSpacing: ".1em", textTransform: "uppercase", color: t.ink3, marginBottom: 18 }}>Product</h4>
              {[["#pillars","The app"],["#experts","Coaching"],["#how","How it works"],["/sign-up","Try Superfit"]].map(([h,l]) => (
                <a key={l} href={h} style={{ display: "block", ...B, color: t.ink2, fontWeight: 600, fontSize: 14.5, marginBottom: 12, textDecoration: "none" }}>{l}</a>
              ))}
            </div>
            <div>
              <h4 style={{ ...B, fontSize: 12.5, letterSpacing: ".1em", textTransform: "uppercase", color: t.ink3, marginBottom: 18 }}>Company</h4>
              {["About","Coaches","Careers","Press"].map(l => <a key={l} href="#" style={{ display: "block", ...B, color: t.ink2, fontWeight: 600, fontSize: 14.5, marginBottom: 12, textDecoration: "none" }}>{l}</a>)}
            </div>
            <div>
              <h4 style={{ ...B, fontSize: 12.5, letterSpacing: ".1em", textTransform: "uppercase", color: t.ink3, marginBottom: 18 }}>Support</h4>
              {["Help center","Privacy","Terms","Contact"].map(l => <a key={l} href="#" style={{ display: "block", ...B, color: t.ink2, fontWeight: 600, fontSize: 14.5, marginBottom: 12, textDecoration: "none" }}>{l}</a>)}
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingTop: 28, borderTop: `1px solid ${t.line}`, ...B, color: t.ink3, fontSize: 13.5, fontWeight: 600, flexWrap: "wrap", gap: 14 }}>
            <span>© 2026 Superfit. All rights reserved.</span>
            <span>Made for people who move.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
