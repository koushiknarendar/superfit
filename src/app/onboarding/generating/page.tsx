"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Ring } from "@/components/sf/ui";

const PHASES = [
  { at: 0,  label: "Analysing your body metrics..." },
  { at: 30, label: "Matching workouts to your equipment..." },
  { at: 60, label: "Building your 12-week roadmap with AI..." },
];

export default function GeneratingPage() {
  const router = useRouter();
  const [pct, setPct] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const submitted = useRef(false);
  const apiComplete = useRef(false);

  // Progress counter — pauses at 55 until the fetch starts, pauses at 92 until API done
  useEffect(() => {
    const iv = setInterval(() => {
      setPct(p => {
        if (p >= 100) { clearInterval(iv); return 100; }
        if (p >= 92 && !apiComplete.current) return p;
        if (p >= 55 && !submitted.current) return p;
        return p + 1;
      });
    }, 80);
    return () => clearInterval(iv);
  }, []);

  // Kick off onboarding API call at 55%
  useEffect(() => {
    if (pct < 55 || submitted.current) return;
    submitted.current = true;

    const raw = localStorage.getItem("sf_onboarding");
    const data = raw ? JSON.parse(raw) : {};

    fetch("/api/onboarding", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        goal:     data.goal     ?? "health",
        sex:      data.sex      ?? "other",
        age:      data.age      ?? 28,
        height:   data.height   ?? 170,
        weight:   data.weight   ?? 70,
        activity: data.activity ?? "mod",
        kit:      data.kit      ?? ["body"],
        watch:    data.watch    ?? null,
      }),
    })
      .then(r => r.ok ? r.json() : Promise.reject())
      .then(({ plan }) => {
        localStorage.removeItem("sf_onboarding");
        if (plan) localStorage.setItem("sf_plan", JSON.stringify(plan));
        apiComplete.current = true; // releases counter from 92 → 100
      })
      .catch(() => {
        apiComplete.current = true; // unblock counter so error is visible
        setError("Something went wrong. Please try again.");
      });
  }, [pct]);

  const label = [...PHASES].reverse().find(p => pct >= p.at)?.label ?? PHASES[0].label;

  return (
    <div style={{ height: "100dvh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "var(--bg)", gap: 28, padding: 30 }}>
      <Ring size={160} stroke={12} value={pct / 100} glow>
        <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 40, color: "var(--text)" }}>
          {pct}<span style={{ fontSize: 18, color: "var(--text-3)" }}>%</span>
        </span>
      </Ring>

      <div style={{ textAlign: "center" }}>
        <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 24, color: "var(--text)", marginBottom: 8 }}>
          Building your plan
        </div>
        {error ? (
          <div style={{ fontFamily: "var(--font-sans)", fontSize: 14, color: "#ff5c5c" }}>{error}</div>
        ) : (
          <div style={{ fontFamily: "var(--font-sans)", fontWeight: 500, fontSize: 15, color: "var(--text-2)", minHeight: 22, transition: "opacity .4s" }}>
            {pct < 100 ? label : ""}
          </div>
        )}
      </div>

      {pct >= 100 && !error && (
        <button onClick={() => router.push("/onboarding/reveal")} style={{
          display: "inline-flex", alignItems: "center", height: 56, padding: "0 28px", borderRadius: 999,
          background: "var(--accent)", color: "var(--accent-ink)",
          fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: 17, border: "none", cursor: "pointer",
          boxShadow: "0 10px 28px -10px var(--accent)", animation: "sf-fade .4s ease",
        }}>
          See my plan
        </button>
      )}

      {error && (
        <button onClick={() => { submitted.current = false; apiComplete.current = false; setError(null); setPct(50); }} style={{
          display: "inline-flex", alignItems: "center", height: 48, padding: "0 24px", borderRadius: 999,
          background: "var(--surface)", color: "var(--text)",
          fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: 15, border: "1px solid var(--line)", cursor: "pointer",
        }}>
          Retry
        </button>
      )}
    </div>
  );
}
