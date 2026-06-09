"use client";
import { Icon } from "@/components/sf/icon";

export default function TrainPage() {
  return (
    <div>
      <div style={{ padding: "60px 18px 14px" }}>
        <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 28, letterSpacing: "-.03em", color: "var(--text)", marginBottom: 4 }}>
          Train
        </div>
        <div style={{ fontFamily: "var(--font-sans)", fontWeight: 500, fontSize: 13.5, color: "var(--text-3)" }}>
          Follow-along workout sessions
        </div>
      </div>

      <div style={{ padding: "0 16px" }}>
        <div style={{
          borderRadius: "var(--r)", border: "1px solid var(--line)", background: "var(--surface)",
          padding: "48px 24px", display: "flex", flexDirection: "column", alignItems: "center",
          textAlign: "center", gap: 14,
        }}>
          <div style={{ width: 64, height: 64, borderRadius: 22, background: "color-mix(in srgb, var(--accent) 15%, var(--surface-2))", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Icon name="play" size={30} color="var(--accent)" sw={2} />
          </div>
          <div>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 20, color: "var(--text)", marginBottom: 6 }}>
              Sessions coming soon
            </div>
            <div style={{ fontFamily: "var(--font-sans)", fontWeight: 500, fontSize: 14, color: "var(--text-3)", lineHeight: 1.5, maxWidth: 260 }}>
              Video-guided workout sessions with your coach will appear here.
            </div>
          </div>
        </div>
      </div>

      <div style={{ height: 16 }} />
    </div>
  );
}
