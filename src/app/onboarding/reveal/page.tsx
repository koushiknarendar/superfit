"use client";
import { useEffect, useState } from "react";
import { useAuth } from "@clerk/nextjs";
import { SFCard, SFLabel, ProBadge, SFButton } from "@/components/sf/ui";

interface PlanSummary {
  title: string;
  description: string;
  durationWeeks: number;
  sessionsPerWeek: number;
  avgSessionMinutes: number;
  week1: { day: string; title: string; focus: string }[];
}

const FALLBACK: PlanSummary = {
  title: "Lean & Strong",
  description: "4 workouts per week, tuned for your body and gear.",
  durationWeeks: 12,
  sessionsPerWeek: 4,
  avgSessionMinutes: 42,
  week1: [
    { day: "Mon", title: "Lower Body + Core",   focus: "legs, glutes, abs" },
    { day: "Wed", title: "Push + Conditioning", focus: "chest, shoulders, triceps" },
    { day: "Fri", title: "Pull + Mobility",     focus: "back, biceps, flexibility" },
    { day: "Sun", title: "Active Recovery",     focus: "light cardio, stretching" },
  ],
};

export default function RevealPage() {
  const { getToken } = useAuth();
  const [plan, setPlan] = useState<PlanSummary>(FALLBACK);

  useEffect(() => {
    const stored = localStorage.getItem("sf_plan");
    if (stored) {
      try {
        const p = JSON.parse(stored) as PlanSummary;
        if (p.title) setPlan(p);
      } catch { /* keep fallback */ }
    }
    // Force Clerk token refresh so proxy sees onboardingComplete = true
    getToken({ skipCache: true });
  }, []);

  async function enterApp() {
    try { await getToken({ skipCache: true }); } catch { /* proceed anyway */ }
    window.location.href = "/dashboard";
  }

  return (
    <div style={{ minHeight: "100dvh", overflowY: "auto", background: "var(--bg)" }}>
      {/* header gradient */}
      <div style={{ padding: "70px 22px 20px", background: "linear-gradient(180deg, color-mix(in srgb, var(--accent) 14%, var(--bg)), var(--bg))" }}>
        <SFLabel style={{ color: "var(--accent)" }}>Your AI plan is ready</SFLabel>
        <h1 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 34, letterSpacing: "-.03em", color: "var(--text)", margin: "8px 0 6px" }}>
          {plan.title}
        </h1>
        <p style={{ fontFamily: "var(--font-sans)", fontWeight: 500, fontSize: 15, color: "var(--text-2)", margin: 0 }}>
          {plan.description}
        </p>
      </div>

      <div style={{ padding: "0 16px 36px", display: "flex", flexDirection: "column", gap: 12 }}>
        {/* stat strip */}
        <SFCard pad={0} style={{ overflow: "hidden" }}>
          <div style={{ display: "flex" }}>
            {[
              [`${plan.sessionsPerWeek}/wk`, "Workouts"],
              [`${plan.durationWeeks} wk`, "Duration"],
              [`${plan.avgSessionMinutes} min`, "Avg session"],
            ].map(([v, l], i) => (
              <div key={i} style={{ flex: 1, padding: "16px 14px", borderRight: i < 2 ? "1px solid var(--line)" : "none" }}>
                <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 22, color: "var(--text)" }}>{v}</div>
                <div style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 12, color: "var(--text-3)", marginTop: 2 }}>{l}</div>
              </div>
            ))}
          </div>
        </SFCard>

        {/* week 1 schedule */}
        <SFCard>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
            <span style={{ fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: 15, color: "var(--text)" }}>Week 1 schedule</span>
            <span style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 13, color: "var(--text-3)" }}>{plan.week1.length} sessions</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {plan.week1.map((w, i) => (
              <div key={i} style={{
                display: "flex", alignItems: "center", gap: 12, padding: "10px 12px", borderRadius: 14,
                background: i === 0 ? "color-mix(in srgb, var(--accent) 12%, transparent)" : "var(--surface-2)",
                border: "1px solid var(--line)",
              }}>
                <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 13, color: i === 0 ? "var(--accent)" : "var(--text-3)", width: 30 }}>{w.day}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 14, color: "var(--text)" }}>{w.title}</div>
                  <div style={{ fontFamily: "var(--font-sans)", fontWeight: 500, fontSize: 12, color: "var(--text-3)", marginTop: 1 }}>{w.focus}</div>
                </div>
                {i === 0 && <span style={{ fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: 11, color: "var(--accent)" }}>FIRST</span>}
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
            <button onClick={() => enterApp()} style={{ flex: 1, height: 44, borderRadius: 999, background: "var(--surface-2)", color: "var(--text-2)", fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 14, border: "1px solid var(--line)", cursor: "pointer" }}>
              Maybe later
            </button>
          </div>
        </SFCard>

        {/* enter app */}
        <SFButton full size="lg" iconR="arrowR" onClick={enterApp} style={{ marginTop: 4 }}>Enter Superfit</SFButton>
      </div>
    </div>
  );
}
