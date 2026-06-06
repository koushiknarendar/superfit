"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Icon } from "@/components/sf/icon";
import { OnboardingShell } from "@/components/sf/onboarding-shell";

const DEVICES = [
  { id: "apple",  label: "Apple Watch",         sub: "Health and Workouts",  icon: "apple"  },
  { id: "google", label: "Wear OS / Google Fit", sub: "Steps and Heart rate", icon: "google" },
] as const;

export default function WearablePage() {
  const router = useRouter();
  const [watch, setWatch] = useState<string | null>(null);

  function next() {
    const prev = JSON.parse(localStorage.getItem("sf_onboarding") ?? "{}");
    localStorage.setItem("sf_onboarding", JSON.stringify({ ...prev, watch }));
    router.push("/onboarding/generating");
  }

  return (
    <OnboardingShell step={5} title="Sync your activity" subtitle="Auto-track steps, heart rate and workouts."
      backHref="/onboarding/equipment" onNext={next} nextLabel="Build my plan">
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {DEVICES.map(d => {
          const on = watch === d.id;
          return (
            <button key={d.id} onClick={() => setWatch(on ? null : d.id)} style={{
              display: "flex", alignItems: "center", gap: 14, padding: 18, borderRadius: "var(--r)",
              cursor: "pointer", textAlign: "left", width: "100%",
              background: on ? "color-mix(in srgb, var(--accent) 12%, var(--surface))" : "var(--surface)",
              border: on ? "1.5px solid var(--accent)" : "1px solid var(--line)", transition: "all .15s",
            }}>
              <div style={{ width: 48, height: 48, borderRadius: 14, background: "var(--surface-2)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Icon name={d.icon as any} size={26} color="var(--text)" />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: 16, color: "var(--text)" }}>{d.label}</div>
                <div style={{ fontFamily: "var(--font-sans)", fontWeight: 500, fontSize: 13, color: "var(--text-3)" }}>{d.sub}</div>
              </div>
              <span style={{ fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: 13, color: on ? "var(--accent)" : "var(--text-2)", flexShrink: 0 }}>
                {on ? "Connected" : "Connect"}
              </span>
            </button>
          );
        })}

        <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "4px 0", marginTop: 4 }}>
          <Icon name="info" size={16} color="var(--text-3)" />
          <span style={{ fontFamily: "var(--font-sans)", fontWeight: 500, fontSize: 13, color: "var(--text-3)" }}>
            You can skip and add this anytime in Settings.
          </span>
        </div>
      </div>
    </OnboardingShell>
  );
}
