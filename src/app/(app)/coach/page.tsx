"use client";
import React, { useState } from "react";
import { Icon } from "@/components/sf/icon";
import { SFCard, SFAvatar, Chip, SFButton, Segmented, SFLabel, Sheet, ProBadge } from "@/components/sf/ui";

const PLAN_WEEKS = [
  { week: 1, label: "Foundation", done: true, days: [
    { day: "Mon", ex: 5, dur: 35, done: true },
    { day: "Tue", ex: 0, dur: 0, done: true, rest: true },
    { day: "Wed", ex: 6, dur: 42, done: true },
    { day: "Thu", ex: 4, dur: 28, done: true },
    { day: "Fri", ex: 7, dur: 50, done: true },
    { day: "Sat", ex: 0, dur: 0, done: true, rest: true },
    { day: "Sun", ex: 4, dur: 32, done: true },
  ]},
  { week: 2, label: "Build", done: true, days: [
    { day: "Mon", ex: 6, dur: 40, done: true },
    { day: "Tue", ex: 5, dur: 38, done: true },
    { day: "Wed", ex: 0, dur: 0, done: true, rest: true },
    { day: "Thu", ex: 7, dur: 52, done: true },
    { day: "Fri", ex: 6, dur: 44, done: true },
    { day: "Sat", ex: 5, dur: 36, done: true },
    { day: "Sun", ex: 0, dur: 0, done: true, rest: true },
  ]},
  { week: 3, label: "Intensity", active: true, days: [
    { day: "Mon", ex: 6, dur: 42, done: true },
    { day: "Tue", ex: 7, dur: 47, done: true },
    { day: "Wed", ex: 0, dur: 0, done: false, rest: true },
    { day: "Thu", ex: 6, dur: 42, done: false, today: true },
    { day: "Fri", ex: 7, dur: 52, done: false },
    { day: "Sat", ex: 5, dur: 36, done: false },
    { day: "Sun", ex: 0, dur: 0, done: false, rest: true },
  ]},
  { week: 4, label: "Peak", days: [
    { day: "Mon", ex: 8, dur: 55 }, { day: "Tue", ex: 7, dur: 48 }, { day: "Wed", ex: 0, dur: 0, rest: true },
    { day: "Thu", ex: 8, dur: 55 }, { day: "Fri", ex: 7, dur: 48 }, { day: "Sat", ex: 6, dur: 42 }, { day: "Sun", ex: 0, dur: 0, rest: true },
  ]},
];

const MEALS = [
  { time: "Breakfast", name: "Oat & Banana Smoothie Bowl", kcal: 420, p: 22, c: 58, f: 12, mood: "energized" },
  { time: "Lunch",     name: "Grilled Chicken Rice Bowl",  kcal: 610, p: 48, c: 64, f: 14, mood: "focused"  },
  { time: "Dinner",    name: "Salmon + Roasted Veggies",   kcal: 540, p: 42, c: 30, f: 22, mood: "calm"     },
  { time: "Snack",     name: "Greek Yogurt + Berries",     kcal: 180, p: 14, c: 22, f: 3,  mood: "hungry"   },
];

const LOG_EXERCISES = [
  { name: "Back Squat",   sets: 4, reps: "12", w: "60kg",  done: true },
  { name: "RDL",          sets: 3, reps: "10", w: "50kg",  done: true },
  { name: "Leg Press",    sets: 3, reps: "15", w: "100kg", done: false },
  { name: "Leg Curl",     sets: 3, reps: "12", w: "35kg",  done: false },
  { name: "Calf Raise",   sets: 4, reps: "20", w: "BW",    done: false },
  { name: "Plank",        sets: 3, reps: "45s", w: "–",    done: false },
];

function PlanTab() {
  const [expanded, setExpanded] = useState<number | null>(3);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      {PLAN_WEEKS.map(w => (
        <SFCard key={w.week} pad={0} style={{ overflow: "hidden" }}>
          <button onClick={() => setExpanded(expanded === w.week ? null : w.week)} style={{ width: "100%", display: "flex", alignItems: "center", gap: 12, padding: "14px 14px", background: "none", border: "none", cursor: "pointer" }}>
            <div style={{ width: 36, height: 36, borderRadius: 12, background: w.active ? "color-mix(in srgb, var(--accent) 18%, transparent)" : w.done ? "color-mix(in srgb, #18E39A 14%, transparent)" : "var(--surface-2)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              {w.done ? <Icon name="check" size={18} color="#18E39A" sw={2.8} /> : w.active ? <Icon name="bolt" size={18} color="var(--accent)" sw={2} /> : <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 14, color: "var(--text-3)" }}>{w.week}</span>}
            </div>
            <div style={{ flex: 1, textAlign: "left" }}>
              <div style={{ fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: 15, color: "var(--text)" }}>Week {w.week} — {w.label}</div>
              {w.active && <div style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 12, color: "var(--accent)" }}>In progress</div>}
            </div>
            <Icon name={expanded === w.week ? "chevL" : "chevR"} size={18} color="var(--text-3)" style={{ transform: expanded === w.week ? "rotate(-90deg)" : "rotate(90deg)" }} />
          </button>
          {expanded === w.week && (
            <div style={{ borderTop: "1px solid var(--line)", padding: "12px 14px 14px", display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 6 }}>
              {w.days.map((d: any, i: number) => (
                <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 5 }}>
                  <span style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 11, color: d.today ? "var(--accent)" : "var(--text-3)" }}>{d.day}</span>
                  <div style={{ width: 34, height: 34, borderRadius: 10, border: d.today ? "2px solid var(--accent)" : "1px solid var(--line)", background: d.done ? (d.rest ? "var(--surface-2)" : "color-mix(in srgb, var(--accent) 16%, transparent)") : "var(--surface-2)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    {d.rest ? <Icon name="sparkle" size={14} color="var(--text-3)" sw={1.8} /> : d.done ? <Icon name="check" size={14} color="var(--accent)" sw={2.8} /> : <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 13, color: "var(--text-3)" }}>{d.ex}</span>}
                  </div>
                  {!d.rest && <span style={{ fontFamily: "var(--font-sans)", fontWeight: 500, fontSize: 10, color: "var(--text-3)" }}>{d.dur}m</span>}
                </div>
              ))}
            </div>
          )}
        </SFCard>
      ))}
    </div>
  );
}

