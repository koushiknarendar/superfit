"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Icon } from "@/components/sf/icon";
import { OnboardingShell } from "@/components/sf/onboarding-shell";

const LEVELS = [
  { id: "low",     label: "Mostly sedentary", sub: "Desk job, little exercise",    icon: "walk"  },
  { id: "mod",     label: "Lightly active",   sub: "Move daily, train 1-3x/week",  icon: "run"   },
  { id: "high",    label: "Very active",      sub: "Train 4-6x/week",              icon: "flame" },
  { id: "athlete", label: "Athlete",          sub: "Daily intense training",        icon: "bolt"  },
] as const;

export default function ActivityPage() {
  const router = useRouter();
  const [activity, setActivity] = useState("mod");

  function next() {
    const prev = JSON.parse(localStorage.getItem("sf_onboarding") ?? "{}");
    localStorage.setItem("sf_onboarding", JSON.stringify({ ...prev, activity }));
    router.push("/onboarding/equipment");
  }

  return (
    <OnboardingShell step={3} title="How active are you?" subtitle="Be honest. We calibrate from here."
      backHref="/onboarding/body" onNext={next}>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {LEVELS.map(l => {
          const on = activity === l.id;
          return (
            <button key={l.id} onClick={() => setActivity(l.id)} style={{
              display: "flex", alignItems: "center", gap: 14, padding: 16, borderRadius: "var(--r)",
              cursor: "pointer", textAlign: "left", width: "100%",
              background: on ? "color-mix(in srgb, var(--accent) 12%, var(--surface))" : "var(--surface)",
              border: on ? "1.5px solid var(--accent)" : "1px solid var(--line)", transition: "all .15s",
            }}>
              <div style={{ width: 44, height: 44, borderRadius: 13, background: on ? "var(--accent)" : "var(--surface-2)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Icon name={l.icon as any} size={21} color={on ? "var(--accent-ink)" : "var(--text)"} sw={1.8} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: 15.5, color: "var(--text)" }}>{l.label}</div>
                <div style={{ fontFamily: "var(--font-sans)", fontWeight: 500, fontSize: 12.5, color: "var(--text-3)" }}>{l.sub}</div>
              </div>
              <div style={{ width: 22, height: 22, borderRadius: 99, border: on ? "none" : "2px solid var(--line-strong)", background: on ? "var(--accent)" : "transparent", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                {on && <Icon name="check" size={13} color="var(--accent-ink)" sw={3} />}
              </div>
            </button>
          );
        })}
      </div>
    </OnboardingShell>
  );
}
