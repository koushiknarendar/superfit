"use client";
import Link from "next/link";
import { Icon } from "@/components/sf/icon";
import { SFButton } from "@/components/sf/ui";

export default function Welcome() {
  return (
    <div style={{ height: "100dvh", display: "flex", flexDirection: "column", background: "var(--bg)", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: -120, right: -120, width: 360, height: 360, borderRadius: "50%", background: "radial-gradient(circle, color-mix(in srgb, var(--accent) 32%, transparent), transparent 65%)", filter: "blur(8px)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: -100, left: -140, width: 320, height: 320, borderRadius: "50%", background: "radial-gradient(circle, color-mix(in srgb, var(--accent) 14%, transparent), transparent 65%)", pointerEvents: "none" }} />

      <div style={{ position: "absolute", top: 60, left: 26, display: "flex", alignItems: "center", gap: 9, zIndex: 2 }}>
        <div style={{ width: 32, height: 32, borderRadius: 9, background: "var(--accent)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 6px 18px -6px var(--accent)" }}>
          <Icon name="bolt" size={20} color="var(--accent-ink)" fill="var(--accent-ink)" sw={1.5} />
        </div>
        <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 23, letterSpacing: "-.03em", color: "var(--text)" }}>Superfit</span>
      </div>

      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: "0 26px 36px", position: "relative", zIndex: 2 }}>
        <div style={{ marginBottom: 8 }}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "6px 12px", borderRadius: 999, background: "var(--surface-2)", border: "1px solid var(--line)", color: "var(--text-2)", fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 12.5 }}>
            <span style={{ width: 7, height: 7, borderRadius: 99, background: "var(--accent)" }} />
            Fitness, personalised for you
          </span>
        </div>

        <h1 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 46, lineHeight: 0.98, letterSpacing: "-.035em", color: "var(--text)", margin: "6px 0 14px" }}>
          Your body.<br />Your plan.<br /><span style={{ color: "var(--accent)" }}>Your people.</span>
        </h1>

        <p style={{ fontFamily: "var(--font-sans)", fontWeight: 500, fontSize: 16, lineHeight: 1.5, color: "var(--text-2)", margin: "0 0 28px", maxWidth: 320 }}>
          A fitness plan built around your body, your day, and your goals with a community that keeps you moving.
        </p>

        <Link href="/onboarding/goals" style={{ textDecoration: "none" }}>
          <SFButton full size="lg" iconR="arrowR">Get started</SFButton>
        </Link>

        <Link href="/dashboard" style={{ marginTop: 14, textAlign: "center", fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 15, color: "var(--text-2)", textDecoration: "none", display: "block" }}>
          I already have an account
        </Link>
      </div>
    </div>
  );
}
