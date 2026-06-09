import Anthropic from "@anthropic-ai/sdk";
import { auth, clerkClient } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { users, bodyProfiles, fitnessGoals, userEquipment, wearableConnections, fitnessPlans } from "@/lib/db/schema";
import { eq, and } from "drizzle-orm";

export interface OnboardingPayload {
  goal: string;         // lose | build | endure | health | flex | tone
  sex: string;          // female | male | other
  age: number;
  height: number;       // cm
  weight: number;       // kg
  activity: string;     // low | mod | high | athlete
  kit: string[];        // body | dumbbell | kettlebell | band | bench | bike
  watch: string | null;
}

const GOAL_MAP: Record<string, string> = {
  lose: "lose_weight", build: "gain_muscle", endure: "improve_endurance",
  health: "maintain_fitness", flex: "improve_flexibility", tone: "maintain_fitness",
};
const ACTIVITY_MAP: Record<string, string> = {
  low: "sedentary", mod: "lightly_active", high: "very_active", athlete: "extremely_active",
};

const PLAN_PROMPT = (p: OnboardingPayload) => `You are an elite personal trainer. Generate a personalised 4-week fitness plan as valid JSON.

User profile:
- Age: ${p.age}, Gender: ${p.sex}
- Height: ${p.height} cm, Weight: ${p.weight} kg
- Activity level: ${ACTIVITY_MAP[p.activity] ?? "lightly_active"}
- Primary goal: ${GOAL_MAP[p.goal] ?? "maintain_fitness"}
- Available equipment: ${p.kit.join(", ") || "bodyweight only"}

Return ONLY a JSON object with this exact shape (no markdown, no commentary):
{
  "title": "short plan name (3-5 words)",
  "description": "one sentence describing the plan approach",
  "durationWeeks": 4,
  "sessionsPerWeek": 4,
  "avgSessionMinutes": 45,
  "weeks": [
    {
      "week": 1,
      "theme": "Foundation",
      "sessions": [
        {
          "day": "Mon",
          "title": "Session name",
          "durationMinutes": 45,
          "exercises": [
            { "name": "Exercise name", "sets": 3, "reps": "8-12", "rest": "60s", "notes": "optional cue" }
          ]
        }
      ]
    }
  ]
}

Rules:
- Only include exercises possible with the available equipment
- Match intensity to the activity level
- Align exercises with the primary goal
- Provide exactly 4 weeks (week 1-4)
- 3-5 workout sessions per week; rest days have an empty exercises array
- Each workout session: 4-6 exercises
- Return only valid JSON, nothing else`;

export async function POST(req: Request) {
  const { userId } = await auth();
  if (!userId) return NextResponse.json({ error: "Unauthenticated" }, { status: 401 });

  const payload: OnboardingPayload = await req.json();

  // Ensure user row exists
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

  // Wearable connection
  if (payload.watch) {
    await db.insert(wearableConnections).values({
      userId: dbUserId,
      provider: payload.watch as "google" | "apple",
    }).onConflictDoNothing();
  }

  // Generate AI plan inline (no internal HTTP hop)
  let plan: Record<string, unknown> | null = null;
  try {
    const anthropic = new Anthropic();
    const message = await anthropic.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 4096,
      messages: [{ role: "user", content: PLAN_PROMPT(payload) }],
    });

    const raw = message.content[0].type === "text" ? message.content[0].text : "";
    const cleaned = raw.replace(/^```(?:json)?\s*/m, "").replace(/\s*```\s*$/m, "").trim();
    plan = JSON.parse(cleaned) as Record<string, unknown>;

    // Deactivate existing plans and save new one
    await db.update(fitnessPlans)
      .set({ isActive: false })
      .where(and(eq(fitnessPlans.userId, dbUserId), eq(fitnessPlans.isActive, true)));

    await db.insert(fitnessPlans).values({
      userId: dbUserId,
      type: "ai",
      title: plan.title as string,
      description: plan.description as string,
      planData: plan,
      isActive: true,
    });
  } catch (err) {
    console.error("Plan generation failed:", err);
    // Onboarding still completes; user can regenerate later
  }

  // Mark onboarding complete
  await db.update(users).set({ onboardingComplete: true, updatedAt: new Date() }).where(eq(users.id, dbUserId));

  const clerk = await clerkClient();
  await clerk.users.updateUserMetadata(userId, { publicMetadata: { onboardingComplete: true } });

  return NextResponse.json({ ok: true, plan });
}
