import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { db, users, fitnessPlans } from "@/lib/db";
import { eq, and } from "drizzle-orm";
import DashboardClient from "./client";

export default async function DashboardPage() {
  const { userId: clerkId } = await auth();
  if (!clerkId) redirect("/sign-in");

  const [user] = await db.select().from(users).where(eq(users.clerkId, clerkId)).limit(1);
  if (!user) redirect("/onboarding");

  const [plan] = await db.select().from(fitnessPlans)
    .where(and(eq(fitnessPlans.userId, user.id), eq(fitnessPlans.isActive, true)))
    .limit(1);

  const planData = plan?.planData as {
    title?: string;
    week1?: { day: string; title: string; focus: string }[];
    weeks?: { week: number; sessions: { day: string; title: string; durationMinutes: number; exercises: unknown[] }[] }[];
  } | null;

  // Pick today's session from week 1
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const todayDay = days[new Date().getDay()];
  const week1 = planData?.weeks?.[0]?.sessions ?? [];
  const todaySession = week1.find(s => s.day === todayDay) ?? week1[0] ?? null;

  return (
    <DashboardClient
      name={user.name ?? user.email.split("@")[0]}
      planTitle={planData?.title ?? null}
      todaySession={todaySession ? {
        title: todaySession.title,
        durationMinutes: todaySession.durationMinutes,
        exerciseCount: Array.isArray(todaySession.exercises) ? todaySession.exercises.length : 0,
      } : null}
    />
  );
}
