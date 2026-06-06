"use client";
import React, { useState } from "react";
import { Icon } from "@/components/sf/icon";
import { SFCard, SFAvatar, SFButton, SFLabel, ProBadge } from "@/components/sf/ui";

const ME = {
  name: "Aria Vance",
  handle: "@aria.vance",
  bio: "Building consistency one rep at a time 💪",
  streak: 23, workouts: 142, followers: 318, following: 94,
  subscription: "premium",
  achievements: [
    { icon: "flame", label: "7-Day Streak",   color: "#FF6A3D", earned: true },
    { icon: "bolt",  label: "First Workout",  color: "#FFC83A", earned: true },
    { icon: "star",  label: "30-Day Club",    color: "#3A82FF", earned: true },
    { icon: "trophy",label: "Top 10%",        color: "#8A6BFF", earned: true },
    { icon: "drop",  label: "Hydration Pro",  color: "#3A82FF", earned: true },
    { icon: "heart", label: "Community Star", color: "#FF4D88", earned: false },
    { icon: "crown", label: "PRO Member",     color: "var(--accent)", earned: false },
    { icon: "run",   label: "50km Month",     color: "#18E39A", earned: false },
  ],
  equipment: [
    { name: "Dumbbells",         icon: "dumbbell",   color: "var(--accent)" },
    { name: "Kettlebell",        icon: "kettlebell", color: "#FF6A3D" },
    { name: "Resistance Bands",  icon: "bolt",       color: "#8A6BFF" },
    { name: "Pull-up Bar",       icon: "run",        color: "#3A82FF" },
  ],
  devices: [
    { name: "Apple Watch",   icon: "watch", connected: true,  color: "#18E39A" },
    { name: "Google Fit",    icon: "heart", connected: false, color: "#FF6A3D" },
  ],
};

