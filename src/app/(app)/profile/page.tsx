import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { db, users, userEquipment, userPoints, workoutLogs } from "@/lib/db";
import { eq, count } from "drizzle-orm";
import ProfileClient from "./client";

export default async function ProfilePage() {
  const { userId: clerkId } = await auth();
  if (!clerkId) redirect("/sign-in");

  const [user] = await db.select().from(users).where(eq(users.clerkId, clerkId)).limit(1);
  if (!user) redirect("/onboarding");

  const [equipment, points, workoutCountResult] = await Promise.all([
    db.select().from(userEquipment).where(eq(userEquipment.userId, user.id)),
    db.select().from(userPoints).where(eq(userPoints.userId, user.id)).limit(1),
    db.select({ count: count() }).from(workoutLogs).where(eq(workoutLogs.userId, user.id)),
  ]);

  const streakDays = points[0]?.streakDays ?? 0;
  const workoutCount = workoutCountResult[0]?.count ?? 0;

  return (
    <ProfileClient
      name={user.name ?? user.email.split("@")[0]}
      email={user.email}
      equipment={equipment.map(e => ({ key: e.equipmentKey, name: e.name }))}
      streakDays={streakDays}
      workoutCount={workoutCount}
    />
  );
}
