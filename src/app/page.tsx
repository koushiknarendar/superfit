"use client";
import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

/* ── tokens ── */
const t = {
  bg: "#0A0B0D", bg2: "#101216", surface: "#16181D", surface2: "#1E2128",
  line: "rgba(255,255,255,.08)", line2: "rgba(255,255,255,.14)",
  text: "#F4F6F8", text2: "#A3AAB5", text3: "#69707B",
  accent: "#C7FF3C", ink: "#0d1305", orange: "#FF6A3D", blue: "#3A82FF", green: "#18E39A",
};
const display: React.CSSProperties = {
  fontFamily: "var(--font-display), system-ui, sans-serif",
  fontWeight: 600, letterSpacing: "-.03em", lineHeight: .98,
};
const body: React.CSSProperties = {
  fontFamily: "var(--font-sans), system-ui, sans-serif",
};

/* ── nav ── */
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);
  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      transition: ".3s",
      background: scrolled ? "color-mix(in srgb, #0A0B0D 80%, transparent)" : "transparent",
      backdropFilter: scrolled ? "blur(16px)" : "none",
      WebkitBackdropFilter: scrolled ? "blur(16px)" : "none",
      borderBottom: scrolled ? `1px solid ${t.line}` : "none",
    }}>
      <div style={{ maxWidth: 1180, margin: "0 auto", padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 72 }}>
        <a href="#top" style={{ display: "flex", alignItems: "center", gap: 10, ...display, fontWeight: 700, fontSize: 21, textDecoration: "none", color: t.text }}>
          <span style={{ width: 30, height: 30, borderRadius: 9, background: t.accent, display: "grid", placeItems: "center", boxShadow: `0 6px 18px -6px ${t.accent}` }}>
            <svg width="17" height="17" viewBox="0 0 24 24" fill={t.ink}><path d="M13 3 5 13h5l-1 8 8-11h-5z"/></svg>
          </span>
          Superfit
        </a>
        <div style={{ display: "flex", alignItems: "center", gap: 34 }} className="nav-links-desktop">
          {[["#features","Features"],["#community","Community"],["#experts","Experts"]].map(([h,l]) => (
            <a key={l} href={h} style={{ ...body, fontWeight: 500, fontSize: 15, color: t.text2, textDecoration: "none" }}>{l}</a>
          ))}
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <Link href="/sign-in" style={{ display: "inline-flex", alignItems: "center", height: 46, padding: "0 20px", borderRadius: 999, background: "transparent", color: t.text2, ...body, fontWeight: 600, fontSize: 15, textDecoration: "none", border: `1px solid ${t.line2}` }}>
            Log in
          </Link>
          <Link href="/sign-up" style={{ display: "inline-flex", alignItems: "center", height: 46, padding: "0 22px", borderRadius: 999, background: t.accent, color: t.ink, ...body, fontWeight: 600, fontSize: 15, textDecoration: "none", boxShadow: `0 10px 30px -10px ${t.accent}` }}>
            Sign up free
          </Link>
        </div>
      </div>
    </nav>
  );
}

/* ── scroll reveal ── */
function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); io.disconnect(); } }, { threshold: .12 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return { ref, style: { opacity: visible ? 1 : 0, transform: visible ? "none" : "translateY(26px)", transition: "opacity .8s cubic-bezier(.2,.7,.2,1), transform .8s cubic-bezier(.2,.7,.2,1)" } as React.CSSProperties };
}

function Reveal({ children, delay = 0, style, className }: { children: React.ReactNode; delay?: number; style?: React.CSSProperties; className?: string }) {
  const { ref, style: rs } = useReveal();
  return <div ref={ref} className={className} style={{ ...rs, transitionDelay: `${delay}ms`, ...style }}>{children}</div>;
}

