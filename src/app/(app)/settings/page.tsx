import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { db, users, bodyProfiles } from "@/lib/db";
import { eq } from "drizzle-orm";
import SettingsClient from "./client";

export default async function SettingsPage() {
  const { userId: clerkId } = await auth();
  if (!clerkId) redirect("/sign-in");

  const [user] = await db.select().from(users).where(eq(users.clerkId, clerkId)).limit(1);
  if (!user) redirect("/onboarding");

  const [profile] = await db.select().from(bodyProfiles).where(eq(bodyProfiles.userId, user.id)).limit(1);

  return (
    <SettingsClient
      bodyProfile={profile ? {
        heightCm: profile.heightCm ?? null,
        weightKg: profile.weightKg ?? null,
        age: profile.age ?? null,
        gender: profile.gender ?? null,
        bodyType: profile.bodyType ?? null,
        activityLevel: profile.activityLevel ?? null,
      } : null}
    />
  );
}
