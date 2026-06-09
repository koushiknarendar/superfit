import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { db, users, fitnessPlans } from "@/lib/db";
import { eq, and } from "drizzle-orm";
import PlanClient from "./client";

type Exercise = { name: string; sets: number; reps: string; rest: string; notes?: string };
type Session = { day: string; title: string; durationMinutes: number; exercises: Exercise[] };
type Week = { week: number; theme?: string; sessions: Session[] };
type PlanData = {
  title?: string;
  description?: string;
  durationWeeks?: number;
  sessionsPerWeek?: number;
  avgSessionMinutes?: number;
  weeks?: Week[];
};

export default async function PlanPage() {
  const { userId: clerkId } = await auth();
  if (!clerkId) redirect("/sign-in");

  const [user] = await db.select().from(users).where(eq(users.clerkId, clerkId)).limit(1);
  if (!user) redirect("/onboarding");

  const [plan] = await db
    .select()
    .from(fitnessPlans)
    .where(and(eq(fitnessPlans.userId, user.id), eq(fitnessPlans.isActive, true)))
    .limit(1);

  const planData = (plan?.planData ?? null) as PlanData | null;

  if (!planData?.weeks?.length) {
    return (
      <div style={{ minHeight: "100dvh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "0 24px", gap: 16, textAlign: "center" }}>
        <div style={{ width: 64, height: 64, borderRadius: 22, background: "var(--surface-2)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <span style={{ fontSize: 32 }}>🏋️</span>
        </div>
        <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 24, letterSpacing: "-.03em", color: "var(--text)" }}>
          No plan yet
        </div>
        <div style={{ fontFamily: "var(--font-sans)", fontWeight: 500, fontSize: 15, color: "var(--text-2)", maxWidth: 280 }}>
          Complete the setup to generate your personalised AI fitness plan.
        </div>
        <a href="/onboarding" style={{
          display: "inline-flex", alignItems: "center", height: 52, padding: "0 24px", borderRadius: 999,
          background: "var(--accent)", color: "var(--accent-ink)",
          fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: 16,
          textDecoration: "none", boxShadow: "0 8px 24px -8px color-mix(in srgb, var(--accent) 70%, transparent)",
        }}>
          Set up my plan
        </a>
      </div>
    );
  }

  return (
    <PlanClient
      title={planData.title ?? "My Plan"}
      description={planData.description ?? ""}
      sessionsPerWeek={planData.sessionsPerWeek ?? 4}
      durationWeeks={planData.durationWeeks ?? 4}
      avgSessionMinutes={planData.avgSessionMinutes ?? 45}
      weeks={planData.weeks}
    />
  );
}
