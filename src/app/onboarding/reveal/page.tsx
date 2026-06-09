"use client";
import { useEffect, useState } from "react";
import { useAuth } from "@clerk/nextjs";
import { SFCard, SFLabel, SFButton } from "@/components/sf/ui";

interface Exercise {
  name: string;
  sets: number;
  reps: string;
  rest: string;
  notes?: string;
}

interface Session {
  day: string;
  title: string;
  durationMinutes: number;
  exercises: Exercise[];
}

interface Plan {
  title: string;
  description: string;
  durationWeeks: number;
  sessionsPerWeek: number;
  avgSessionMinutes: number;
  weeks: { week: number; theme?: string; sessions: Session[] }[];
}

const FALLBACK: Plan = {
  title: "Lean & Strong",
  description: "4 workouts per week, tuned for your body and gear.",
  durationWeeks: 12,
  sessionsPerWeek: 4,
  avgSessionMinutes: 42,
  weeks: [{
    week: 1,
    theme: "Foundation",
    sessions: [
      {
        day: "Mon", title: "Lower Body + Core", durationMinutes: 42,
        exercises: [
          { name: "Squats", sets: 3, reps: "8-12", rest: "60s" },
          { name: "Romanian Deadlift", sets: 3, reps: "10", rest: "60s" },
          { name: "Walking Lunges", sets: 3, reps: "12/leg", rest: "45s" },
          { name: "Plank", sets: 3, reps: "45s", rest: "30s" },
        ],
      },
      {
        day: "Wed", title: "Push + Conditioning", durationMinutes: 40,
        exercises: [
          { name: "Push-ups", sets: 3, reps: "10-15", rest: "60s" },
          { name: "Dumbbell Shoulder Press", sets: 3, reps: "10", rest: "60s" },
          { name: "Tricep Dips", sets: 3, reps: "12", rest: "45s" },
          { name: "Mountain Climbers", sets: 3, reps: "30s", rest: "30s" },
        ],
      },
      {
        day: "Fri", title: "Pull + Mobility", durationMinutes: 45,
        exercises: [
          { name: "Dumbbell Rows", sets: 3, reps: "10/side", rest: "60s" },
          { name: "Bicep Curls", sets: 3, reps: "12", rest: "45s" },
          { name: "Face Pulls", sets: 3, reps: "15", rest: "45s" },
          { name: "Cat-Cow Stretch", sets: 2, reps: "10", rest: "15s" },
        ],
      },
      {
        day: "Sun", title: "Active Recovery", durationMinutes: 30,
        exercises: [
          { name: "Light Walk", sets: 1, reps: "20 min", rest: "-" },
          { name: "Hip Flexor Stretch", sets: 2, reps: "60s/side", rest: "15s" },
          { name: "Thoracic Rotation", sets: 2, reps: "10/side", rest: "15s" },
        ],
      },
    ],
  }],
};