/* ── hero rings ── */
function HeroRings() {
  return (
    <div style={{ position: "relative", height: 560, display: "grid", placeItems: "center" }}>
      {/* float blobs */}
      <div style={{ position: "absolute", width: 56, height: 56, top: 46, right: 36, borderRadius: "32%", background: t.surface, border: `1px solid ${t.line2}` }} />
      <div style={{ position: "absolute", width: 34, height: 34, bottom: 84, left: 14, borderRadius: "32%", background: t.surface, border: `1px solid ${t.line2}` }} />
      <div style={{ position: "relative", width: 420, height: 420, display: "grid", placeItems: "center" }}>
        {/* conic glow */}
        <div style={{
          position: "absolute", inset: -30, borderRadius: "50%",
          background: `conic-gradient(from 0deg, transparent, color-mix(in srgb, ${t.accent} 24%, transparent), transparent 58%)`,
          filter: "blur(34px)", animation: "lnd-spin 16s linear infinite", zIndex: 0,
        }} />
        {/* rings SVG */}
        <svg viewBox="0 0 320 320" style={{ position: "relative", width: "100%", height: "100%", zIndex: 2, overflow: "visible" }}>
          <circle cx="160" cy="160" r="150" fill="none" stroke={t.line2} strokeWidth="2" strokeDasharray="2 9" opacity=".6" />
          <circle cx="160" cy="160" r="120" fill="none" stroke={t.accent} strokeWidth="14"
            strokeDasharray="754" strokeDashoffset="188" strokeLinecap="round"
            transform="rotate(-90 160 160)"
            style={{ animation: "lnd-draw1 1.5s cubic-bezier(.2,.7,.2,1) both", filter: `drop-shadow(0 0 10px color-mix(in srgb, ${t.accent} 55%, transparent))` }} />
          <circle cx="160" cy="160" r="96" fill="none" stroke={t.orange} strokeWidth="14"
            strokeDasharray="603" strokeDashoffset="229" strokeLinecap="round"
            transform="rotate(-90 160 160)"
            style={{ animation: "lnd-draw2 1.5s .15s cubic-bezier(.2,.7,.2,1) both" }} />
          <circle cx="160" cy="160" r="72" fill="none" stroke={t.blue} strokeWidth="14"
            strokeDasharray="452" strokeDashoffset="54" strokeLinecap="round"
            transform="rotate(-90 160 160)"
            style={{ animation: "lnd-draw3 1.5s .3s cubic-bezier(.2,.7,.2,1) both" }} />
        </svg>
        {/* orbit dot */}
        <div style={{ position: "absolute", inset: 0, zIndex: 3, animation: "lnd-spin 8s linear infinite" }}>
          <div style={{ position: "absolute", top: -6, left: "50%", width: 15, height: 15, marginLeft: -7.5, borderRadius: "50%", background: t.accent, boxShadow: `0 0 18px ${t.accent}` }} />
        </div>
        {/* center bolt */}
        <div style={{ position: "absolute", zIndex: 3, width: 118, height: 118, borderRadius: "50%", display: "grid", placeItems: "center", background: `radial-gradient(circle, color-mix(in srgb, ${t.accent} 24%, transparent), transparent 72%)` }}>
          <svg width="44" height="44" viewBox="0 0 24 24" fill={t.accent} style={{ animation: "lnd-beat 2.6s ease-in-out infinite", filter: `drop-shadow(0 0 16px color-mix(in srgb, ${t.accent} 65%, transparent))` }}>
            <path d="M13 3 5 13h5l-1 8 8-11h-5z"/>
          </svg>
        </div>
        {/* legend */}
        <div style={{ position: "absolute", bottom: 18, display: "flex", gap: 20, zIndex: 3 }}>
          {[["Move", t.accent],["Fuel", t.orange],["Rest", t.blue]].map(([l,c]) => (
            <span key={l} style={{ display: "inline-flex", alignItems: "center", gap: 7, fontSize: 13, fontWeight: 500, color: t.text2, ...body }}>
              <i style={{ display: "block", width: 9, height: 9, borderRadius: 3, background: c }} />{l}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── tick list ── */
function Ticks({ items }: { items: string[] }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 13 }}>
      {items.map((item, i) => (
        <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 12, ...body, fontWeight: 500, fontSize: 15.5 }}>
          <span style={{ width: 24, height: 24, borderRadius: 99, background: `color-mix(in srgb, ${t.accent} 18%, transparent)`, display: "grid", placeItems: "center", flexShrink: 0, marginTop: 1, fontSize: 13, color: t.accent }}>✓</span>
          {item}
        </div>
      ))}
    </div>
  );
}

