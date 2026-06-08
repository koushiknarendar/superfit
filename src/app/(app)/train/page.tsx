"use client";
import React, { useState, useEffect, useRef } from "react";
import { Icon } from "@/components/sf/icon";
import { SFCard, SFAvatar, Chip, SFButton, Ring, SFLabel } from "@/components/sf/ui";

const SESSIONS = [
  { id: 1, title: "5-Min Morning Flow", creator: "Superfit Coach", dur: 5, kcal: 60, level: "Easy", tag: "yoga", color: "#8A6BFF" },
  { id: 2, title: "HIIT Burn Circuit", creator: "Superfit Coach", dur: 20, kcal: 280, level: "Hard", tag: "hiit", color: "#FF6A3D" },
  { id: 3, title: "Full Body Strength", creator: "Superfit Coach", dur: 45, kcal: 420, level: "Medium", tag: "lift", color: "var(--accent)" },
  { id: 4, title: "Low-Impact Cardio", creator: "Superfit Coach", dur: 30, kcal: 210, level: "Easy", tag: "cardio", color: "#18E39A" },
  { id: 5, title: "Core & Abs Blast", creator: "Superfit Coach", dur: 15, kcal: 150, level: "Medium", tag: "core", color: "#3A82FF" },
];

const REEL_SEGMENTS = [
  { title: "Warm Up", dur: 8 },
  { title: "Squats × 15", dur: 12 },
  { title: "Lunges × 12", dur: 10 },
  { title: "Hip Thrust × 15", dur: 10 },
  { title: "Plank 45s", dur: 8 },
  { title: "Cool Down", dur: 6 },
];

