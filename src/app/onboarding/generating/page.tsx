"use client";
import { useEffect, useState } from "react";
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

  useEffect(() => {
    const iv = setInterval(() => {
      setPct(p => {
        if (p >= 100) { clearInterval(iv); return 100; }
        return p + 2;
      });
    }, 60);
    return () => clearInterval(iv);
  }, []);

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
        <div style={{ fontFamily: "var(--font-sans)", fontWeight: 500, fontSize: 15, color: "var(--text-2)", minHeight: 22, transition: "opacity .4s" }}>
          {label}
        </div>
      </div>

      {pct >= 100 && (
        <button onClick={() => router.push("/onboarding/reveal")} style={{
          display: "inline-flex", alignItems: "center", height: 56, padding: "0 28px", borderRadius: 999,
          background: "var(--accent)", color: "var(--accent-ink)",
          fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: 17, border: "none", cursor: "pointer",
          boxShadow: "0 10px 28px -10px var(--accent)", animation: "sf-fade .4s ease",
        }}>
          See my plan
        </button>
      )}
    </div>
  );
}
