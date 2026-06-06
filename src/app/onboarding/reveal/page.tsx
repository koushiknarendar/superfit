"use client";
import Link from "next/link";
import { SFCard, SFLabel, ProBadge, SFButton } from "@/components/sf/ui";
import { Icon } from "@/components/sf/icon";

const WEEK = [
  { day: "Mon", title: "Lower Body + Core",      today: true  },
  { day: "Wed", title: "Push + Conditioning",    today: false },
  { day: "Fri", title: "Pull + Mobility",        today: false },
  { day: "Sun", title: "Active Recovery",        today: false },
];

export default function RevealPage() {
  return (
    <div style={{ minHeight: "100dvh", overflowY: "auto", background: "var(--bg)" }}>
      {/* header gradient */}
      <div style={{ padding: "70px 22px 20px", background: "linear-gradient(180deg, color-mix(in srgb, var(--accent) 14%, var(--bg)), var(--bg))" }}>
        <SFLabel style={{ color: "var(--accent)" }}>Your starter plan</SFLabel>
        <h1 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 34, letterSpacing: "-.03em", color: "var(--text)", margin: "8px 0 6px" }}>
          Lean &amp; Strong
        </h1>
        <p style={{ fontFamily: "var(--font-sans)", fontWeight: 500, fontSize: 15, color: "var(--text-2)", margin: 0 }}>
          4 workouts per week, tuned for your body and gear.
        </p>
      </div>

      <div style={{ padding: "0 16px 36px", display: "flex", flexDirection: "column", gap: 12 }}>
        {/* stat strip */}
        <SFCard pad={0} style={{ overflow: "hidden" }}>
          <div style={{ display: "flex" }}>
            {[["4/wk", "Workouts"], ["12 wk", "Duration"], ["42 min", "Avg session"]].map(([v, l], i) => (
              <div key={i} style={{ flex: 1, padding: "16px 14px", borderRight: i < 2 ? "1px solid var(--line)" : "none" }}>
                <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 22, color: "var(--text)" }}>{v}</div>
                <div style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 12, color: "var(--text-3)", marginTop: 2 }}>{l}</div>
              </div>
            ))}
          </div>
        </SFCard>

        {/* this week */}
        <SFCard>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
            <span style={{ fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: 15, color: "var(--text)" }}>This week</span>
            <span style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 13, color: "var(--text-3)" }}>4 sessions</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {WEEK.map((w, i) => (
              <div key={i} style={{
                display: "flex", alignItems: "center", gap: 12, padding: "10px 12px", borderRadius: 14,
                background: w.today ? "color-mix(in srgb, var(--accent) 12%, transparent)" : "var(--surface-2)",
                border: "1px solid var(--line)",
              }}>
                <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 13, color: w.today ? "var(--accent)" : "var(--text-3)", width: 30 }}>{w.day}</span>
                <span style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 14, color: "var(--text)", flex: 1 }}>{w.title}</span>
                {w.today && <span style={{ fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: 11, color: "var(--accent)" }}>TODAY</span>}
              </div>
            ))}
          </div>
        </SFCard>

        {/* expert upsell */}
        <SFCard glow style={{ background: "linear-gradient(135deg, color-mix(in srgb, var(--accent) 20%, var(--surface)), var(--surface) 70%)", border: "1px solid color-mix(in srgb, var(--accent) 35%, var(--line))" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
            <ProBadge />
            <span style={{ fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: 13, color: "var(--text-2)" }}>Unlock with a coach</span>
          </div>
          <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 19, color: "var(--text)", lineHeight: 1.15, marginBottom: 8 }}>
            Want this dialled in by an expert?
          </div>
          <div style={{ fontFamily: "var(--font-sans)", fontWeight: 500, fontSize: 13.5, color: "var(--text-2)", lineHeight: 1.45, marginBottom: 16 }}>
            A nutritionist and PT will personalise your macros, swap exercises, and review your progress weekly.
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <button style={{ flex: 1, height: 44, borderRadius: 999, background: "var(--accent)", color: "var(--accent-ink)", fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: 14, border: "none", cursor: "pointer" }}>
              Consult an expert
            </button>
            <button style={{ flex: 1, height: 44, borderRadius: 999, background: "var(--surface-2)", color: "var(--text-2)", fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 14, border: "1px solid var(--line)", cursor: "pointer" }}>
              Maybe later
            </button>
          </div>
        </SFCard>

        {/* enter app */}
        <Link href="/dashboard" style={{ textDecoration: "none", marginTop: 4 }}>
          <SFButton full size="lg" iconR="arrowR">Enter Superfit</SFButton>
        </Link>
      </div>
    </div>
  );
}
