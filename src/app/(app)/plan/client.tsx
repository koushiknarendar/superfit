"use client";
import { useState } from "react";
import { SFCard } from "@/components/sf/ui";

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

interface Week {
  week: number;
  theme?: string;
  sessions: Session[];
}

interface Props {
  title: string;
  description: string;
  sessionsPerWeek: number;
  durationWeeks: number;
  avgSessionMinutes: number;
  weeks: Week[];
}

export default function PlanClient({ title, description, sessionsPerWeek, durationWeeks, avgSessionMinutes, weeks }: Props) {
  const [activeWeek, setActiveWeek] = useState(0);

  const week = weeks[activeWeek];
  const workoutSessions = week?.sessions.filter(s => s.exercises.length > 0) ?? [];
  const restDays = week?.sessions.filter(s => s.exercises.length === 0) ?? [];

  return (
    <div style={{ paddingBottom: 32 }}>
      {/* Header */}
      <div style={{
        padding: "60px 18px 20px",
        background: "linear-gradient(180deg, color-mix(in srgb, var(--accent) 10%, var(--bg)), var(--bg))",
      }}>
        <div style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 13, color: "var(--accent)", marginBottom: 6, textTransform: "uppercase", letterSpacing: ".06em" }}>
          My Plan
        </div>
        <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 28, letterSpacing: "-.03em", color: "var(--text)", marginBottom: 4 }}>
          {title}
        </div>
        <div style={{ fontFamily: "var(--font-sans)", fontWeight: 500, fontSize: 14, color: "var(--text-2)" }}>
          {description}
        </div>
      </div>

      <div style={{ padding: "0 14px", display: "flex", flexDirection: "column", gap: 14 }}>
        {/* Stats */}
        <SFCard pad={0} style={{ overflow: "hidden" }}>
          <div style={{ display: "flex" }}>
            {[
              [`${sessionsPerWeek}/wk`, "Workouts"],
              [`${durationWeeks} wk`, "Duration"],
              [`${avgSessionMinutes} min`, "Per session"],
            ].map(([v, l], i) => (
              <div key={i} style={{
                flex: 1, padding: "14px",
                borderRight: i < 2 ? "1px solid var(--line)" : "none",
              }}>
                <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 19, color: "var(--text)" }}>{v}</div>
                <div style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 11.5, color: "var(--text-3)", marginTop: 2 }}>{l}</div>
              </div>
            ))}
          </div>
        </SFCard>

        {/* Week selector */}
        <div style={{ display: "flex", gap: 8, overflowX: "auto", paddingBottom: 2 }}>
          {weeks.map((w, i) => (
            <button
              key={i}
              onClick={() => setActiveWeek(i)}
              style={{
                flexShrink: 0, height: 36, padding: "0 16px", borderRadius: 999, cursor: "pointer",
                fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: 13,
                background: activeWeek === i ? "var(--accent)" : "var(--surface)",
                color: activeWeek === i ? "var(--accent-ink)" : "var(--text-2)",
                border: activeWeek === i ? "none" : "1px solid var(--line)",
                transition: "all .15s",
              }}
            >
              Week {w.week}{w.theme ? ` · ${w.theme}` : ""}
            </button>
          ))}
        </div>

        {/* Sessions for selected week */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: 15, color: "var(--text)" }}>
            {week?.theme ? `${week.theme}` : `Week ${(week?.week ?? 1)} sessions`}
          </span>
          <span style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 13, color: "var(--text-3)" }}>
            {workoutSessions.length} workouts
            {restDays.length > 0 ? ` · ${restDays.length} rest` : ""}
          </span>
        </div>

        {week?.sessions.map((session, si) => {
          const isRest = session.exercises.length === 0;
          return (
            <SFCard key={si} pad={0} style={{ overflow: "hidden" }}>
              {/* Session header */}
              <div style={{
                display: "flex", alignItems: "center", gap: 12, padding: "14px 16px",
                borderBottom: !isRest ? "1px solid var(--line)" : "none",
                background: "var(--surface)",
              }}>
                <div style={{
                  width: 44, height: 44, borderRadius: 13, flexShrink: 0,
                  background: isRest ? "var(--surface-2)" : "color-mix(in srgb, var(--accent) 18%, var(--surface-2))",
                  border: isRest ? "none" : "1px solid color-mix(in srgb, var(--accent) 30%, transparent)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  <span style={{
                    fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 12,
                    color: isRest ? "var(--text-3)" : "var(--accent)",
                    letterSpacing: "0.03em",
                  }}>
                    {session.day.toUpperCase()}
                  </span>
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: 15, color: isRest ? "var(--text-2)" : "var(--text)" }}>
                    {session.title}
                  </div>
                  {!isRest && (
                    <div style={{ fontFamily: "var(--font-sans)", fontWeight: 500, fontSize: 12.5, color: "var(--text-3)", marginTop: 2 }}>
                      {session.exercises.length} exercises · {session.durationMinutes} min
                    </div>
                  )}
                </div>
                {isRest && (
                  <span style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 12, color: "var(--text-3)" }}>
                    Rest
                  </span>
                )}
              </div>

              {/* Exercise rows */}
              {session.exercises.map((ex, ei) => (
                <div key={ei} style={{
                  display: "flex", alignItems: "center", gap: 10, padding: "12px 16px",
                  borderBottom: ei < session.exercises.length - 1 ? "1px solid var(--line)" : "none",
                }}>
                  <div style={{
                    width: 28, height: 28, borderRadius: 9, flexShrink: 0,
                    background: "var(--surface-2)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: 11, color: "var(--text-3)",
                  }}>
                    {ei + 1}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 14, color: "var(--text)" }}>
                      {ex.name}
                    </div>
                    {ex.notes && (
                      <div style={{ fontFamily: "var(--font-sans)", fontWeight: 500, fontSize: 11.5, color: "var(--text-3)", marginTop: 2 }}>
                        {ex.notes}
                      </div>
                    )}
                  </div>
                  <div style={{ display: "flex", gap: 6, alignItems: "center", flexShrink: 0 }}>
                    <span style={{
                      fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 14, color: "var(--text)",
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
          );
        })}
      </div>
    </div>
  );
}
