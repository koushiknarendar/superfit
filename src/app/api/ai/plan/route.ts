import Anthropic from "@anthropic-ai/sdk";
import { auth, clerkClient } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { users, bodyProfiles, fitnessGoals, userEquipment, fitnessPlans } from "@/lib/db/schema";
import { eq, and } from "drizzle-orm";

const client = new Anthropic();

export interface PlanSummary {
  title: string;
  description: string;
  durationWeeks: number;
  sessionsPerWeek: number;
  avgSessionMinutes: number;
  week1: { day: string; title: string; focus: string }[];
}

export async function POST() {
  const { userId: clerkId } = await auth();
  if (!clerkId) return NextResponse.json({ error: "Unauthenticated" }, { status: 401 });

  let [dbUser] = await db.select().from(users).where(eq(users.clerkId, clerkId)).limit(1);
  if (!dbUser) {
    const clerk = await clerkClient();
    const clerkUser = await clerk.users.getUser(clerkId);
    const email = clerkUser.emailAddresses[0]?.emailAddress ?? "";
    const name = [clerkUser.firstName, clerkUser.lastName].filter(Boolean).join(" ") || null;
    await db.insert(users).values({ clerkId: clerkId, email, name, avatarUrl: clerkUser.imageUrl });
    [dbUser] = await db.select().from(users).where(eq(users.clerkId, clerkId)).limit(1);
  }
  if (!dbUser) return NextResponse.json({ error: "User not found" }, { status: 500 });

  const uid = dbUser.id;

  const [profile] = await db.select().from(bodyProfiles).where(eq(bodyProfiles.userId, uid)).limit(1);
  const [goal] = await db.select().from(fitnessGoals).where(eq(fitnessGoals.userId, uid)).limit(1);
  const equipment = await db.select().from(userEquipment).where(eq(userEquipment.userId, uid));

  const kit = equipment.map(e => e.equipmentKey).join(", ") || "bodyweight only";

  const prompt = `You are an elite personal trainer. Generate a personalised 4-week fitness plan as valid JSON.

User profile:
- Age: ${profile?.age ?? 28}, Gender: ${profile?.gender ?? "unspecified"}
- Height: ${profile?.heightCm ?? 170} cm, Weight: ${profile?.weightKg ?? 70} kg
- Activity level: ${profile?.activityLevel ?? "lightly_active"}
- Primary goal: ${goal?.primaryGoal ?? "maintain_fitness"}
- Available equipment: ${kit}

Return ONLY a JSON object with this exact shape (no markdown, no commentary):
{
  "title": "short plan name (3-5 words)",
  "description": "one sentence describing the plan approach",
  "durationWeeks": 12,
  "sessionsPerWeek": 4,
  "avgSessionMinutes": 45,
  "week1": [
    { "day": "Mon", "title": "Session name", "focus": "muscle groups or type" },
    { "day": "Wed", "title": "Session name", "focus": "muscle groups or type" },
    { "day": "Fri", "title": "Session name", "focus": "muscle groups or type" },
    { "day": "Sun", "title": "Session name", "focus": "muscle groups or type" }
  ],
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
- Only include exercises possible with the user's available equipment
- Match intensity to activity level
- Align exercises with the primary goal
- Provide 4 weeks of sessions (week 1-4)
- Each session: 4-6 exercises
- Return only valid JSON, nothing else`;

  const message = await client.messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: 4096,
    messages: [{ role: "user", content: prompt }],
  });

  const raw = message.content[0].type === "text" ? message.content[0].text : "";
  const planData = JSON.parse(raw) as PlanSummary & { weeks: unknown[] };

  // deactivate any existing plans
  await db.update(fitnessPlans)
    .set({ isActive: false })
    .where(and(eq(fitnessPlans.userId, uid), eq(fitnessPlans.isActive, true)));

  await db.insert(fitnessPlans).values({
    userId: uid,
    type: "ai",
    title: planData.title,
    description: planData.description,
    planData: planData as unknown as Record<string, unknown>,
    isActive: true,
  });

  const summary: PlanSummary = {
    title: planData.title,
    description: planData.description,
    durationWeeks: planData.durationWeeks,
    sessionsPerWeek: planData.sessionsPerWeek,
    avgSessionMinutes: planData.avgSessionMinutes,
    week1: planData.week1,
  };

  return NextResponse.json(summary);
}