function ReelPlayer({ session, onClose }: { session: typeof SESSIONS[0]; onClose: () => void }) {
  const [seg, setSeg] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [elapsed, setElapsed] = useState(0);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const segDur = REEL_SEGMENTS[seg]?.dur ?? 10;

  useEffect(() => {
    if (playing) {
      timer.current = setInterval(() => {
        setElapsed(e => {
          if (e + 1 >= segDur) {
            if (seg < REEL_SEGMENTS.length - 1) { setSeg(s => s + 1); return 0; }
            else { setPlaying(false); return segDur; }
          }
          return e + 1;
        });
      }, 1000);
    } else {
      if (timer.current) clearInterval(timer.current);
    }
    return () => { if (timer.current) clearInterval(timer.current); };
  }, [playing, seg, segDur]);

  const totalDone = REEL_SEGMENTS.slice(0, seg).reduce((a, s) => a + s.dur, 0) + elapsed;
  const totalDur = REEL_SEGMENTS.reduce((a, s) => a + s.dur, 0);

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 300, background: "#000", display: "flex", flexDirection: "column" }}>
      {/* Gradient BG */}
      <div style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse at 50% 30%, color-mix(in srgb, ${session.color} 22%, transparent) 0%, #000 70%)` }} />

      {/* Segment strips */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, display: "flex", gap: 3, padding: "54px 14px 0", zIndex: 2 }}>
        {REEL_SEGMENTS.map((s, i) => (
          <div key={i} style={{ flex: 1, height: 3, borderRadius: 99, background: "rgba(255,255,255,.2)", overflow: "hidden" }}>
            <div style={{
              height: "100%", borderRadius: 99,
              background: i < seg ? "#fff" : i === seg ? session.color : "transparent",
              width: i < seg ? "100%" : i === seg ? `${(elapsed / segDur) * 100}%` : "0%",
              transition: "width .9s linear",
            }} />
          </div>
        ))}
      </div>

      {/* Top bar */}
      <div style={{ position: "absolute", top: 66, left: 14, right: 14, display: "flex", alignItems: "center", justifyContent: "space-between", zIndex: 2 }}>
        <div>
          <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 22, color: "#fff", letterSpacing: "-.02em" }}>{session.title}</div>
          <div style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 12.5, color: "rgba(255,255,255,.6)" }}>with {session.creator}</div>
        </div>
        <button onClick={onClose} style={{ width: 36, height: 36, borderRadius: 12, background: "rgba(255,255,255,.12)", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Icon name="x" size={20} color="#fff" sw={2.2} />
        </button>
      </div>

      {/* Center — current segment */}
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10, zIndex: 1 }}>
        <Ring size={140} stroke={10} value={elapsed / segDur} color={session.color} glow>
          <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 36, color: "#fff" }}>{segDur - elapsed}</div>
          <div style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 12, color: "rgba(255,255,255,.5)" }}>sec</div>
        </Ring>
        <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 26, color: "#fff", marginTop: 8 }}>{REEL_SEGMENTS[seg]?.title}</div>
        {seg < REEL_SEGMENTS.length - 1 && (
          <div style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 13, color: "rgba(255,255,255,.45)" }}>Next: {REEL_SEGMENTS[seg + 1]?.title}</div>
        )}
      </div>

      {/* Bottom controls */}
      <div style={{ position: "absolute", bottom: 44, left: 14, right: 14, display: "flex", flexDirection: "column", gap: 14, zIndex: 2 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 13, color: "rgba(255,255,255,.5)" }}>{Math.floor(totalDone / 60)}:{String(totalDone % 60).padStart(2, "0")} / {Math.floor(totalDur / 60)}:{String(totalDur % 60).padStart(2, "0")}</div>
          <div style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 13, color: "rgba(255,255,255,.5)" }}>Seg {seg + 1}/{REEL_SEGMENTS.length}</div>
        </div>
        <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
          <button onClick={() => { setSeg(s => Math.max(0, s - 1)); setElapsed(0); }} style={{ width: 52, height: 52, borderRadius: 18, border: "1px solid rgba(255,255,255,.15)", background: "rgba(255,255,255,.08)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Icon name="skip" size={22} color="#fff" sw={2} style={{ transform: "rotate(180deg)" }} />
          </button>
          <button onClick={() => setPlaying(p => !p)} style={{ width: 68, height: 68, borderRadius: 24, border: "none", background: session.color, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: `0 12px 32px -10px ${session.color}99` }}>
            <Icon name={playing ? "pause" : "play"} size={28} color="var(--accent-ink)" sw={2.5} />
          </button>
          <button onClick={() => { if (seg < REEL_SEGMENTS.length - 1) { setSeg(s => s + 1); setElapsed(0); } }} style={{ width: 52, height: 52, borderRadius: 18, border: "1px solid rgba(255,255,255,.15)", background: "rgba(255,255,255,.08)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Icon name="skip" size={22} color="#fff" sw={2} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function TrainPage() {
  const [filter, setFilter] = useState("All");
  const [playing, setPlaying] = useState<typeof SESSIONS[0] | null>(null);
  const filters = ["All", "Yoga", "HIIT", "Lift", "Cardio", "Core"];
  const filtered = filter === "All" ? SESSIONS : SESSIONS.filter(s => s.tag === filter.toLowerCase());

  return (
    <div>
      {playing && <ReelPlayer session={playing} onClose={() => setPlaying(null)} />}

      <div style={{ padding: "60px 18px 14px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 4 }}>
          <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 28, letterSpacing: "-.03em", color: "var(--text)" }}>Train with me</div>
        </div>
        <div style={{ fontFamily: "var(--font-sans)", fontWeight: 500, fontSize: 13.5, color: "var(--text-3)", marginBottom: 14 }}>Follow-along workouts from coaches</div>
        <div style={{ display: "flex", gap: 7, overflowX: "auto", paddingBottom: 4 }}>
          {filters.map(f => (
            <Chip key={f} active={filter === f} onClick={() => setFilter(f)}>{f}</Chip>
          ))}
        </div>
      </div>

      <div style={{ padding: "0 16px", display: "flex", flexDirection: "column", gap: 10 }}>
        {filtered.map(s => (
          <div key={s.id} onClick={() => setPlaying(s)} style={{ cursor: "pointer" }}>
            <div style={{ position: "relative", borderRadius: "var(--r)", overflow: "hidden", background: `radial-gradient(ellipse at 30% 50%, color-mix(in srgb, ${s.color} 25%, var(--surface)) 0%, var(--surface) 70%)`, border: "1px solid var(--line)", padding: 16 }}>
              <div style={{ position: "absolute", right: -10, top: -10, opacity: .1 }}>
                <Icon name="play" size={110} color={s.color} sw={1} />
              </div>
              <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                <div style={{ width: 46, height: 46, borderRadius: 16, background: `color-mix(in srgb, ${s.color} 20%, var(--surface-2))`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <Icon name={s.tag === "yoga" ? "sparkle" : s.tag === "hiit" ? "bolt" : s.tag === "lift" ? "dumbbell" : s.tag === "core" ? "star" : "run" as any} size={22} color={s.color} sw={1.8} />
                </div>
                <div style={{ flex: 1 }}>
                  <SFLabel style={{ color: s.color, marginBottom: 3 }}>{s.level}</SFLabel>
                  <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 18, color: "var(--text)", letterSpacing: "-.02em" }}>{s.title}</div>
                  <div style={{ fontFamily: "var(--font-sans)", fontWeight: 500, fontSize: 12.5, color: "var(--text-3)", marginTop: 2, display: "flex", alignItems: "center", gap: 6 }}>
                    <SFAvatar name={s.creator} size={16} />
                    {s.creator}
                  </div>
                </div>
              </div>
              <div style={{ display: "flex", gap: 18, marginTop: 12 }}>
                {[
                  [`${s.dur}`, "min", "clock"],
                  [`${s.kcal}`, "kcal", "flame"],
                ].map(([v, l, ic], i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <Icon name={ic as any} size={14} color="var(--text-3)" />
                    <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 14, color: "var(--text)" }}>{v}</span>
                    <span style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 12, color: "var(--text-3)" }}>{l}</span>
                  </div>
                ))}
                <div style={{ marginLeft: "auto" }}>
                  <button style={{ width: 36, height: 36, borderRadius: 12, background: s.color, border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Icon name="play" size={16} color="var(--accent-ink)" sw={2.5} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ height: 16 }} />
    </div>
  );
}