export default function ProfilePage() {
  const [tab, setTab] = useState<"achievements" | "equipment" | "devices">("achievements");

  return (
    <div>
      {/* Cover + avatar */}
      <div style={{ position: "relative", height: 160, background: "linear-gradient(135deg, #8A6BFF 0%, #3A82FF 50%, var(--accent) 100%)" }}>
        <div style={{ position: "absolute", inset: 0, opacity: .3, backgroundImage: "radial-gradient(circle at 20% 50%, #fff 1px, transparent 1px), radial-gradient(circle at 80% 20%, #fff 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
      </div>
      <div style={{ padding: "0 18px", marginTop: -48, position: "relative", zIndex: 1 }}>
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 12 }}>
          <div style={{ border: "4px solid var(--bg)", borderRadius: "50%" }}>
            <SFAvatar name={ME.name} size={88} ring="var(--accent)" />
          </div>
          <div style={{ display: "flex", gap: 8, paddingBottom: 4 }}>
            <button style={{ width: 38, height: 38, borderRadius: 12, border: "1px solid var(--line)", background: "var(--surface)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Icon name="bell" size={18} color="var(--text-2)" />
            </button>
            <SFButton variant="ghost" size="sm" icon="user">Edit</SFButton>
          </div>
        </div>

        <div style={{ marginBottom: 12 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 3 }}>
            <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 22, color: "var(--text)" }}>{ME.name}</span>
            <ProBadge />
          </div>
          <div style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 13.5, color: "var(--text-3)", marginBottom: 6 }}>{ME.handle}</div>
          <div style={{ fontFamily: "var(--font-sans)", fontWeight: 500, fontSize: 14, color: "var(--text-2)", lineHeight: 1.4 }}>{ME.bio}</div>
        </div>

        {/* Stats row */}
        <div style={{ display: "flex", background: "var(--surface)", borderRadius: "var(--r)", border: "1px solid var(--line)", overflow: "hidden", marginBottom: 16 }}>
          {[
            [`${ME.streak}`, "day streak", "flame", "#FF6A3D"],
            [`${ME.workouts}`, "workouts", "dumbbell", "var(--accent)"],
            [`${ME.followers}`, "followers", "heart", "#FF4D88"],
            [`${ME.following}`, "following", "user", "#3A82FF"],
          ].map(([v, l, ic, c], i) => (
            <div key={i} style={{ flex: 1, padding: "13px 8px", display: "flex", flexDirection: "column", alignItems: "center", gap: 4, borderRight: i < 3 ? "1px solid var(--line)" : "none" }}>
              <Icon name={ic as any} size={16} color={c as string} sw={1.8} />
              <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 18, color: "var(--text)" }}>{v}</div>
              <div style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 10.5, color: "var(--text-3)", textAlign: "center" }}>{l}</div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", gap: 0, borderBottom: "1px solid var(--line)", marginBottom: 14 }}>
          {(["achievements", "equipment", "devices"] as const).map(t => (
            <button key={t} onClick={() => setTab(t)} style={{ flex: 1, padding: "10px 0", background: "none", border: "none", cursor: "pointer", fontFamily: "var(--font-sans)", fontWeight: tab === t ? 700 : 600, fontSize: 13.5, color: tab === t ? "var(--text)" : "var(--text-3)", borderBottom: tab === t ? "2px solid var(--accent)" : "2px solid transparent", textTransform: "capitalize", marginBottom: -1 }}>
              {t}
            </button>
          ))}
        </div>

        {tab === "achievements" && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10 }}>
            {ME.achievements.map((a, i) => (
              <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 7, opacity: a.earned ? 1 : 0.38 }}>
                <div style={{ width: 58, height: 58, borderRadius: 20, background: a.earned ? `color-mix(in srgb, ${a.color} 20%, var(--surface))` : "var(--surface-2)", border: `1.5px solid ${a.earned ? `color-mix(in srgb, ${a.color} 40%, transparent)` : "var(--line)"}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Icon name={a.icon as any} size={24} color={a.earned ? a.color : "var(--text-3)"} fill={a.icon === "heart" || a.icon === "flame" ? (a.earned ? a.color : "var(--text-3)") : "none"} sw={1.8} />
                </div>
                <span style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 10.5, color: a.earned ? "var(--text-2)" : "var(--text-3)", textAlign: "center", lineHeight: 1.3 }}>{a.label}</span>
              </div>
            ))}
          </div>
        )}

        {tab === "equipment" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {ME.equipment.map((e, i) => (
              <SFCard key={i}>
                <div style={{ display: "flex", alignItems: "center", gap: 13 }}>
                  <div style={{ width: 42, height: 42, borderRadius: 14, background: `color-mix(in srgb, ${e.color} 18%, var(--surface-2))`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <Icon name={e.icon as any} size={21} color={e.color} sw={1.8} />
                  </div>
                  <span style={{ flex: 1, fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: 15, color: "var(--text)" }}>{e.name}</span>
                  <Icon name="chevR" size={17} color="var(--text-3)" />
                </div>
              </SFCard>
            ))}
            <SFButton variant="ghost" full size="md" icon="dumbbell">Add equipment</SFButton>
          </div>
        )}

        {tab === "devices" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {ME.devices.map((d, i) => (
              <SFCard key={i}>
                <div style={{ display: "flex", alignItems: "center", gap: 13 }}>
                  <div style={{ width: 42, height: 42, borderRadius: 14, background: `color-mix(in srgb, ${d.color} 18%, var(--surface-2))`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <Icon name={d.icon as any} size={20} color={d.color} sw={1.8} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: 15, color: "var(--text)" }}>{d.name}</div>
                    <div style={{ display: "flex", alignItems: "center", gap: 5, marginTop: 2 }}>
                      <span style={{ width: 7, height: 7, borderRadius: 99, background: d.connected ? "#18E39A" : "var(--text-3)" }} />
                      <span style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 12, color: d.connected ? "#18E39A" : "var(--text-3)" }}>{d.connected ? "Connected" : "Not connected"}</span>
                    </div>
                  </div>
                  <SFButton variant={d.connected ? "ghost" : "primary"} size="sm">{d.connected ? "Sync" : "Connect"}</SFButton>
                </div>
              </SFCard>
            ))}
          </div>
        )}

        <div style={{ height: 8 }} />
      </div>
    </div>
  );
}
