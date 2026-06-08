"use client";
import React, { useState } from "react";
import { Icon } from "@/components/sf/icon";
import { SFCard, SFAvatar, SFButton } from "@/components/sf/ui";

const EQUIPMENT_META: Record<string, { icon: string; color: string; label: string }> = {
  body:       { icon: "body",       color: "var(--accent)", label: "Bodyweight" },
  dumbbell:   { icon: "dumbbell",   color: "var(--accent)", label: "Dumbbells" },
  kettlebell: { icon: "kettlebell", color: "#FF6A3D",       label: "Kettlebell" },
  band:       { icon: "band",       color: "#8A6BFF",       label: "Resistance bands" },
  bench:      { icon: "bench",      color: "#3A82FF",       label: "Bench" },
  bike:       { icon: "bike",       color: "#FF4D88",       label: "Bike / cardio" },
};

const WEARABLE_META: Record<string, { icon: string; color: string; label: string }> = {
  apple:  { icon: "apple",  color: "#18E39A", label: "Apple Watch" },
  google: { icon: "google", color: "#FF6A3D", label: "Wear OS / Google Fit" },
};

interface Props {
  name: string;
  email: string;
  equipment: { key: string; name: string }[];
  wearables: { provider: string }[];
}

export default function ProfileClient({ name, email, equipment, wearables }: Props) {
  const [tab, setTab] = useState<"achievements" | "equipment" | "devices">("achievements");
  const handle = "@" + email.split("@")[0].toLowerCase().replace(/[^a-z0-9.]/g, "");

  const ACHIEVEMENTS = [
    { icon: "bolt",    label: "First Signup",  color: "var(--accent)", earned: true },
    { icon: "flame",   label: "7-Day Streak",  color: "#FF6A3D",       earned: false },
    { icon: "dumbbell",label: "10 Workouts",   color: "#FFC83A",       earned: false },
    { icon: "star",    label: "30-Day Club",   color: "#3A82FF",       earned: false },
    { icon: "trophy",  label: "Top 10%",       color: "#8A6BFF",       earned: false },
    { icon: "heart",   label: "Community Star",color: "#FF4D88",       earned: false },
    { icon: "crown",   label: "PRO Member",    color: "var(--accent)", earned: false },
    { icon: "run",     label: "50km Month",    color: "#18E39A",       earned: false },
  ];

  return (
    <div>
      {/* Cover */}
      <div style={{ position: "relative", height: 160, background: "linear-gradient(135deg, #8A6BFF 0%, #3A82FF 50%, var(--accent) 100%)" }}>
        <div style={{ position: "absolute", inset: 0, opacity: .3, backgroundImage: "radial-gradient(circle at 20% 50%, #fff 1px, transparent 1px), radial-gradient(circle at 80% 20%, #fff 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
      </div>

      <div style={{ padding: "0 18px", marginTop: -48, position: "relative", zIndex: 1 }}>
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 12 }}>
          <div style={{ border: "4px solid var(--bg)", borderRadius: "50%" }}>
            <SFAvatar name={name} size={88} ring="var(--accent)" />
          </div>
          <div style={{ display: "flex", gap: 8, paddingBottom: 4 }}>
            <SFButton variant="ghost" size="sm" icon="user">Edit</SFButton>
          </div>
        </div>

        <div style={{ marginBottom: 12 }}>
          <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 22, color: "var(--text)", marginBottom: 3 }}>{name}</div>
          <div style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 13.5, color: "var(--text-3)", marginBottom: 6 }}>{handle}</div>
          <div style={{ fontFamily: "var(--font-sans)", fontWeight: 500, fontSize: 14, color: "var(--text-3)", lineHeight: 1.4 }}>Add a bio in settings</div>
        </div>

        {/* Stats row */}
        <div style={{ display: "flex", background: "var(--surface)", borderRadius: "var(--r)", border: "1px solid var(--line)", overflow: "hidden", marginBottom: 16 }}>
          {[
            ["0", "day streak",  "flame",    "#FF6A3D"],
            ["0", "workouts",   "dumbbell", "var(--accent)"],
            ["0", "followers",  "heart",    "#FF4D88"],
            ["0", "following",  "user",     "#3A82FF"],
          ].map(([v, l, ic, c], i) => (
            <div key={i} style={{ flex: 1, padding: "13px 8px", display: "flex", flexDirection: "column", alignItems: "center", gap: 4, borderRight: i < 3 ? "1px solid var(--line)" : "none" }}>
              <Icon name={ic as any} size={16} color={c as string} sw={1.8} />
              <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 18, color: "var(--text)" }}>{v}</div>
              <div style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 10.5, color: "var(--text-3)", textAlign: "center" }}>{l}</div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", borderBottom: "1px solid var(--line)", marginBottom: 14 }}>
          {(["achievements", "equipment", "devices"] as const).map(t => (
            <button key={t} onClick={() => setTab(t)} style={{ flex: 1, padding: "10px 0", background: "none", border: "none", cursor: "pointer", fontFamily: "var(--font-sans)", fontWeight: tab === t ? 700 : 600, fontSize: 13.5, color: tab === t ? "var(--text)" : "var(--text-3)", borderBottom: tab === t ? "2px solid var(--accent)" : "2px solid transparent", textTransform: "capitalize", marginBottom: -1 }}>
              {t}
            </button>
          ))}
        </div>

        {tab === "achievements" && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10 }}>
            {ACHIEVEMENTS.map((a, i) => (
              <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 7, opacity: a.earned ? 1 : 0.35 }}>
                <div style={{ width: 58, height: 58, borderRadius: 20, background: a.earned ? `color-mix(in srgb, ${a.color} 20%, var(--surface))` : "var(--surface-2)", border: `1.5px solid ${a.earned ? `color-mix(in srgb, ${a.color} 40%, transparent)` : "var(--line)"}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Icon name={a.icon as any} size={24} color={a.earned ? a.color : "var(--text-3)"} sw={1.8} />
                </div>
                <span style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 10.5, color: a.earned ? "var(--text-2)" : "var(--text-3)", textAlign: "center", lineHeight: 1.3 }}>{a.label}</span>
              </div>
            ))}
          </div>
        )}

        {tab === "equipment" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {equipment.length === 0 && (
              <div style={{ textAlign: "center", padding: "32px 0", color: "var(--text-3)", fontFamily: "var(--font-sans)", fontSize: 14 }}>No equipment added yet</div>
            )}
            {equipment.map((e, i) => {
              const meta = EQUIPMENT_META[e.key] ?? { icon: "dumbbell", color: "var(--accent)", label: e.name };
              return (
                <SFCard key={i}>
                  <div style={{ display: "flex", alignItems: "center", gap: 13 }}>
                    <div style={{ width: 42, height: 42, borderRadius: 14, background: `color-mix(in srgb, ${meta.color} 18%, var(--surface-2))`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <Icon name={meta.icon as any} size={21} color={meta.color} sw={1.8} />
                    </div>
                    <span style={{ flex: 1, fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: 15, color: "var(--text)" }}>{meta.label}</span>
                  </div>
                </SFCard>
              );
            })}
          </div>
        )}

        {tab === "devices" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {Object.entries(WEARABLE_META).map(([key, meta]) => {
              const connected = wearables.some(w => w.provider === key);
              return (
                <SFCard key={key}>
                  <div style={{ display: "flex", alignItems: "center", gap: 13 }}>
                    <div style={{ width: 42, height: 42, borderRadius: 14, background: `color-mix(in srgb, ${meta.color} 18%, var(--surface-2))`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <Icon name={meta.icon as any} size={20} color={meta.color} sw={1.8} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: 15, color: "var(--text)" }}>{meta.label}</div>
                      <div style={{ display: "flex", alignItems: "center", gap: 5, marginTop: 2 }}>
                        <span style={{ width: 7, height: 7, borderRadius: 99, background: connected ? "#18E39A" : "var(--text-3)" }} />
                        <span style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 12, color: connected ? "#18E39A" : "var(--text-3)" }}>{connected ? "Connected" : "Not connected"}</span>
                      </div>
                    </div>
                    <SFButton variant={connected ? "ghost" : "primary"} size="sm">{connected ? "Sync" : "Connect"}</SFButton>
                  </div>
                </SFCard>
              );
            })}
          </div>
        )}

        <div style={{ height: 8 }} />
      </div>
    </div>
  );
}
