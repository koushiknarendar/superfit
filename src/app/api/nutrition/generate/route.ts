import Anthropic from "@anthropic-ai/sdk";
import { auth } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";
import { db, users, bodyProfiles, fitnessGoals } from "@/lib/db";
import { eq } from "drizzle-orm";

const client = new Anthropic();

export async function POST(req: NextRequest) {
  const { userId: clerkId } = await auth();
  if (!clerkId) return NextResponse.json({ error: "Unauthenticated" }, { status: 401 });

  const { mood, location, availability } = await req.json();

  const [user] = await db.select().from(users).where(eq(users.clerkId, clerkId)).limit(1);
  const [profile] = user
    ? await db.select().from(bodyProfiles).where(eq(bodyProfiles.userId, user.id)).limit(1)
    : [null];
  const [goal] = user
    ? await db.select().from(fitnessGoals).where(eq(fitnessGoals.userId, user.id)).limit(1)
    : [null];

  const dietary = profile?.dietaryPreferences?.join(", ") || "no restrictions";
  const primaryGoal = goal?.primaryGoal?.replace(/_/g, " ") || "general fitness";
  const weightKg = profile?.weightKg;

  const prompt = `You are a nutritionist AI. Generate exactly 3 practical meal suggestions.

User context:
- Feeling: ${mood}
- Location: ${location}
- Fitness goal: ${primaryGoal}
- Dietary preferences: ${dietary}
${weightKg ? `- Weight: ${weightKg}kg` : ""}
${availability ? `- Available ingredients: ${availability}` : ""}

Return ONLY a valid JSON array (no markdown, no extra text) with exactly this structure:
[
  {
    "name": "Meal Name",
    "emoji": "🥗",
    "calories": 520,
    "protein": 42,
    "carbs": 48,
    "fat": 14,
    "prepTime": "20 min",
    "tags": ["High protein", "Balanced"],
    "steps": ["Step 1", "Step 2", "Step 3", "Step 4"]
  }
]

Make meals appropriate for the location (${location}). Return exactly 3 meals as a JSON array.`;

  try {
    const message = await client.messages.create({
      model: "claude-haiku-4-5-20251001",
      max_tokens: 1500,
      messages: [{ role: "user", content: prompt }],
    });

    const text = message.content[0].type === "text" ? message.content[0].text.trim() : "[]";
    const jsonStart = text.indexOf("[");
    const jsonEnd = text.lastIndexOf("]") + 1;
    const meals = JSON.parse(text.slice(jsonStart, jsonEnd));
    return NextResponse.json({ meals });
  } catch {
    return NextResponse.json({ error: "Failed to generate meal suggestions" }, { status: 500 });
  }
}
