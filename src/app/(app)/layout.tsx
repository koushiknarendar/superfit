import { BottomNav } from "@/components/sf/bottom-nav";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ minHeight: "100dvh", background: "var(--bg)", position: "relative" }}>
      <div style={{ paddingBottom: 96 }}>{children}</div>
      <BottomNav />
    </div>
  );
}
