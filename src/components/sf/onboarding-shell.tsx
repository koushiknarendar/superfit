"use client";
import React from "react";
import Link from "next/link";
import { Icon } from "./icon";
import { SFButton } from "./ui";

interface ShellProps {
  step: number;
  total?: number;
  title: string;
  subtitle: string;
  backHref: string;
  nextHref?: string;
  nextLabel?: string;
  onNext?: () => void;
  disabled?: boolean;
  children: React.ReactNode;
}

export function OnboardingShell({ step, total = 5, title, subtitle, backHref, nextHref, nextLabel = "Continue", onNext, disabled, children }: ShellProps) {
  const pct = (step / total) * 100;

  return (
    <div style={{ height: "100dvh", display: "flex", flexDirection: "column", background: "var(--bg)" }}>
      {/* progress bar + back */}
      <div style={{ padding: "64px 20px 8px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
          <Link href={backHref} style={{ width: 40, height: 40, borderRadius: 12, border: "1px solid var(--line)", background: "var(--surface)", color: "var(--text)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", textDecoration: "none", flexShrink: 0 }}>
            <Icon name="chevL" size={18} sw={2.4} />
          </Link>
          <div style={{ flex: 1, height: 6, borderRadius: 99, background: "var(--surface-2)", overflow: "hidden" }}>
            <div style={{ height: "100%", width: `${pct}%`, background: "var(--accent)", borderRadius: 99, transition: "width .3s" }} />
          </div>
          <span style={{ fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: 13, color: "var(--text-3)", flexShrink: 0 }}>{step}/{total}</span>
        </div>
        <h1 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 27, letterSpacing: "-.03em", color: "var(--text)", margin: "0 0 6px" }}>{title}</h1>
        <p style={{ fontFamily: "var(--font-sans)", fontWeight: 500, fontSize: 14.5, color: "var(--text-2)", margin: 0 }}>{subtitle}</p>
      </div>

      {/* scrollable content */}
      <div style={{ flex: 1, overflowY: "auto", padding: "16px 16px 8px" }}>
        {children}
      </div>

      {/* sticky CTA */}
      <div style={{ padding: "8px 16px 36px", borderTop: "1px solid var(--line)", background: "var(--bg)" }}>
        {nextHref ? (
          <Link href={disabled ? "#" : nextHref} style={{ textDecoration: "none", display: "block" }}>
            <SFButton full size="lg" iconR="arrowR" disabled={disabled}>{nextLabel}</SFButton>
          </Link>
        ) : (
          <SFButton full size="lg" iconR="arrowR" disabled={disabled} onClick={onNext}>{nextLabel}</SFButton>
        )}
      </div>
    </div>
  );
}
