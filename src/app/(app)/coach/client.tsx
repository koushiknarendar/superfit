"use client";
import React, { useState } from "react";
import { Icon } from "@/components/sf/icon";
import { SFCard, SFButton, Segmented, SFLabel, Sheet, ProBadge } from "@/components/sf/ui";

interface WeekDay { day: string; exerciseCount: number; durationMinutes: number; }
interface Week { week: number; theme: string; sessions: WeekDay[]; }
interface Exercise { name: string; sets: number; reps: string; }
interface TodaySession { title: string; exercises: Exercise[]; }

interface Props {
  planTitle: string | null;
  weeks: Week[];
  todaySession: TodaySession | null;
}

const ALL_DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const TODAY_DAY = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][new Date().getDay()];

function PlanTab({ planTitle, weeks }: { planTitle: string | null; weeks: Week[] }) {
  const [expanded, setExpanded] = useState<number>(1);

  if (weeks.length === 0) {
    return (
      <SFCard>
        <div style={{ textAlign: "center", padding: "20px 0" }}>
          <Icon name="dumbbell" size={36} color="var(--text-3)" />
          <div style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 14, color: "var(--text-3)", marginTop: 12 }}>No plan yet. Complete onboarding to generate your plan.</div>
        </div>
      </SFCard>
    );
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      {planTitle && (
        <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 18, color: "var(--text)", marginBottom: 2 }}>{planTitle}</div>
      )}
      {weeks.map(w => {
        const isActive = w.week === 1;
        return (
          <SFCard key={w.week} pad={0} style={{ overflow: "hidden" }}>
            <button onClick={() => setExpanded(expanded === w.week ? 0 : w.week)} style={{ width: "100%", display: "flex", alignItems: "center", gap: 12, padding: "14px 14px", background: "none", border: "none", cursor: "pointer" }}>
              <div style={{ width: 36, height: 36, borderRadius: 12, background: isActive ? "color-mix(in srgb, var(--accent) 18%, transparent)" : "var(--surface-2)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                {isActive
                  ? <Icon name="bolt" size={18} color="var(--accent)" sw={2} />
                  : <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 14, color: "var(--text-3)" }}>{w.week}</span>}
              </div>
              <div style={{ flex: 1, textAlign: "left" }}>
                <div style={{ fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: 15, color: "var(--text)" }}>Week {w.week} — {w.theme}</div>
                {isActive && <div style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 12, color: "var(--accent)" }}>Current week</div>}
              </div>
              <Icon name={expanded === w.week ? "chevL" : "chevR"} size={18} color="var(--text-3)" style={{ transform: expanded === w.week ? "rotate(-90deg)" : "rotate(90deg)" }} />
            </button>
            {expanded === w.week && (
              <div style={{ borderTop: "1px solid var(--line)", padding: "12px 14px 14px", display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 6 }}>
                {ALL_DAYS.map((day, i) => {
                  const session = w.sessions.find(s => s.day === day);
                  const isToday = w.week === 1 && day === TODAY_DAY;
                  const isRest = !session;
                  return (
                    <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 5 }}>
                      <span style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 11, color: isToday ? "var(--accent)" : "var(--text-3)" }}>{day}</span>
                      <div style={{ width: 34, height: 34, borderRadius: 10, border: isToday ? "2px solid var(--accent)" : "1px solid var(--line)", background: isRest ? "var(--surface-2)" : "color-mix(in srgb, var(--accent) 14%, transparent)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        {isRest
                          ? <Icon name="sparkle" size={13} color="var(--text-3)" sw={1.8} />
                          : <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 13, color: "var(--accent)" }}>{session!.exerciseCount}</span>}
                      </div>
                      {!isRest && <span style={{ fontFamily: "var(--font-sans)", fontWeight: 500, fontSize: 10, color: "var(--text-3)" }}>{session!.durationMinutes}m</span>}
                    </div>
                  );
                })}
              </div>
            )}
          </SFCard>
        );
      })}
    </div>
  );
}

