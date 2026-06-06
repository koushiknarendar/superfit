"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Icon } from "@/components/sf/icon";
import { OnboardingShell } from "@/components/sf/onboarding-shell";

const EQUIPMENT = [
  { id: "body",       label: "Bodyweight",       icon: "body",       tone: "#18E39A" },
  { id: "dumbbell",   label: "Dumbbells",         icon: "dumbbell",   tone: "#C7FF3C" },
  { id: "kettlebell", label: "Kettlebell",        icon: "kettlebell", tone: "#FF6A3D" },
  { id: "band",       label: "Resistance bands",  icon: "band",       tone: "#3A82FF" },
  { id: "bench",      label: "Bench",             icon: "bench",      tone: "#8A6BFF" },
  { id: "bike",       label: "Bike / cardio",     icon: "bike",       tone: "#FF4D88" },
] as const;

export default function EquipmentPage() {
  const router = useRouter();
  const [kit, setKit] = useState<string[]>(["body", "dumbbell"]);
  const toggle = (id: string) => setKit(k => k.includes(id) ? k.filter(x => x !== id) : [...k, id]);

  function next() {
    const prev = JSON.parse(localStorage.getItem("sf_onboarding") ?? "{}");
    localStorage.setItem("sf_onboarding", JSON.stringify({ ...prev, kit }));
    router.push("/onboarding/wearable");
  }

  return (
    <OnboardingShell step={4} title="What can you train with?" subtitle="Tap everything you have access to."
      backHref="/onboarding/activity" onNext={next} disabled={kit.length === 0}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        {EQUIPMENT.map(eq => {
          const on = kit.includes(eq.id);
          return (
            <button key={eq.id} onClick={() => toggle(eq.id)} style={{
              position: "relative", padding: 0, borderRadius: "var(--r)", cursor: "pointer",
              overflow: "hidden", height: 128,
              border: on ? "1.5px solid var(--accent)" : "1px solid var(--line)",
              background: "var(--surface)", transition: "all .15s",
            }}>
              <div style={{ position: "absolute", inset: 0, background: `radial-gradient(120% 90% at 70% 10%, color-mix(in srgb, ${eq.tone} 26%, transparent), transparent 60%)` }} />
              <div style={{ position: "absolute", top: 12, right: 12, width: 24, height: 24, borderRadius: 99, border: on ? "none" : "2px solid var(--line-strong)", background: on ? "var(--accent)" : "rgba(0,0,0,.2)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                {on && <Icon name="check" size={14} color="var(--accent-ink)" sw={3} />}
              </div>
              <div style={{ position: "absolute", left: 14, top: 16 }}>
                <Icon name={eq.icon as any} size={40} color={eq.tone} sw={1.6} />
              </div>
              <div style={{ position: "absolute", left: 14, bottom: 13, textAlign: "left" }}>
                <div style={{ fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: 14.5, color: "var(--text)" }}>{eq.label}</div>
              </div>
            </button>
          );
        })}
      </div>
    </OnboardingShell>
  );
}
