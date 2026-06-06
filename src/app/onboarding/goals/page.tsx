"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Icon } from "@/components/sf/icon";
import { OnboardingShell } from "@/components/sf/onboarding-shell";

const GOALS = [
  { id: "lose",   label: "Lose fat",     icon: "flame",    sub: "Trim and define" },
  { id: "build",  label: "Build muscle", icon: "dumbbell", sub: "Gain strength" },
  { id: "endure", label: "Endurance",    icon: "run",      sub: "Run and ride further" },
  { id: "health", label: "Stay healthy", icon: "heart",    sub: "Move and feel good" },
  { id: "flex",   label: "Mobility",     icon: "body",     sub: "Flexible and supple" },
  { id: "tone",   label: "Tone up",      icon: "bolt",     sub: "Lean athletic look" },
] as const;

export default function GoalsPage() {
  const router = useRouter();
  const [goal, setGoal] = useState("lose");

  function next() {
    const prev = JSON.parse(localStorage.getItem("sf_onboarding") ?? "{}");
    localStorage.setItem("sf_onboarding", JSON.stringify({ ...prev, goal }));
    router.push("/onboarding/body");
  }

  return (
    <OnboardingShell step={1} title="What brings you here?" subtitle="Pick your main goal. You can change it later."
      backHref="/onboarding" onNext={next}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        {GOALS.map(g => {
          const on = goal === g.id;
          return (
            <button key={g.id} onClick={() => setGoal(g.id)} style={{
              textAlign: "left", padding: 16, borderRadius: "var(--r)", cursor: "pointer",
              background: on ? "color-mix(in srgb, var(--accent) 14%, var(--surface))" : "var(--surface)",
              border: on ? "1.5px solid var(--accent)" : "1px solid var(--line)", transition: "all .15s",
            }}>
              <div style={{ width: 44, height: 44, borderRadius: 13, background: on ? "var(--accent)" : "var(--surface-2)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 12 }}>
                <Icon name={g.icon as any} size={22} color={on ? "var(--accent-ink)" : "var(--text)"} sw={1.9} />
              </div>
              <div style={{ fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: 15.5, color: "var(--text)" }}>{g.label}</div>
              <div style={{ fontFamily: "var(--font-sans)", fontWeight: 500, fontSize: 12.5, color: "var(--text-3)", marginTop: 2 }}>{g.sub}</div>
            </button>
          );
        })}
      </div>
    </OnboardingShell>
  );
}