/* ── phone image ── */
function PhoneImg({ src, alt, halo }: { src: string; alt: string; halo: string }) {
  return (
    <div style={{ display: "grid", placeItems: "center", position: "relative" }}>
      <div style={{ position: "absolute", width: 340, height: 340, borderRadius: "50%", background: halo, filter: "blur(50px)", zIndex: 0 }} />
      <div style={{ position: "relative", zIndex: 2 }}>
        <Image src={src} alt={alt} width={300} height={600} style={{ filter: "drop-shadow(0 40px 70px rgba(0,0,0,.6))", maxWidth: "100%" }} />
      </div>
    </div>
  );
}

/* ── eyebrow ── */
function Eyebrow({ children, color = t.accent }: { children: React.ReactNode; color?: string }) {
  return (
    <div style={{ display: "inline-flex", alignItems: "center", gap: 8, ...body, fontWeight: 600, fontSize: 12, letterSpacing: ".14em", textTransform: "uppercase", color: t.text3 }}>
      <span style={{ width: 7, height: 7, borderRadius: 99, background: color, boxShadow: `0 0 10px ${color}` }} />
      {children}
    </div>
  );
}

/* ── store badge ── */
function StoreBadge({ platform, dark }: { platform: "apple" | "google"; dark?: boolean }) {
  const bg = dark ? t.ink : t.surface;
  const border = dark ? t.ink : t.line2;
  const clr = dark ? "#fff" : t.text;
  return (
    <a href="#" style={{ display: "inline-flex", alignItems: "center", gap: 11, height: 56, padding: "0 20px", borderRadius: 14, background: bg, border: `1px solid ${border}`, textDecoration: "none", color: clr, transition: ".2s" }}>
      {platform === "apple"
        ? <svg width="24" height="24" viewBox="0 0 24 24" fill={clr}><path d="M16 12c0-2 1.6-3 1.7-3.1-1-1.4-2.4-1.6-3-1.6-1.3-.1-2.5.7-3.1.7-.6 0-1.7-.7-2.7-.7C7.5 7.4 6 8.5 6 11c0 1.6.6 3.3 1.4 4.4.7.9 1.4 2 2.5 2 1 0 1.4-.6 2.6-.6s1.5.6 2.6.6c1.1 0 1.8-1 2.5-2 .4-.6.7-1.2.9-1.6-1.7-.6-2-2-2-2.2zM13.5 6c.6-.7.9-1.6.8-2.5-.8 0-1.7.5-2.3 1.2-.5.6-.9 1.5-.8 2.4.9.1 1.7-.4 2.3-1.1z"/></svg>
        : <svg width="22" height="22" viewBox="0 0 24 24" fill={clr}><path d="M4 3.5 14.5 12 4 20.5c-.3-.2-.5-.5-.5-1V4.5c0-.5.2-.8.5-1zM16 10.4l2.8 1.6-2.8 1.6L13.2 12 16 10.4zM5.6 3 15 9l-2 1.4L5.6 3zm0 18L13 13.6 15 15 5.6 21z"/></svg>
      }
      <div>
        <small style={{ display: "block", fontSize: 10, color: dark ? "rgba(255,255,255,.6)" : t.text3, letterSpacing: ".04em", lineHeight: 1.1, whiteSpace: "nowrap" }}>
          {platform === "apple" ? "Download on the" : "GET IT ON"}
        </small>
        <b style={{ display: "block", fontSize: 16, fontWeight: 600, letterSpacing: "-.01em", lineHeight: 1.15, whiteSpace: "nowrap", ...body }}>
          {platform === "apple" ? "App Store" : "Google Play"}
        </b>
      </div>
    </a>
  );
}

