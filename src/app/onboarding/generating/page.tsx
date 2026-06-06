"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Ring } from "@/components/sf/ui";

const PHASES = [
  { at: 0,  label: "Analysing your body metrics..." },
  { at: 35, label: "Matching workouts to your equipment..." },
  { at: 70, label: "Mapping your 12-week roadmap..." },
  { at: 95, label: "Almost there..." },
];

export default function GeneratingPage() {
  const router = useRouter();
  const [pct, setPct] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const submitted = useRef(false);

  useEffect(() => {
    const iv = setInterval(() => {
      setPct(p => {
        if (p >= 100) { clearInterval(iv); return 100; }
        // pause at 68 until the API call completes
        if (p >= 68 && !submitted.current) return p;
        return p + 2;
      });
    }, 60);
    return () => clearInterval(iv);
  }, []);

  // fire API call once pct hits 68
  useEffect(() => {
    if (pct < 68 || submitted.current) return;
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
      .then(r => {
        if (!r.ok) throw new Error("API error");
        localStorage.removeItem("sf_onboarding");
        // release the pct counter to finish
        setPct(p => Math.max(p, 69));
      })
      .catch(() => setError("Something went wrong. Please try again."));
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
            {label}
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
        <button onClick={() => { submitted.current = false; setError(null); setPct(60); }} style={{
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
