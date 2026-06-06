import {
  pgTable, text, integer, real, boolean, jsonb, timestamp, date,
  pgEnum, uuid, varchar, smallint
} from "drizzle-orm/pg-core";

// ── Enums ──────────────────────────────────────────────────────────────────────
export const subscriptionTierEnum = pgEnum("subscription_tier", ["free", "premium", "pro"]);
export const genderEnum = pgEnum("gender", ["male", "female", "other", "prefer_not_to_say"]);
export const activityLevelEnum = pgEnum("activity_level", ["sedentary", "lightly_active", "moderately_active", "very_active", "extremely_active"]);
export const primaryGoalEnum = pgEnum("primary_goal", ["lose_weight", "gain_muscle", "improve_endurance", "improve_flexibility", "maintain_fitness", "sport_specific"]);
export const difficultyEnum = pgEnum("difficulty", ["beginner", "intermediate", "advanced"]);
export const planTypeEnum = pgEnum("plan_type", ["ai", "expert"]);
export const mealTypeEnum = pgEnum("meal_type", ["breakfast", "lunch", "dinner", "snack"]);
export const reminderTypeEnum = pgEnum("reminder_type", ["water", "meal", "workout"]);
export const wearableProviderEnum = pgEnum("wearable_provider", ["google", "apple"]);
export const sessionStatusEnum = pgEnum("session_status", ["pending", "confirmed", "completed", "cancelled"]);