/* ── main page ── */
export default function LandingPage() {
  return (
    <div style={{ background: t.bg, color: t.text, overflowX: "hidden", ...body }}>
      <style>{`
        @media(max-width:920px){
          .hero-grid{grid-template-columns:1fr!important}
          .hero-art{height:440px!important}
          .ring-stage-w{width:340px!important;height:340px!important}
          .feat-grid{grid-template-columns:1fr!important;gap:34px!important}
          .feat-grid-rev .copy-col{order:1!important}
          .feat-grid-rev .media-col{order:2!important}
          .mini-grid{grid-template-columns:1fr 1fr!important}
          .foot-grid{grid-template-columns:1fr 1fr!important}
          .nav-links-desktop{display:none!important}
          .expert-inner{grid-template-columns:1fr!important;gap:24px!important}
        }
        @media(max-width:520px){
          .mini-grid{grid-template-columns:1fr!important}
          .cta-box-h2{font-size:32px!important}
        }
        .nav-link-hover:hover{color:#F4F6F8!important}
        .store-hover:hover{background:#1E2128!important;transform:translateY(-2px)}
        .card-hover:hover{border-color:rgba(255,255,255,.14)!important}
      `}</style>

      <Nav />

      {/* HERO */}
      <header id="top" style={{ position: "relative", padding: "150px 0 60px", overflow: "hidden" }}>
        <div style={{ position: "absolute", width: 520, height: 520, background: `radial-gradient(circle,rgba(199,255,60,.20),transparent 65%)`, top: -120, right: -80, borderRadius: "50%", filter: "blur(40px)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", width: 420, height: 420, background: `radial-gradient(circle,rgba(58,130,255,.10),transparent 65%)`, bottom: -120, left: -120, borderRadius: "50%", filter: "blur(40px)", pointerEvents: "none" }} />
        <div className="hero-grid" style={{ maxWidth: 1180, margin: "0 auto", padding: "0 24px", display: "grid", gridTemplateColumns: "1.05fr .95fr", gap: 30, alignItems: "center", position: "relative", zIndex: 2 }}>
          <div>
            <Reveal>
              <Eyebrow>Fitness, personalised for you</Eyebrow>
            </Reveal>
            <Reveal delay={60}>
              <h1 style={{ ...display, fontSize: "clamp(46px,7.2vw,86px)", marginTop: 18, color: t.text }}>
                Train smarter.<br />Eat right.<br />
                <span style={{ fontWeight: 800, color: t.accent }}>Together.</span>
              </h1>
            </Reveal>
            <Reveal delay={120}>
              <p style={{ fontSize: "clamp(16px,1.7vw,20px)", color: t.text2, maxWidth: 480, margin: "24px 0 30px", fontWeight: 500, lineHeight: 1.5 }}>
                A fitness plan built around your body, your day and your goals with live coaching and a community that keeps you moving.
              </p>
            </Reveal>
            <Reveal delay={180}>
              <div id="download" style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
                <Link href="/sign-up" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", height: 56, padding: "0 28px", borderRadius: 999, background: t.accent, color: t.ink, ...body, fontWeight: 700, fontSize: 16, textDecoration: "none", boxShadow: `0 12px 32px -10px ${t.accent}` }}>
                  Start for free
                </Link>
                <Link href="/sign-in" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", height: 56, padding: "0 28px", borderRadius: 999, background: "transparent", color: t.text, ...body, fontWeight: 600, fontSize: 16, textDecoration: "none", border: `1px solid ${t.line2}` }}>
                  Log in
                </Link>
              </div>
              <p style={{ marginTop: 14, ...body, fontSize: 13, color: t.text3, fontWeight: 500 }}>Free forever. No credit card required.</p>
            </Reveal>
          </div>
          <Reveal delay={100}>
            <div className="hero-art" style={{ height: 560 }}>
              <HeroRings />
            </div>
          </Reveal>
        </div>
      </header>

      {/* FEATURES */}
      <section id="features" style={{ padding: "90px 0" }}>
        <div style={{ maxWidth: 1180, margin: "0 auto", padding: "0 24px" }}>
          <div className="feat-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 50, alignItems: "center" }}>
            <Reveal className="copy-col">
              <Eyebrow>Personalised</Eyebrow>
              <h2 style={{ ...display, fontSize: "clamp(30px,4.4vw,52px)", marginTop: 14, color: t.text }}>
                A plan that fits <span style={{ fontWeight: 800, color: t.accent }}>your</span> body, not someone else&apos;s
              </h2>
              <p style={{ color: t.text2, fontSize: 18, fontWeight: 500, margin: "18px 0 26px", maxWidth: 460, lineHeight: 1.55 }}>
                Tell us your metrics, goals and the equipment you actually own. Superfit builds a 12-week roadmap that adapts as you progress, and a real coach can tune it further.
              </p>
              <Ticks items={["Body-aware training load and nutrition targets", "Equipment-matched exercises, swapped on demand", "A visual roadmap to your goal, week by week"]} />
            </Reveal>
            <Reveal delay={80} className="media-col">
              <PhoneImg src="/landing/phone-home.png" alt="Personalised home dashboard" halo={`radial-gradient(circle,rgba(199,255,60,.20),transparent 70%)`} />
            </Reveal>
          </div>
        </div>
      </section>

      <section style={{ paddingBottom: 90 }}>
        <div style={{ maxWidth: 1180, margin: "0 auto", padding: "0 24px" }}>
          <div className="feat-grid feat-grid-rev" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 50, alignItems: "center" }}>
            <Reveal delay={80} className="copy-col" style={{ order: 2 }}>
              <Eyebrow color={t.green}>Nutrition</Eyebrow>
              <h2 style={{ ...display, fontSize: "clamp(30px,4.4vw,52px)", marginTop: 14, color: t.text }}>
                Know what to eat, every single day
              </h2>
              <p style={{ color: t.text2, fontSize: 18, fontWeight: 500, margin: "18px 0 26px", maxWidth: 460, lineHeight: 1.55 }}>
                Every day is different. Tell Superfit your mood and what&apos;s around you, and get meal suggestions that hit your macros, from a 4-minute breakfast to a post-workout bowl.
              </p>
              <Ticks items={["Mood and availability-aware suggestions", "Daily macro targets that match your training", "Swap any meal, regenerate in a tap"]} />
            </Reveal>
            <Reveal className="media-col" style={{ order: 1 }}>
              <PhoneImg src="/landing/phone-nutrition.png" alt="What to eat today" halo={`radial-gradient(circle,rgba(24,227,154,.18),transparent 70%)`} />
            </Reveal>
          </div>
        </div>
      </section>

      <section id="community" style={{ paddingBottom: 90 }}>
        <div style={{ maxWidth: 1180, margin: "0 auto", padding: "0 24px" }}>
          <div className="feat-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 50, alignItems: "center" }}>
            <Reveal className="copy-col">
              <Eyebrow color={t.orange}>Community</Eyebrow>
              <h2 style={{ ...display, fontSize: "clamp(30px,4.4vw,52px)", marginTop: 14, color: t.text }}>
                Your crew. Your competition.
              </h2>
              <p style={{ color: t.text2, fontSize: 18, fontWeight: 500, margin: "18px 0 26px", maxWidth: 460, lineHeight: 1.55 }}>
                Share every run, ride and lift with maps and stats. Give kudos, join clubs, and climb the leaderboards by steps, active minutes, streaks or XP, across the whole community.
              </p>
              <Ticks items={["Activity feed with routes, pace and kudos", "Leaderboards: steps, minutes, streaks, XP", "Clubs, challenges and group goals"]} />
            </Reveal>
            <Reveal delay={80} className="media-col">
              <PhoneImg src="/landing/phone-leaderboard.png" alt="Community leaderboard" halo={`radial-gradient(circle,rgba(255,106,61,.16),transparent 70%)`} />
            </Reveal>
          </div>
        </div>
      </section>

      <section style={{ paddingBottom: 90 }}>
        <div style={{ maxWidth: 1180, margin: "0 auto", padding: "0 24px" }}>
          <div className="feat-grid feat-grid-rev" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 50, alignItems: "center" }}>
            <Reveal delay={80} className="copy-col" style={{ order: 2 }}>
              <Eyebrow color={t.blue}>Train with me</Eyebrow>
              <h2 style={{ ...display, fontSize: "clamp(30px,4.4vw,52px)", marginTop: 14, color: t.text }}>
                Follow along, live
              </h2>
              <p style={{ color: t.text2, fontSize: 18, fontWeight: 500, margin: "18px 0 26px", maxWidth: 460, lineHeight: 1.55 }}>
                Real coaches, real-time cues. Move with them rep for rep in a full-screen follow-along built like the stories you already love, with live classes and on-demand sessions.
              </p>
              <Ticks items={["Guided countdowns and spoken coaching cues", "Live classes you join with thousands of others", "HIIT, strength, mobility, run and yoga"]} />
            </Reveal>
            <Reveal className="media-col" style={{ order: 1 }}>
              <PhoneImg src="/landing/phone-reel.png" alt="Train with me follow-along" halo={`radial-gradient(circle,rgba(58,130,255,.18),transparent 70%)`} />
            </Reveal>
          </div>
        </div>
      </section>

      {/* MINI FEATURES */}
      <section style={{ padding: "30px 0 100px" }}>
        <div style={{ maxWidth: 1180, margin: "0 auto", padding: "0 24px" }}>
          <Reveal style={{ display: "flex", justifyContent: "center" }}>
            <Eyebrow>Everything in one app</Eyebrow>
          </Reveal>
          <Reveal delay={60}>
            <h2 style={{ ...display, fontSize: "clamp(30px,4.4vw,52px)", textAlign: "center", margin: "14px 0 40px", color: t.text }}>
              Built for the whole journey
            </h2>
          </Reveal>
          <div className="mini-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16 }}>
            {[
              { color: t.accent, icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={t.accent} strokeWidth="1.8"><rect x="7" y="6" width="10" height="12" rx="3"/><path d="M9 6l.5-3h5l.5 3M9 18l.5 3h5l.5-3"/><circle cx="12" cy="12" r="2"/></svg>, title: "Wearable sync", desc: "Auto-track steps, heart rate and workouts from Apple Watch and Wear OS." },
              { color: t.blue,   icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={t.blue} strokeWidth="1.8"><path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/></svg>, title: "Smart reminders", desc: "Hydration and nutrition nudges timed to your day, never miss a glass." },
              { color: t.orange, icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={t.orange} strokeWidth="1.8"><path d="M3 9v6M6 7v10M18 7v10M21 9v6M6 12h12"/></svg>, title: "Exercise library", desc: "Learn the right way to move with form cues for every exercise." },
              { color: "#8A6BFF",icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#8A6BFF" strokeWidth="1.8"><path d="M4 19l6-11 3.5 6 2-3L21 19z"/></svg>, title: "Progress and logging", desc: "Log workouts, meals and water, watch your streak and PRs climb." },
            ].map((c, i) => (
              <Reveal key={i} delay={i * 70}>
                <div className="card-hover" style={{ background: t.surface, border: `1px solid ${t.line}`, borderRadius: 22, padding: 24, height: "100%", transition: ".2s" }}>
                  <div style={{ width: 46, height: 46, borderRadius: 13, background: `color-mix(in srgb, ${c.color} 18%, transparent)`, display: "grid", placeItems: "center", marginBottom: 16 }}>{c.icon}</div>
                  <h3 style={{ ...display, fontWeight: 600, fontSize: 19, letterSpacing: "-.02em", marginBottom: 7, color: t.text }}>{c.title}</h3>
                  <p style={{ color: t.text2, fontSize: 14, fontWeight: 500, lineHeight: 1.5 }}>{c.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERTS */}
      <section id="experts" style={{ padding: "90px 0" }}>
        <div style={{ maxWidth: 1180, margin: "0 auto", padding: "0 24px" }}>
          <Reveal style={{ display: "flex", justifyContent: "center" }}>
            <Eyebrow>Coaching</Eyebrow>
          </Reveal>
          <Reveal delay={60}>
            <h2 style={{ ...display, fontSize: "clamp(30px,4.4vw,52px)", textAlign: "center", margin: "14px 0 8px", color: t.text }}>
              Start free. Add an <span style={{ fontWeight: 800, color: t.accent }}>expert</span> when you&apos;re ready.
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p style={{ textAlign: "center", color: t.text2, maxWidth: 560, margin: "0 auto 36px", fontSize: 17, fontWeight: 500, lineHeight: 1.5 }}>
              The app is free to use. When you want it truly dialled in, get matched with a certified nutritionist and personal trainer who tailor everything around you.
            </p>
          </Reveal>
          <Reveal delay={160}>
            <div style={{ maxWidth: 760, margin: "0 auto", background: `linear-gradient(160deg, color-mix(in srgb, ${t.accent} 15%, ${t.surface}), ${t.surface} 72%)`, border: `1px solid color-mix(in srgb, ${t.accent} 30%, ${t.line})`, borderRadius: 26, padding: 36 }}>
              <div className="expert-inner" style={{ display: "grid", gridTemplateColumns: "1.25fr 1fr", gap: 34, alignItems: "center" }}>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 13, letterSpacing: ".1em", textTransform: "uppercase" as const, color: t.accent }}>With an expert</div>
                  <h3 style={{ ...display, fontWeight: 600, fontSize: 25, letterSpacing: "-.02em", margin: "8px 0 16px", color: t.text }}>A nutritionist and PT in your corner</h3>
                  <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 11 }}>
                    {["Plan personalised and reviewed with you", "Macro and meal coaching from a nutritionist", "Form reviews on your lifts", "Ongoing guidance as you progress"].map((item, i) => (
                      <li key={i} style={{ fontSize: 15, fontWeight: 500, display: "flex", gap: 9 }}>
                        <b style={{ color: t.accent, fontWeight: 800 }}>✓</b>{item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  <a href="#" style={{ display: "flex", alignItems: "center", justifyContent: "center", height: 56, padding: "0 28px", borderRadius: 999, background: t.accent, color: t.ink, ...body, fontWeight: 600, fontSize: 16, textDecoration: "none", boxShadow: `0 10px 30px -10px ${t.accent}` }}>
                    Consult an expert
                  </a>
                  <a href="#" style={{ display: "flex", alignItems: "center", justifyContent: "center", height: 56, padding: "0 28px", borderRadius: 999, background: t.surface, color: t.text, ...body, fontWeight: 600, fontSize: 16, textDecoration: "none", border: `1px solid ${t.line2}` }}>
                    Talk to a coach
                  </a>
                  <p style={{ color: t.text3, fontSize: 13, textAlign: "center", fontWeight: 500 }}>Free to start, add a coach anytime</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section style={{ padding: "30px 0 100px" }}>
        <div style={{ maxWidth: 1180, margin: "0 auto", padding: "0 24px" }}>
          <Reveal style={{ display: "flex", justifyContent: "center" }}>
            <Eyebrow>How it works</Eyebrow>
          </Reveal>
          <Reveal delay={60}>
            <h2 style={{ ...display, fontSize: "clamp(30px,4.4vw,52px)", textAlign: "center", margin: "14px 0 40px", color: t.text }}>
              Three steps to moving
            </h2>
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 18 }} className="q-grid">
            {[
              { n: "1", h: "Set your goals", p: "Tell us your body, your goals and the equipment you actually have." },
              { n: "2", h: "Get your plan",  p: "Receive a training plan and daily nutrition tuned to your day." },
              { n: "3", h: "Move and track", p: "Train, log your progress and watch your roadmap fill in." },
            ].map((s, i) => (
              <Reveal key={i} delay={i * 80}>
                <div style={{ background: t.surface, border: `1px solid ${t.line}`, borderRadius: 22, padding: 28 }}>
                  <div style={{ width: 40, height: 40, borderRadius: 12, background: `color-mix(in srgb, ${t.accent} 16%, transparent)`, color: t.accent, ...display, fontWeight: 800, fontSize: 18, display: "grid", placeItems: "center", marginBottom: 16 }}>{s.n}</div>
                  <h3 style={{ ...display, fontWeight: 600, fontSize: 20, letterSpacing: "-.02em", marginBottom: 7, color: t.text }}>{s.h}</h3>
                  <p style={{ color: t.text2, fontSize: 14.5, fontWeight: 500, lineHeight: 1.5 }}>{s.p}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "0 0 100px" }}>
        <div style={{ maxWidth: 1180, margin: "0 auto", padding: "0 24px" }}>
          <Reveal>
            <div style={{ position: "relative", overflow: "hidden", borderRadius: 34, background: "linear-gradient(135deg,#cfff48,#a6e62f)", padding: "64px 40px", textAlign: "center", color: t.ink }}>
              <div style={{ position: "absolute", width: 300, height: 300, top: -120, right: -60, borderRadius: "50%", background: "rgba(13,19,5,.07)" }} />
              <div style={{ position: "absolute", width: 220, height: 220, bottom: -110, left: -40, borderRadius: "50%", background: "rgba(13,19,5,.07)" }} />
              <h2 className="cta-box-h2" style={{ ...display, fontWeight: 600, fontSize: "clamp(32px,5vw,58px)", letterSpacing: "-.03em", lineHeight: 1, position: "relative" }}>
                Your strongest year<br />starts today.
              </h2>
              <p style={{ fontWeight: 500, fontSize: 18, margin: "16px 0 30px", opacity: .82, position: "relative" }}>
                Free to start. No equipment required.
              </p>
              <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap", position: "relative" }}>
                <Link href="/sign-up" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", height: 56, padding: "0 32px", borderRadius: 999, background: t.ink, color: "#fff", ...body, fontWeight: 700, fontSize: 16, textDecoration: "none" }}>
                  Start for free
                </Link>
                <Link href="/sign-in" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", height: 56, padding: "0 32px", borderRadius: 999, background: "rgba(13,19,5,.12)", color: t.ink, ...body, fontWeight: 600, fontSize: 16, textDecoration: "none", border: "1.5px solid rgba(13,19,5,.2)" }}>
                  Log in
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ borderTop: `1px solid ${t.line}`, padding: "56px 0 40px" }}>
        <div style={{ maxWidth: 1180, margin: "0 auto", padding: "0 24px" }}>
          <div className="foot-grid" style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr 1fr 1fr", gap: 30, marginBottom: 44 }}>
            <div>
              <a href="#top" style={{ display: "inline-flex", alignItems: "center", gap: 10, ...display, fontWeight: 700, fontSize: 21, textDecoration: "none", color: t.text, marginBottom: 14 }}>
                <span style={{ width: 30, height: 30, borderRadius: 9, background: t.accent, display: "grid", placeItems: "center", boxShadow: `0 6px 18px -6px ${t.accent}` }}>
                  <svg width="17" height="17" viewBox="0 0 24 24" fill={t.ink}><path d="M13 3 5 13h5l-1 8 8-11h-5z"/></svg>
                </span>
                Superfit
              </a>
              <p style={{ color: t.text3, fontSize: 14, maxWidth: 260, lineHeight: 1.5 }}>Your body. Your plan. Your people. Fitness, personalised built around your real life.</p>
            </div>
            {[
              { h: "Product",  links: [["#features","Features"],["#experts","Experts"],["#community","Community"],["#","Open the app"]] },
              { h: "Company",  links: [["#","About"],["#","Coaches"],["#","Careers"],["#","Press"]] },
              { h: "Support",  links: [["#","Help center"],["#","Privacy"],["#","Terms"],["#","Contact"]] },
            ].map(col => (
              <div key={col.h}>
                <h4 style={{ fontSize: 13, letterSpacing: ".08em", textTransform: "uppercase" as const, color: t.text3, marginBottom: 16 }}>{col.h}</h4>
                {col.links.map(([href, label]) => (
                  <a key={label} href={href} className="nav-link-hover" style={{ display: "block", color: t.text2, fontWeight: 500, fontSize: 14.5, marginBottom: 11, textDecoration: "none", transition: ".2s" }}>{label}</a>
                ))}
              </div>
            ))}
          </div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingTop: 26, borderTop: `1px solid ${t.line}`, color: t.text3, fontSize: 13.5, flexWrap: "wrap", gap: 14 }}>
            <span>2026 Superfit. All rights reserved.</span>
            <span>Made for people who move.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