function LogTab({ todaySession }: { todaySession: TodaySession | null }) {
  const [done, setDone] = useState<Set<number>>(new Set());

  if (!todaySession) {
    return (
      <SFCard>
        <div style={{ textAlign: "center", padding: "20px 0" }}>
          <Icon name="sparkle" size={32} color="var(--text-3)" />
          <div style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 14, color: "var(--text-3)", marginTop: 12 }}>Rest day — no session today</div>
        </div>
      </SFCard>
    );
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <SFCard>
        <div style={{ fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: 14, color: "var(--text)", marginBottom: 12 }}>{todaySession.title}</div>
        {todaySession.exercises.map((e, i) => (
          <div key={i} onClick={() => setDone(s => { const n = new Set(s); n.has(i) ? n.delete(i) : n.add(i); return n; })}
            style={{ display: "flex", alignItems: "center", gap: 12, padding: "11px 0", borderBottom: i < todaySession.exercises.length - 1 ? "1px solid var(--line)" : "none", cursor: "pointer" }}>
            <div style={{ width: 28, height: 28, borderRadius: 9, background: done.has(i) ? "color-mix(in srgb, var(--accent) 18%, transparent)" : "var(--surface-2)", border: done.has(i) ? "1.5px solid var(--accent)" : "1px solid var(--line)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              {done.has(i) && <Icon name="check" size={14} color="var(--accent)" sw={2.8} />}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: 14, color: done.has(i) ? "var(--text-3)" : "var(--text)", textDecoration: done.has(i) ? "line-through" : "none" }}>{e.name}</div>
              <div style={{ fontFamily: "var(--font-sans)", fontWeight: 500, fontSize: 12, color: "var(--text-3)" }}>{e.sets} × {e.reps}</div>
            </div>
          </div>
        ))}
      </SFCard>
      <SFButton full size="lg" icon="check">Mark workout complete</SFButton>
    </div>
  );
}

function PaywallSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <Sheet open={open} onClose={onClose} title="">
      <div style={{ textAlign: "center", paddingBottom: 8 }}>
        <div style={{ width: 64, height: 64, borderRadius: 22, background: "color-mix(in srgb, var(--accent) 18%, transparent)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 14px" }}>
          <Icon name="crown" size={30} color="var(--accent)" sw={1.6} />
        </div>
        <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 26, color: "var(--text)", marginBottom: 8 }}>Go Pro to unlock</div>
        <div style={{ fontFamily: "var(--font-sans)", fontWeight: 500, fontSize: 14.5, color: "var(--text-2)", marginBottom: 24, lineHeight: 1.5 }}>Get personalized roadmaps, expert nutrition plans, and coaching from certified trainers.</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {["Expert-designed roadmap", "AI nutrition for your goals", "Live coaching sessions"].map((f, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 14px", borderRadius: 13, background: "var(--surface-2)" }}>
              <Icon name="check" size={17} color="var(--accent)" sw={2.8} />
              <span style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 14, color: "var(--text)" }}>{f}</span>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 20 }}>
          <SFButton full size="lg" icon="crown">Upgrade to Pro</SFButton>
          <button onClick={onClose} style={{ marginTop: 12, background: "none", border: "none", fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 14, color: "var(--text-3)", cursor: "pointer" }}>Maybe later</button>
        </div>
      </div>
    </Sheet>
  );
}

export default function CoachClient({ planTitle, weeks, todaySession }: Props) {
  const [tab, setTab] = useState("Plan");
  const [paywallOpen, setPaywallOpen] = useState(false);
  const TABS = ["Plan", "Roadmap", "Log"];

  return (
    <div>
      <div style={{ padding: "60px 18px 14px" }}>
        <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 28, letterSpacing: "-.03em", color: "var(--text)", marginBottom: 14 }}>Coach</div>
        <Segmented options={TABS} value={tab} onChange={t => {
          if (t === "Roadmap") { setPaywallOpen(true); return; }
          setTab(t);
        }} />
      </div>
      <div style={{ padding: "0 16px", paddingBottom: 16 }}>
        {tab === "Plan" && <PlanTab planTitle={planTitle} weeks={weeks} />}
        {tab === "Log"  && <LogTab todaySession={todaySession} />}
      </div>
      <PaywallSheet open={paywallOpen} onClose={() => setPaywallOpen(false)} />
    </div>
  );
}
