import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { db, users, fitnessPlans } from "@/lib/db";
import { eq, and } from "drizzle-orm";
import CoachClient from "./client";

export default async function CoachPage() {
  const { userId: clerkId } = await auth();
  if (!clerkId) redirect("/sign-in");

  const [user] = await db.select().from(users).where(eq(users.clerkId, clerkId)).limit(1);
  if (!user) redirect("/onboarding");

  const [plan] = await db.select().from(fitnessPlans)
    .where(and(eq(fitnessPlans.userId, user.id), eq(fitnessPlans.isActive, true)))
    .limit(1);

  const planData = plan?.planData as {
    title?: string;
    weeks?: {
      week: number;
      theme?: string;
      sessions: { day: string; title: string; durationMinutes: number; exercises: { name: string; sets: number; reps: string; rest?: string }[] }[];
    }[];
  } | null;

  // Find today's session for the Log tab
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const todayDay = days[new Date().getDay()];
  const week1Sessions = planData?.weeks?.[0]?.sessions ?? [];
  const todaySession = week1Sessions.find(s => s.day === todayDay) ?? null;

  return (
    <CoachClient
      planTitle={planData?.title ?? null}
      weeks={planData?.weeks?.map(w => ({
        week: w.week,
        theme: w.theme ?? `Week ${w.week}`,
        sessions: w.sessions.map(s => ({
          day: s.day,
          exerciseCount: s.exercises?.length ?? 0,
          durationMinutes: s.durationMinutes,
        })),
      })) ?? []}
      todaySession={todaySession ? {
        title: todaySession.title,
        exercises: todaySession.exercises?.map(e => ({ name: e.name, sets: e.sets, reps: e.reps })) ?? [],
      } : null}
    />
  );
}