// ── Users ──────────────────────────────────────────────────────────────────────
export const users = pgTable("users", {
  id: uuid("id").primaryKey().defaultRandom(),
  clerkId: text("clerk_id").notNull().unique(),
  email: text("email").notNull(),
  name: text("name"),
  avatarUrl: text("avatar_url"),
  subscriptionTier: subscriptionTierEnum("subscription_tier").default("free").notNull(),
  stripeCustomerId: text("stripe_customer_id"),
  onboardingComplete: boolean("onboarding_complete").default(false).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// ── Body Profile ───────────────────────────────────────────────────────────────
export const bodyProfiles = pgTable("body_profiles", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  heightCm: real("height_cm"),
  weightKg: real("weight_kg"),
  age: smallint("age"),
  gender: genderEnum("gender"),
  bodyType: text("body_type"),            // ectomorph, mesomorph, endomorph
  activityLevel: activityLevelEnum("activity_level"),
  dietaryPreferences: text("dietary_preferences").array().default([]),  // veg, vegan, keto, etc.
  allergies: text("allergies").array().default([]),
  availableDaysPerWeek: smallint("available_days_per_week").default(4),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// ── Fitness Goals ──────────────────────────────────────────────────────────────
export const fitnessGoals = pgTable("fitness_goals", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  primaryGoal: primaryGoalEnum("primary_goal").notNull(),
  secondaryGoals: text("secondary_goals").array().default([]),
  targetWeightKg: real("target_weight_kg"),
  targetDate: date("target_date"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// ── User Equipment ─────────────────────────────────────────────────────────────
export const userEquipment = pgTable("user_equipment", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  equipmentKey: text("equipment_key").notNull(),  // dumbbells, barbell, etc.
  name: text("name").notNull(),
  imageUrl: text("image_url"),
  confirmedAt: timestamp("confirmed_at").defaultNow(),
});

// ── Exercise Library ───────────────────────────────────────────────────────────
export const exercises = pgTable("exercises", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  muscleGroups: text("muscle_groups").array().notNull().default([]),
  equipmentNeeded: text("equipment_needed").array().default([]),
  difficulty: difficultyEnum("difficulty").default("beginner").notNull(),
  instructions: text("instructions").array().default([]),
  tips: text("tips").array().default([]),
  commonMistakes: text("common_mistakes").array().default([]),
  demoUrl: text("demo_url"),
  thumbnailUrl: text("thumbnail_url"),
  durationSecs: integer("duration_secs"),
  sets: smallint("sets"),
  reps: varchar("reps", { length: 50 }),     // "8-12" or "60s"
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// ── Fitness Plans ──────────────────────────────────────────────────────────────
export const fitnessPlans = pgTable("fitness_plans", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  type: planTypeEnum("type").default("ai").notNull(),
  title: text("title"),
  description: text("description"),
  planData: jsonb("plan_data").notNull(),         // full structured plan JSON
  isActive: boolean("is_active").default(true).notNull(),
  createdByExpertId: uuid("created_by_expert_id").references(() => experts.id),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// ── Workout Logs (Premium) ─────────────────────────────────────────────────────
export const workoutLogs = pgTable("workout_logs", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  date: date("date").notNull(),
  exercisesCompleted: jsonb("exercises_completed").default([]),
  durationMin: integer("duration_min"),
  mood: smallint("mood"),     // 1-5
  notes: text("notes"),
  pointsAwarded: integer("points_awarded").default(0),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// ── Meal Logs (Premium) ────────────────────────────────────────────────────────
export const mealLogs = pgTable("meal_logs", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  date: date("date").notNull(),
  mealType: mealTypeEnum("meal_type").notNull(),
  description: text("description"),
  caloriesEst: integer("calories_est"),
  protein: real("protein"),
  carbs: real("carbs"),
  fat: real("fat"),
  mood: smallint("mood"),
  location: text("location"),
  notes: text("notes"),
  pointsAwarded: integer("points_awarded").default(0),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// ── Body Measurements ──────────────────────────────────────────────────────────
export const bodyMeasurements = pgTable("body_measurements", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  date: date("date").notNull(),
  weightKg: real("weight_kg"),
  bodyFatPct: real("body_fat_pct"),
  measurements: jsonb("measurements").default({}),  // waist, chest, arms, etc.
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// ── Water Logs ────────────────────────────────────────────────────────────────
export const waterLogs = pgTable("water_logs", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  amountMl: integer("amount_ml").notNull(),
  loggedAt: timestamp("logged_at").defaultNow().notNull(),
});

// ── Nutrition Suggestions ──────────────────────────────────────────────────────
export const nutritionSuggestions = pgTable("nutrition_suggestions", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  date: date("date").notNull(),
  mood: text("mood"),
  location: text("location"),
  availability: text("availability"),
  suggestion: jsonb("suggestion").notNull(),   // 3 meal options with macros
  generatedAt: timestamp("generated_at").defaultNow().notNull(),
});

// ── Reminders ─────────────────────────────────────────────────────────────────
export const reminders = pgTable("reminders", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  type: reminderTypeEnum("type").notNull(),
  schedule: jsonb("schedule").notNull(),        // cron or time array
  enabled: boolean("enabled").default(true).notNull(),
  pushSubscription: jsonb("push_subscription"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// ── Gamification ──────────────────────────────────────────────────────────────
export const userPoints = pgTable("user_points", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id").notNull().unique().references(() => users.id, { onDelete: "cascade" }),
  totalPoints: integer("total_points").default(0).notNull(),
  weeklyPoints: integer("weekly_points").default(0).notNull(),
  streakDays: integer("streak_days").default(0).notNull(),
  longestStreak: integer("longest_streak").default(0).notNull(),
  lastActive: date("last_active"),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const challenges = pgTable("challenges", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: text("name").notNull(),
  description: text("description"),
  type: text("type"),   // steps, workout_count, streak, etc.
  target: integer("target"),
  startDate: date("start_date"),
  endDate: date("end_date"),
  rewardPoints: integer("reward_points").default(100),
  badgeIcon: text("badge_icon"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const challengeParticipants = pgTable("challenge_participants", {
  id: uuid("id").primaryKey().defaultRandom(),
  challengeId: uuid("challenge_id").notNull().references(() => challenges.id),
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  progress: integer("progress").default(0),
  completedAt: timestamp("completed_at"),
  joinedAt: timestamp("joined_at").defaultNow().notNull(),
});

export const achievements = pgTable("achievements", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  badgeType: text("badge_type").notNull(),
  earnedAt: timestamp("earned_at").defaultNow().notNull(),
});

// ── Wearables ─────────────────────────────────────────────────────────────────
export const wearableConnections = pgTable("wearable_connections", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  provider: wearableProviderEnum("provider").notNull(),
  accessToken: text("access_token"),
  refreshToken: text("refresh_token"),
  lastSync: timestamp("last_sync"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const wearableData = pgTable("wearable_data", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  date: date("date").notNull(),
  steps: integer("steps"),
  caloriesBurned: integer("calories_burned"),
  activeMinutes: integer("active_minutes"),
  heartRateAvg: integer("heart_rate_avg"),
  syncedAt: timestamp("synced_at").defaultNow().notNull(),
});

// ── Expert Marketplace ────────────────────────────────────────────────────────
export const experts = pgTable("experts", {
  id: uuid("id").primaryKey().defaultRandom(),
  clerkId: text("clerk_id").unique(),
  name: text("name").notNull(),
  specializations: text("specializations").array().default([]),
  bio: text("bio"),
  avatarUrl: text("avatar_url"),
  hourlyRateCents: integer("hourly_rate_cents").default(5000),
  stripeAccountId: text("stripe_account_id"),
  verified: boolean("verified").default(false).notNull(),
  rating: real("rating"),
  reviewCount: integer("review_count").default(0),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const expertAvailability = pgTable("expert_availability", {
  id: uuid("id").primaryKey().defaultRandom(),
  expertId: uuid("expert_id").notNull().references(() => experts.id, { onDelete: "cascade" }),
  dayOfWeek: smallint("day_of_week"),   // 0=Sun, 6=Sat
  startTime: varchar("start_time", { length: 5 }),  // "09:00"
  endTime: varchar("end_time", { length: 5 }),
});

export const expertSessions = pgTable("expert_sessions", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  expertId: uuid("expert_id").notNull().references(() => experts.id),
  scheduledAt: timestamp("scheduled_at"),
  status: sessionStatusEnum("status").default("pending").notNull(),
  stripePaymentIntentId: text("stripe_payment_intent_id"),
  notes: text("notes"),
  planId: uuid("plan_id").references(() => fitnessPlans.id),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const expertReviews = pgTable("expert_reviews", {
  id: uuid("id").primaryKey().defaultRandom(),
  sessionId: uuid("session_id").notNull().references(() => expertSessions.id),
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  expertId: uuid("expert_id").notNull().references(() => experts.id),
  rating: smallint("rating").notNull(),    // 1-5
  comment: text("comment"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