export default function RevealPage() {
  const { getToken } = useAuth();
  const [plan, setPlan] = useState<Plan>(FALLBACK);

  useEffect(() => {
    const stored = localStorage.getItem("sf_plan");
    if (stored) {
      try {
        const p = JSON.parse(stored) as Plan;
        if (p.title && p.weeks?.length) setPlan(p);
      } catch { /* keep fallback */ }
    }
    getToken({ skipCache: true });
  }, []);

  async function enterApp() {
    try { await getToken({ skipCache: true }); } catch { /* proceed */ }
    window.location.href = "/dashboard";
  }

  const week1 = plan.weeks?.[0];
  const sessions = week1?.sessions ?? [];

  return (
    <div style={{ minHeight: "100dvh", overflowY: "auto", background: "var(--bg)" }}>
      {/* Header gradient */}
      <div style={{
        padding: "70px 20px 22px",
        background: "linear-gradient(180deg, color-mix(in srgb, var(--accent) 14%, var(--bg)), var(--bg))",
      }}>
        <SFLabel style={{ color: "var(--accent)", marginBottom: 6 }}>Your AI plan is ready</SFLabel>
        <h1 style={{
          fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 34,
          letterSpacing: "-.03em", color: "var(--text)", margin: "0 0 8px",
        }}>
          {plan.title}
        </h1>
        <p style={{ fontFamily: "var(--font-sans)", fontWeight: 500, fontSize: 15, color: "var(--text-2)", margin: 0 }}>
          {plan.description}
        </p>
      </div>

      <div style={{ padding: "0 14px 40px", display: "flex", flexDirection: "column", gap: 12 }}>
        {/* Stats strip */}
        <SFCard pad={0} style={{ overflow: "hidden" }}>
          <div style={{ display: "flex" }}>
            {[
              [`${plan.sessionsPerWeek}/wk`, "Workouts"],
              [`${plan.durationWeeks} wk`, "Duration"],
              [`${plan.avgSessionMinutes} min`, "Per session"],
            ].map(([v, l], i) => (
              <div key={i} style={{
                flex: 1, padding: "14px",
                borderRight: i < 2 ? "1px solid var(--line)" : "none",
              }}>
                <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 20, color: "var(--text)" }}>{v}</div>
                <div style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 11.5, color: "var(--text-3)", marginTop: 2 }}>{l}</div>
              </div>
            ))}
          </div>
        </SFCard>

        {/* Week 1 label */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "4px 2px 0" }}>
          <span style={{ fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: 15.5, color: "var(--text)" }}>
            Week 1{week1?.theme ? ` — ${week1.theme}` : ""}
          </span>
          <span style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 13, color: "var(--text-3)" }}>
            {sessions.length} sessions
          </span>
        </div>

        {/* Session cards with exercises */}
        {sessions.map((session, si) => (
          <SFCard key={si} pad={0} style={{ overflow: "hidden" }}>
            {/* Session header */}
            <div style={{
              display: "flex", alignItems: "center", gap: 12, padding: "14px 16px",
              borderBottom: session.exercises.length > 0 ? "1px solid var(--line)" : "none",
              background: si === 0
                ? "color-mix(in srgb, var(--accent) 8%, var(--surface))"
                : "var(--surface)",
            }}>
              <div style={{
                width: 44, height: 44, borderRadius: 13, flexShrink: 0,
                background: si === 0 ? "var(--accent)" : "var(--surface-2)",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <span style={{
                  fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 12,
                  color: si === 0 ? "var(--accent-ink)" : "var(--text-2)",
                  letterSpacing: "0.03em",
                }}>
                  {session.day.toUpperCase()}
                </span>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: 15, color: "var(--text)" }}>
                  {session.title}
                </div>
                <div style={{ fontFamily: "var(--font-sans)", fontWeight: 500, fontSize: 12.5, color: "var(--text-3)", marginTop: 2 }}>
                  {session.exercises.length} exercises · {session.durationMinutes} min
                </div>
              </div>
              {si === 0 && (
                <span style={{
                  fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: 10.5, color: "var(--accent)",
                  background: "color-mix(in srgb, var(--accent) 14%, transparent)",
                  padding: "3px 9px", borderRadius: 99, letterSpacing: ".04em",
                }}>
                  FIRST
                </span>
              )}
            </div>

            {/* Exercises */}
            {session.exercises.map((ex, ei) => (
              <div key={ei} style={{
                display: "flex", alignItems: "center", gap: 10, padding: "11px 16px",
                borderBottom: ei < session.exercises.length - 1 ? "1px solid var(--line)" : "none",
              }}>
                <div style={{
                  width: 7, height: 7, borderRadius: 3,
                  background: "var(--accent)", opacity: 0.65, flexShrink: 0,
                }} />
                <div style={{
                  flex: 1, fontFamily: "var(--font-sans)", fontWeight: 600,
                  fontSize: 14, color: "var(--text)",
                }}>
                  {ex.name}
                </div>
                <div style={{ display: "flex", gap: 7, alignItems: "center", flexShrink: 0 }}>
                  <span style={{
                    fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 13.5, color: "var(--text)",
                  }}>
                    {ex.sets}×{ex.reps}
                  </span>
                  <span style={{
                    fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 11, color: "var(--text-3)",
                    background: "var(--surface-2)", padding: "2px 7px", borderRadius: 6,
                  }}>
                    {ex.rest}
                  </span>
                </div>
              </div>
            ))}
          </SFCard>
        ))}

        <SFButton full size="lg" iconR="arrowR" onClick={enterApp} style={{ marginTop: 4 }}>
          Start my plan
        </SFButton>
      </div>
    </div>
  );
}
