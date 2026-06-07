import { auth, clerkClient } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { users, bodyProfiles, fitnessGoals, userEquipment, wearableConnections } from "@/lib/db/schema";
import { eq } from "drizzle-orm";

export interface OnboardingPayload {
  goal: string;         // lose | build | endure | health | flex | tone
  sex: string;          // female | male | other
  age: number;
  height: number;       // cm
  weight: number;       // kg
  activity: string;     // low | mod | high | athlete
  kit: string[];        // body | dumbbell | kettlebell | band | bench | bike
  watch: string | null; // apple | google | null
}

const GOAL_MAP: Record<string, string> = {
  lose: "lose_weight", build: "gain_muscle", endure: "improve_endurance",
  health: "maintain_fitness", flex: "improve_flexibility", tone: "maintain_fitness",
};
const ACTIVITY_MAP: Record<string, string> = {
  low: "sedentary", mod: "lightly_active", high: "very_active", athlete: "extremely_active",
};
const WEARABLE_MAP: Record<string, string> = { apple: "apple", google: "google" };

export async function POST(req: Request) {
  const { userId } = await auth();
  if (!userId) return NextResponse.json({ error: "Unauthenticated" }, { status: 401 });

  const payload: OnboardingPayload = await req.json();

  // Find the DB user — create if webhook hasn't fired yet
  let [dbUser] = await db.select().from(users).where(eq(users.clerkId, userId)).limit(1);
  if (!dbUser) {
    const clerk = await clerkClient();
    const clerkUser = await clerk.users.getUser(userId);
    const email = clerkUser.emailAddresses[0]?.emailAddress ?? "";
    const name = [clerkUser.firstName, clerkUser.lastName].filter(Boolean).join(" ") || null;
    await db.insert(users).values({ clerkId: userId, email, name, avatarUrl: clerkUser.imageUrl });
    [dbUser] = await db.select().from(users).where(eq(users.clerkId, userId)).limit(1);
  }
  if (!dbUser) return NextResponse.json({ error: "User not found" }, { status: 500 });

  const dbUserId = dbUser.id;

  // Upsert body profile
  const existing = await db.select().from(bodyProfiles).where(eq(bodyProfiles.userId, dbUserId)).limit(1);
  const profileData = {
    heightCm: payload.height,
    weightKg: payload.weight,
    age: payload.age,
    gender: payload.sex as "male" | "female" | "other" | "prefer_not_to_say",
    activityLevel: (ACTIVITY_MAP[payload.activity] ?? "lightly_active") as "sedentary" | "lightly_active" | "moderately_active" | "very_active" | "extremely_active",
    updatedAt: new Date(),
  };
  if (existing.length > 0) {
    await db.update(bodyProfiles).set(profileData).where(eq(bodyProfiles.userId, dbUserId));
  } else {
    await db.insert(bodyProfiles).values({ userId: dbUserId, ...profileData });
  }

  // Insert fitness goal
  await db.insert(fitnessGoals).values({
    userId: dbUserId,
    primaryGoal: (GOAL_MAP[payload.goal] ?? "maintain_fitness") as "lose_weight" | "gain_muscle" | "improve_endurance" | "improve_flexibility" | "maintain_fitness" | "sport_specific",
  });

  // Replace equipment
  await db.delete(userEquipment).where(eq(userEquipment.userId, dbUserId));
  if (payload.kit.length > 0) {
    await db.insert(userEquipment).values(payload.kit.map(k => ({ userId: dbUserId, equipmentKey: k, name: k })));
  }

  // Wearable connection if selected
  if (payload.watch && WEARABLE_MAP[payload.watch]) {
    await db.insert(wearableConnections).values({
      userId: dbUserId,
      provider: WEARABLE_MAP[payload.watch] as "google" | "apple",
    }).onConflictDoNothing();
  }

  // Mark onboarding complete on the user row
  await db.update(users).set({ onboardingComplete: true, updatedAt: new Date() }).where(eq(users.id, dbUserId));

  // Update Clerk session metadata so the middleware sees onboardingComplete immediately
  const clerk = await clerkClient();
  await clerk.users.updateUserMetadata(userId, { publicMetadata: { onboardingComplete: true } });

  // Generate AI plan (runs after profile is saved so the plan route can read it)
  const planRes = await fetch(new URL("/api/ai/plan", req.url), {
    method: "POST",
    headers: { cookie: req.headers.get("cookie") ?? "" },
  });
  const plan = planRes.ok ? await planRes.json() : null;

  return NextResponse.json({ ok: true, plan });
}
