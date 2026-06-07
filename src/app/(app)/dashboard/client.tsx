"use client";
import React, { useState } from "react";
import Link from "next/link";
import { Icon } from "@/components/sf/icon";
import { Ring, SFCard, SFAvatar, SFButton, SFLabel, Sheet } from "@/components/sf/ui";

interface TodaySession {
  title: string;
  durationMinutes: number;
  exerciseCount: number;
}

interface Props {
  name: string;
  planTitle: string | null;
  todaySession: TodaySession | null;
}

function WaterSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  const waterGoal = 8;
  const [glasses, setGlasses] = useState(0);
  return (
    <Sheet open={open} onClose={onClose} title="Log water">
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18, padding: "6px 0 4px" }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 5 }}>
          <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 56, color: "var(--text)" }}>{glasses}</span>
          <span style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 18, color: "var(--text-3)" }}>/ {waterGoal} glasses</span>
        </div>
        <div style={{ display: "flex", gap: 6 }}>
          {[...Array(waterGoal)].map((_, i) => (
            <Icon key={i} name="drop" size={26} color={i < glasses ? "#3A82FF" : "var(--surface-2)"} fill={i < glasses ? "#3A82FF" : "var(--surface-2)"} sw={1.4} />
          ))}
        </div>
        <div style={{ display: "flex", gap: 12, width: "100%" }}>
          <button onClick={() => setGlasses(v => Math.max(0, v - 1))} style={{ width: 56, height: 56, borderRadius: 18, border: "1px solid var(--line)", background: "var(--surface-2)", color: "var(--text)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Icon name="minus" size={22} sw={2.4} />
          </button>
          <SFButton full size="lg" icon="drop" onClick={() => setGlasses(v => Math.min(waterGoal, v + 1))}>Add a glass</SFButton>
          <button onClick={onClose} style={{ width: 56, height: 56, borderRadius: 18, border: "none", background: "var(--accent)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Icon name="check" size={24} color="var(--accent-ink)" sw={3} />
          </button>
        </div>
      </div>
    </Sheet>
  );
}

function greeting() {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 17) return "Good afternoon";
  return "Good evening";
}

export default function DashboardClient({ name, planTitle, todaySession }: Props) {
  const [waterOpen, setWaterOpen] = useState(false);
  const [waterGlasses, setWaterGlasses] = useState(0);
  const waterGoal = 8;
  const firstName = name.split(" ")[0];

  return (
    <div style={{ paddingBottom: 12 }}>
      {/* Header */}
      <div style={{ padding: "60px 18px 10px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div>
          <div style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 14, color: "var(--text-3)" }}>{greeting()}</div>
          <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 26, letterSpacing: "-.03em", color: "var(--text)" }}>{firstName} 👋</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <Link href="/feed" style={{ position: "relative", width: 44, height: 44, borderRadius: 14, border: "1px solid var(--line)", background: "var(--surface)", color: "var(--text)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", textDecoration: "none" }}>
            <Icon name="bell" size={20} />
          </Link>
          <Link href="/profile" style={{ padding: 0, border: "none", background: "none", cursor: "pointer", textDecoration: "none" }}>
            <SFAvatar name={name} size={44} ring="var(--accent)" />
          </Link>
        </div>
      </div>

      <div style={{ padding: "0 16px", display: "flex", flexDirection: "column", gap: 12 }}>

        {/* Today's workout — hero */}
        {todaySession ? (
          <Link href="/train" style={{ textDecoration: "none" }}>
            <SFCard pad={0} style={{ overflow: "hidden", cursor: "pointer" }}>
              <div style={{ position: "relative", padding: 18, background: "linear-gradient(135deg, color-mix(in srgb, var(--accent) 22%, var(--surface)), var(--surface) 65%)" }}>
                <div style={{ position: "absolute", top: -30, right: -20, opacity: .12 }}>
                  <Icon name="dumbbell" size={150} color="var(--accent)" sw={1} />
                </div>
                <SFLabel style={{ color: "var(--accent)" }}>Today · {planTitle ?? "Your plan"}</SFLabel>
                <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 24, letterSpacing: "-.03em", color: "var(--text)", margin: "8px 0 12px" }}>{todaySession.title}</div>
                <div style={{ display: "flex", gap: 18, marginBottom: 16 }}>
                  {[
                    [`${todaySession.durationMinutes}`, "min", "clock"],
                    [`${todaySession.exerciseCount}`, "moves", "dumbbell"],
                  ].map(([v, l, ic], i) => (
                    <div key={i} style={{ display: "flex", alignItems: "center", gap: 7 }}>
                      <Icon name={ic as "clock" | "dumbbell"} size={16} color="var(--text-2)" />
                      <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 16, color: "var(--text)" }}>{v}</span>
                      <span style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 12.5, color: "var(--text-3)" }}>{l}</span>
                    </div>
                  ))}
                </div>
                <SFButton full size="md" icon="play">Start workout</SFButton>
              </div>
            </SFCard>
          </Link>
        ) : (
          <SFCard>
            <div style={{ textAlign: "center", padding: "12px 0" }}>
              <Icon name="dumbbell" size={36} color="var(--text-3)" />
              <div style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 14, color: "var(--text-2)", marginTop: 10 }}>Rest day — no session scheduled today</div>
              <div style={{ fontFamily: "var(--font-sans)", fontWeight: 500, fontSize: 12.5, color: "var(--text-3)", marginTop: 4 }}>Stretch, walk, or check your plan</div>
            </div>
          </SFCard>
        )}

        {/* Activity rings — empty state until wearable connected */}
        <SFCard>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
              <Icon name="watch" size={16} color="var(--text-2)" />
              <span style={{ fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: 14, color: "var(--text)" }}>Today&apos;s activity</span>
            </div>
            <span style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 11.5, color: "var(--text-3)" }}>Connect wearable in Settings</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div style={{ position: "relative", width: 96, height: 96 }}>
              {[
                { c: "var(--accent)", size: 96, v: 0 },
                { c: "#FF6A3D", size: 74, v: 0 },
                { c: "#3A82FF", size: 52, v: 0 },
              ].map((r, i) => (
                <div key={i} style={{ position: "absolute", top: (96 - r.size) / 2, left: (96 - r.size) / 2 }}>
                  <Ring size={r.size} stroke={8} value={r.v} color={r.c} />
                </div>
              ))}
            </div>
            <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 12 }}>
              {[
                ["Steps",  "0",  "/ 10k",   "var(--accent)"],
                ["Active", "0",  "/ 60 min", "#FF6A3D"],
                ["Energy", "0",  "/ 500 kcal","#3A82FF"],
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

        {/* Water + Fuel row */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <SFCard onClick={() => setWaterOpen(true)} style={{ cursor: "pointer" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
              <Icon name="drop" size={20} color="#3A82FF" fill="#3A82FF" sw={1.4} />
              <span style={{ fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: 12, color: "var(--text-3)" }}>Water</span>
            </div>
            <div style={{ display: "flex", alignItems: "baseline", gap: 3, marginBottom: 10 }}>
              <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 28, color: "var(--text)" }}>{waterGlasses}</span>
              <span style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 14, color: "var(--text-3)" }}>/ {waterGoal}</span>
            </div>
            <div style={{ display: "flex", gap: 4 }}>
              {[...Array(waterGoal)].map((_, i) => (
                <div key={i} style={{ flex: 1, height: 22, borderRadius: 5, background: i < waterGlasses ? "#3A82FF" : "var(--surface-2)", border: "1px solid var(--line)" }} />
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
      </div>

      <WaterSheet open={waterOpen} onClose={() => {
        setWaterOpen(false);
      }} />
    </div>
  );
}