function EatTab() {
  const totalKcal = MEALS.reduce((a, m) => a + m.kcal, 0);
  const totalP    = MEALS.reduce((a, m) => a + m.p, 0);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <SFCard>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
          <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 20, color: "var(--text)" }}>{totalKcal} kcal</div>
          <span style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 13, color: "var(--text-3)" }}>of 1,900 target</span>
        </div>
        <div style={{ display: "flex", gap: 16 }}>
          {[["Protein", totalP, "g", "#FF6A3D"], ["Carbs", MEALS.reduce((a,m)=>a+m.c,0), "g", "#3A82FF"], ["Fat", MEALS.reduce((a,m)=>a+m.f,0), "g", "var(--accent)"]].map(([l,v,u,c],i) => (
            <div key={i} style={{ display: "flex", flexDirection: "column", gap: 3 }}>
              <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 18, color: c as string }}>{v as number}{u}</div>
              <div style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 12, color: "var(--text-3)" }}>{l as string}</div>
            </div>
          ))}
        </div>
      </SFCard>
      {MEALS.map(m => (
        <SFCard key={m.time}>
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
            <div style={{ flex: 1 }}>
              <SFLabel>{m.time}</SFLabel>
              <div style={{ fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: 15, color: "var(--text)", margin: "4px 0 2px" }}>{m.name}</div>
              <div style={{ fontFamily: "var(--font-sans)", fontWeight: 500, fontSize: 12.5, color: "var(--text-3)" }}>{m.kcal} kcal · {m.p}g protein</div>
            </div>
            <button style={{ width: 36, height: 36, borderRadius: 12, background: "var(--surface-2)", border: "1px solid var(--line)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Icon name="check" size={18} color="var(--text-3)" sw={2.4} />
            </button>
          </div>
        </SFCard>
      ))}
    </div>
  );
}

function LogTab() {
  const [done, setDone] = useState<Set<number>>(new Set(LOG_EXERCISES.flatMap((e,i) => e.done ? [i] : [])));
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <SFCard>
        <div style={{ fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: 14, color: "var(--text)", marginBottom: 12 }}>Lower Body + Core · Week 3 Day 4</div>
        {LOG_EXERCISES.map((e, i) => (
          <div key={i} onClick={() => setDone(s => { const n = new Set(s); n.has(i) ? n.delete(i) : n.add(i); return n; })} style={{ display: "flex", alignItems: "center", gap: 12, padding: "11px 0", borderBottom: i < LOG_EXERCISES.length - 1 ? "1px solid var(--line)" : "none", cursor: "pointer" }}>
            <div style={{ width: 28, height: 28, borderRadius: 9, background: done.has(i) ? "color-mix(in srgb, var(--accent) 18%, transparent)" : "var(--surface-2)", border: done.has(i) ? "1.5px solid var(--accent)" : "1px solid var(--line)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              {done.has(i) && <Icon name="check" size={14} color="var(--accent)" sw={2.8} />}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: 14, color: done.has(i) ? "var(--text-3)" : "var(--text)", textDecoration: done.has(i) ? "line-through" : "none" }}>{e.name}</div>
              <div style={{ fontFamily: "var(--font-sans)", fontWeight: 500, fontSize: 12, color: "var(--text-3)" }}>{e.sets} × {e.reps}</div>
            </div>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 14, color: "var(--text-2)" }}>{e.w}</div>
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
          <SFButton full size="lg" icon="crown">Upgrade to Pro · $24.99/mo</SFButton>
          <button onClick={onClose} style={{ marginTop: 12, background: "none", border: "none", fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 14, color: "var(--text-3)", cursor: "pointer" }}>Maybe later</button>
        </div>
      </div>
    </Sheet>
  );
}

export default function CoachPage() {
  const [tab, setTab] = useState("Plan");
  const [paywallOpen, setPaywallOpen] = useState(false);
  const TABS = ["Plan", "Roadmap", "Eat", "Log"];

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
        {tab === "Plan" && <PlanTab />}
        {tab === "Eat"  && <EatTab />}
        {tab === "Log"  && <LogTab />}
      </div>

      <PaywallSheet open={paywallOpen} onClose={() => setPaywallOpen(false)} />
    </div>
  );
}
