"use client";
import React, { useState } from "react";
import Link from "next/link";
import { Icon } from "@/components/sf/icon";
import { Ring, Bars, SFCard, SFAvatar, SFButton, SFLabel, Sheet } from "@/components/sf/ui";

const D = {
  me: { name: "Aria Vance", streak: 23 },
  today: {
    steps: 8240, stepGoal: 11000,
    activeMin: 47, activeGoal: 60,
    calories: 612, calGoal: 750,
    water: 5, waterGoal: 8,
    stepWeek: [9200, 11400, 7600, 12100, 8800, 10300, 8240],
  },
  plan: {
    name: "Lean & Strong — Week 3",
    todayTitle: "Lower Body + Core",
    todayDur: 42, todayMoves: 6, todayKcal: 380,
  },
};

function ActivityRing() {
  const rings = [
    { v: D.today.steps / D.today.stepGoal, c: "var(--accent)", size: 96 },
    { v: D.today.activeMin / D.today.activeGoal, c: "#FF6A3D", size: 74 },
    { v: D.today.calories / D.today.calGoal, c: "#3A82FF", size: 52 },
  ];
  return (
    <div style={{ position: "relative", width: 96, height: 96 }}>
      {rings.map((r, i) => (
        <div key={i} style={{ position: "absolute", top: (96 - r.size) / 2, left: (96 - r.size) / 2 }}>
          <Ring size={r.size} stroke={8} value={r.v} color={r.c} />
        </div>
      ))}
    </div>
  );
}

function WaterSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [g, setG] = useState(D.today.water);
  return (
    <Sheet open={open} onClose={onClose} title="Log water">
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18, padding: "6px 0 4px" }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 5 }}>
          <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 56, color: "var(--text)" }}>{g}</span>
          <span style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 18, color: "var(--text-3)" }}>/ {D.today.waterGoal} glasses</span>
        </div>
        <div style={{ display: "flex", gap: 6 }}>
          {[...Array(D.today.waterGoal)].map((_, i) => (
            <Icon key={i} name="drop" size={26} color={i < g ? "#3A82FF" : "var(--surface-2)"} fill={i < g ? "#3A82FF" : "var(--surface-2)"} sw={1.4} />
          ))}
        </div>
        <div style={{ display: "flex", gap: 12, width: "100%" }}>
          <button onClick={() => setG(v => Math.max(0, v - 1))} style={{ width: 56, height: 56, borderRadius: 18, border: "1px solid var(--line)", background: "var(--surface-2)", color: "var(--text)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Icon name="minus" size={22} sw={2.4} />
          </button>
          <SFButton full size="lg" icon="drop" onClick={() => setG(v => Math.min(D.today.waterGoal, v + 1))}>Add a glass</SFButton>
          <button onClick={onClose} style={{ width: 56, height: 56, borderRadius: 18, border: "none", background: "var(--accent)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Icon name="check" size={24} color="var(--accent-ink)" sw={3} />
          </button>
        </div>
      </div>
    </Sheet>
  );
}

export default function Dashboard() {
  const [waterOpen, setWaterOpen] = useState(false);
  const t = D.today;

  return (
    <div style={{ paddingBottom: 12 }}>
      {/* Header */}
      <div style={{ padding: "60px 18px 10px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div>
          <div style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 14, color: "var(--text-3)" }}>Good morning</div>
          <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 26, letterSpacing: "-.03em", color: "var(--text)" }}>{D.me.name.split(" ")[0]} 👋</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <Link href="/feed" style={{ position: "relative", width: 44, height: 44, borderRadius: 14, border: "1px solid var(--line)", background: "var(--surface)", color: "var(--text)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", textDecoration: "none" }}>
            <Icon name="bell" size={20} />
            <span style={{ position: "absolute", top: 11, right: 12, width: 8, height: 8, borderRadius: 99, background: "var(--accent)", border: "2px solid var(--surface)" }} />
          </Link>
          <Link href="/profile" style={{ padding: 0, border: "none", background: "none", cursor: "pointer", textDecoration: "none" }}>
            <SFAvatar name={D.me.name} size={44} ring="var(--accent)" />
          </Link>
        </div>
      </div>

      <div style={{ padding: "0 16px", display: "flex", flexDirection: "column", gap: 12 }}>
        {/* Streak banner */}
        <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 14px", borderRadius: "var(--r)", background: "linear-gradient(100deg, color-mix(in srgb, #FF6A3D 22%, var(--surface)), var(--surface) 60%)", border: "1px solid var(--line)" }}>
          <div style={{ width: 40, height: 40, borderRadius: 12, background: "color-mix(in srgb, #FF6A3D 22%, transparent)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Icon name="flame" size={22} color="#FF6A3D" fill="#FF6A3D" sw={1.4} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: 15, color: "var(--text)" }}>{D.me.streak}-day streak</div>
            <div style={{ fontFamily: "var(--font-sans)", fontWeight: 500, fontSize: 12.5, color: "var(--text-2)" }}>Train today to keep it alive 🔥</div>
          </div>
          <Icon name="chevR" size={18} color="var(--text-3)" />
        </div>

        {/* Activity rings */}
        <SFCard>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
              <Icon name="watch" size={16} color="var(--text-2)" />
              <span style={{ fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: 14, color: "var(--text)" }}>Today&apos;s activity</span>
            </div>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 5, fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 11.5, color: "var(--text-3)" }}>
              <span style={{ width: 6, height: 6, borderRadius: 99, background: "#18E39A" }} />Apple Watch
            </span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <ActivityRing />
            <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 12 }}>
              {[
                ["Steps", t.steps.toLocaleString(), `/ ${t.stepGoal / 1000}k`, "var(--accent)"],
                ["Active", `${t.activeMin}`, `/ ${t.activeGoal} min`, "#FF6A3D"],
                ["Energy", `${t.calories}`, `/ ${t.calGoal} kcal`, "#3A82FF"],
              ].map(([l, v, g, c], i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 9 }}>
                  <span style={{ width: 9, height: 9, borderRadius: 3, background: c as string, flexShrink: 0 }} />
                  <span style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 13, color: "var(--text-3)", width: 52 }}>{l}</span>
                  <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 17, color: "var(--text)" }}>{v}</span>
                  <span style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 12, color: "var(--text-3)" }}>{g}</span>
                </div>
              ))}
            </div>
          </div>
        </SFCard>

        {/* Today's workout — hero */}
        <Link href="/train" style={{ textDecoration: "none" }}>
          <SFCard pad={0} style={{ overflow: "hidden", cursor: "pointer" }}>
            <div style={{ position: "relative", padding: 18, background: "linear-gradient(135deg, color-mix(in srgb, var(--accent) 22%, var(--surface)), var(--surface) 65%)" }}>
              <div style={{ position: "absolute", top: -30, right: -20, opacity: .12 }}>
                <Icon name="dumbbell" size={150} color="var(--accent)" sw={1} />
              </div>
              <SFLabel style={{ color: "var(--accent)" }}>Today · {D.plan.name}</SFLabel>
              <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 24, letterSpacing: "-.03em", color: "var(--text)", margin: "8px 0 12px" }}>{D.plan.todayTitle}</div>
              <div style={{ display: "flex", gap: 18, marginBottom: 16 }}>
                {[
                  [`${D.plan.todayDur}`, "min", "clock"],
                  [`${D.plan.todayMoves}`, "moves", "dumbbell"],
                  [`${D.plan.todayKcal}`, "kcal", "flame"],
                ].map(([v, l, ic], i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 7 }}>
                    <Icon name={ic as "clock" | "dumbbell" | "flame"} size={16} color="var(--text-2)" />
                    <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 16, color: "var(--text)" }}>{v}</span>
                    <span style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 12.5, color: "var(--text-3)" }}>{l}</span>
                  </div>
                ))}
              </div>
              <SFButton full size="md" icon="play">Start workout</SFButton>
            </div>
          </SFCard>
        </Link>

        {/* Water + Fuel row */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <SFCard onClick={() => setWaterOpen(true)} style={{ cursor: "pointer" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
              <Icon name="drop" size={20} color="#3A82FF" fill="#3A82FF" sw={1.4} />
              <span style={{ fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: 12, color: "var(--text-3)" }}>Water</span>
            </div>
            <div style={{ display: "flex", alignItems: "baseline", gap: 3, marginBottom: 10 }}>
              <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 28, color: "var(--text)" }}>{t.water}</span>
              <span style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 14, color: "var(--text-3)" }}>/ {t.waterGoal}</span>
            </div>
            <div style={{ display: "flex", gap: 4 }}>
              {[...Array(t.waterGoal)].map((_, i) => (
                <div key={i} style={{ flex: 1, height: 22, borderRadius: 5, background: i < t.water ? "#3A82FF" : "var(--surface-2)", border: "1px solid var(--line)" }} />
              ))}
            </div>
          </SFCard>
          <Link href="/coach" style={{ textDecoration: "none" }}>
            <SFCard style={{ cursor: "pointer", height: "100%" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
                <Icon name="bowl" size={20} color="#18E39A" sw={1.7} />
                <span style={{ fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: 12, color: "var(--text-3)" }}>Fuel</span>
              </div>
              <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 20, color: "var(--text)", lineHeight: 1.05, marginBottom: 4 }}>What to eat<br />today?</div>
              <div style={{ display: "inline-flex", alignItems: "center", gap: 4, fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: 12.5, color: "#18E39A" }}>
                Get suggestions <Icon name="arrowR" size={13} color="#18E39A" sw={2.4} />
              </div>
            </SFCard>
          </Link>
        </div>

        {/* Weekly steps */}
        <SFCard>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 4 }}>
            <span style={{ fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: 14, color: "var(--text)" }}>This week</span>
            <span style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 12.5, color: "var(--text-3)" }}>avg 9.6k steps</span>
          </div>
          <div style={{ marginTop: 14 }}>
            <Bars data={t.stepWeek} height={56} highlight={6} />
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8 }}>
            {["M","T","W","T","F","S","S"].map((d, i) => (
              <span key={i} style={{ flex: 1, textAlign: "center", fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 11, color: i === 6 ? "var(--accent)" : "var(--text-3)" }}>{d}</span>
            ))}
          </div>
        </SFCard>

        {/* Reminder pill */}
        <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "13px 14px", borderRadius: "var(--r)", background: "var(--surface)", border: "1px solid var(--line)" }}>
          <div style={{ width: 38, height: 38, borderRadius: 11, background: "color-mix(in srgb, #3A82FF 18%, transparent)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Icon name="bell" size={19} color="#3A82FF" />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: 13.5, color: "var(--text)" }}>Hydration reminder · 2:30 PM</div>
            <div style={{ fontFamily: "var(--font-sans)", fontWeight: 500, fontSize: 12, color: "var(--text-3)" }}>Next nudge in 38 min</div>
          </div>
        </div>
      </div>

      <WaterSheet open={waterOpen} onClose={() => setWaterOpen(false)} />
    </div>
  );
}
