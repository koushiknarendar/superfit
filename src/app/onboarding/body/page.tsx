"use client";
import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Icon } from "@/components/sf/icon";
import { SFCard, SFLabel } from "@/components/sf/ui";
import { OnboardingShell } from "@/components/sf/onboarding-shell";

function Stepper({ value, set, min, max, step = 1, unit }: {
  value: number; set: (v: number) => void; min: number; max: number; step?: number; unit: string;
}) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editing) inputRef.current?.select();
  }, [editing]);

  const adj = (d: number) => set(Math.max(min, Math.min(max, parseFloat((value + d).toFixed(1)))));

  function startEdit() {
    setDraft(String(value));
    setEditing(true);
  }

  function commit() {
    const n = parseFloat(draft);
    if (!isNaN(n) && n >= min && n <= max) set(parseFloat(n.toFixed(1)));
    setEditing(false);
  }

  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
      <button onClick={() => adj(-step)} style={{ width: 44, height: 44, borderRadius: 14, border: "1px solid var(--line)", background: "var(--surface-2)", color: "var(--text)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Icon name="minus" size={18} sw={2.4} />
      </button>

      <div style={{ display: "flex", alignItems: "baseline", gap: 5 }}>
        {editing ? (
          <input
            ref={inputRef}
            type="number"
            value={draft}
            onChange={e => setDraft(e.target.value)}
            onBlur={commit}
            onKeyDown={e => { if (e.key === "Enter") { commit(); (e.target as HTMLInputElement).blur(); } }}
            style={{
              fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 40,
              letterSpacing: "-.03em", color: "var(--accent)",
              background: "none", border: "none", outline: "none",
              width: 90, textAlign: "center", padding: 0,
              appearance: "textfield",
              MozAppearance: "textfield",
            }}
          />
        ) : (
          <span
            onClick={startEdit}
            style={{
              fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 40,
              letterSpacing: "-.03em", color: "var(--text)", cursor: "text",
              borderBottom: "2px dashed var(--line-strong)", paddingBottom: 2,
            }}
          >
            {value}
          </span>
        )}
        <span style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 16, color: "var(--text-3)" }}>{unit}</span>
      </div>

      <button onClick={() => adj(step)} style={{ width: 44, height: 44, borderRadius: 14, border: "1px solid var(--line)", background: "var(--surface-2)", color: "var(--text)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Icon name="plus" size={18} sw={2.4} />
      </button>
    </div>
  );
}

export default function BodyPage() {
  const router = useRouter();
  const [sex, setSex] = useState("female");
  const [age, setAge] = useState(28);
  const [height, setHeight] = useState(168);
  const [weight, setWeight] = useState(64);

  function next() {
    const prev = JSON.parse(localStorage.getItem("sf_onboarding") ?? "{}");
    localStorage.setItem("sf_onboarding", JSON.stringify({ ...prev, sex, age, height, weight }));
    router.push("/onboarding/activity");
  }

  return (
    <OnboardingShell step={2} title="Tell us about you" subtitle="Tap any number to type it directly."
      backHref="/onboarding/goals" onNext={next}>
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <div style={{ display: "flex", gap: 10 }}>
          {[["female", "Female"], ["male", "Male"], ["other", "Other"]].map(([v, l]) => (
            <button key={v} onClick={() => setSex(v)} style={{
              flex: 1, height: 50, borderRadius: 14, cursor: "pointer",
              fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: 14,
              background: sex === v ? "var(--text)" : "var(--surface)",
              color: sex === v ? "var(--bg)" : "var(--text-2)",
              border: sex === v ? "none" : "1px solid var(--line)", transition: "all .15s",
            }}>{l}</button>
          ))}
        </div>

        <SFCard>
          <SFLabel style={{ marginBottom: 14 }}>Age</SFLabel>
          <Stepper value={age} set={setAge} min={14} max={90} unit="years" />
        </SFCard>

        <SFCard>
          <SFLabel style={{ marginBottom: 14 }}>Height</SFLabel>
          <Stepper value={height} set={setHeight} min={130} max={220} unit="cm" />
        </SFCard>

        <SFCard>
          <SFLabel style={{ marginBottom: 14 }}>Weight</SFLabel>
          <Stepper value={weight} set={setWeight} min={35} max={180} step={0.5} unit="kg" />
        </SFCard>
      </div>
    </OnboardingShell>
  );
}
