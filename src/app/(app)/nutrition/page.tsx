"use client";

import { useState } from "react";
import { Topbar } from "@/components/layout/topbar";
import { Sparkles, MapPin, Apple, Clock, Flame, ChevronRight, RefreshCw } from "lucide-react";

const moods = [
  { key: "energetic", label: "Energetic", emoji: "⚡" },
  { key: "tired", label: "Tired", emoji: "😴" },
  { key: "stressed", label: "Stressed", emoji: "😤" },
  { key: "relaxed", label: "Relaxed", emoji: "😌" },
  { key: "focused", label: "Focused", emoji: "🎯" },
  { key: "happy", label: "Happy", emoji: "😊" },
];

const locations = [
  { key: "home", label: "Home", emoji: "🏠" },
  { key: "office", label: "Office", emoji: "💼" },
  { key: "restaurant", label: "Restaurant", emoji: "🍽️" },
  { key: "travel", label: "Travelling", emoji: "✈️" },
  { key: "gym", label: "At gym", emoji: "🏋️" },
];

const demoMeals = [
  {
    name: "Chicken & Quinoa Power Bowl",
    emoji: "🥗",
    calories: 520,
    protein: 42,
    carbs: 48,
    fat: 14,
    prepTime: "20 min",
    tags: ["High protein", "Balanced"],
    gradient: "bg-gradient-card-purple",
    steps: [
      "Cook quinoa as per packet instructions",
      "Season chicken breast and grill until cooked",
      "Toss greens with lemon dressing",
      "Assemble bowl with avocado",
    ],
  },
  {
    name: "Greek Yoghurt Parfait",
    emoji: "🫙",
    calories: 320,
    protein: 22,
    carbs: 38,
    fat: 8,
    prepTime: "5 min",
    tags: ["Quick", "Low fat"],
    gradient: "bg-gradient-card-cyan",
    steps: [
      "Layer Greek yoghurt in a bowl",
      "Add mixed berries on top",
      "Sprinkle granola for crunch",
      "Drizzle honey if desired",
    ],
  },
  {
    name: "Egg & Veggie Wrap",
    emoji: "🌯",
    calories: 410,
    protein: 28,
    carbs: 42,
    fat: 16,
    prepTime: "12 min",
    tags: ["Portable", "Filling"],
    gradient: "bg-gradient-card-green",
    steps: [
      "Whisk eggs and cook scrambled",
      "Warm whole wheat wrap",
      "Fill with eggs, spinach, and peppers",
      "Roll and eat immediately",
    ],
  },
];

export default function NutritionPage() {
  const [mood, setMood] = useState("");
  const [location, setLocation] = useState("");
  const [availability, setAvailability] = useState("");
  const [generated, setGenerated] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!mood || !location) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1800));
    setLoading(false);
    setGenerated(true);
  };

  return (
    <div className="min-h-full">
      <Topbar title="Nutrition AI" subtitle="Daily meal suggestions tailored to you" />

      <div className="p-6 max-w-4xl">
        {!generated ? (
          /* Input form */
          <div className="space-y-6">
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center gap-2 mb-5">
                <div className="w-8 h-8 gradient-secondary rounded-xl flex items-center justify-center shadow-glow-secondary">
                  <Sparkles className="w-4 h-4 text-white" />
                </div>
                <h2 className="font-bold text-gray-900">How are you feeling today?</h2>
              </div>
              <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
                {moods.map((m) => (
                  <button
                    key={m.key}
                    onClick={() => setMood(m.key)}
                    className={`flex flex-col items-center gap-1.5 p-3 rounded-2xl border-2 transition-all ${
                      mood === m.key
                        ? "border-[#667EEA] bg-[#667EEA]/8"
                        : "border-gray-100 hover:border-gray-200"
                    }`}
                  >
                    <span className="text-2xl">{m.emoji}</span>
                    <span className={`text-xs font-medium ${mood === m.key ? "text-[#667EEA]" : "text-gray-500"}`}>
                      {m.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center gap-2 mb-5">
                <div className="w-8 h-8 gradient-cyan rounded-xl flex items-center justify-center">
                  <MapPin className="w-4 h-4 text-white" />
                </div>
                <h2 className="font-bold text-gray-900">Where are you?</h2>
              </div>
              <div className="grid grid-cols-3 md:grid-cols-5 gap-2">
                {locations.map((l) => (
                  <button
                    key={l.key}
                    onClick={() => setLocation(l.key)}
                    className={`flex flex-col items-center gap-1.5 p-3 rounded-2xl border-2 transition-all ${
                      location === l.key
                        ? "border-[#4FACFE] bg-[#4FACFE]/8"
                        : "border-gray-100 hover:border-gray-200"
                    }`}
                  >
                    <span className="text-2xl">{l.emoji}</span>
                    <span className={`text-xs font-medium text-center leading-tight ${location === l.key ? "text-[#4FACFE]" : "text-gray-500"}`}>
                      {l.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center gap-2 mb-5">
                <div className="w-8 h-8 gradient-green rounded-xl flex items-center justify-center shadow-glow-green">
                  <Apple className="w-4 h-4 text-white" />
                </div>
                <h2 className="font-bold text-gray-900">What do you have available? <span className="text-gray-400 font-normal text-sm">(optional)</span></h2>
              </div>
              <textarea
                placeholder="e.g. chicken breast, rice, broccoli, eggs, Greek yoghurt…"
                value={availability}
                onChange={(e) => setAvailability(e.target.value)}
                rows={3}
                className="w-full border border-gray-200 rounded-2xl px-4 py-3 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#667EEA] focus:ring-2 focus:ring-[#667EEA]/20 resize-none"
              />
            </div>

            <button
              onClick={handleGenerate}
              disabled={!mood || !location || loading}
              className={`w-full flex items-center justify-center gap-2 py-4 rounded-2xl font-bold text-sm transition-all ${
                mood && location
                  ? "gradient-primary text-white shadow-glow-primary hover:-translate-y-0.5"
                  : "bg-gray-100 text-gray-400 cursor-not-allowed"
              }`}
            >
              {loading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  AI is thinking…
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  Generate meal suggestions
                </>
              )}
            </button>
          </div>
        ) : (
          /* Results */
          <div className="space-y-4 animate-fade-in-up">
            <div className="flex items-center justify-between mb-2">
              <h2 className="font-bold text-gray-900 text-lg">3 suggestions for you</h2>
              <button
                onClick={() => setGenerated(false)}
                className="flex items-center gap-1 text-sm text-[#667EEA] font-semibold hover:opacity-80"
              >
                <RefreshCw className="w-3.5 h-3.5" /> Regenerate
              </button>
            </div>

            {demoMeals.map((meal, i) => (
              <div
                key={i}
                className={`rounded-3xl p-6 border ${meal.gradient} border-opacity-20 animate-fade-in-up hover:-translate-y-0.5 transition-all cursor-pointer`}
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <span className="text-4xl">{meal.emoji}</span>
                    <div>
                      <h3 className="font-bold text-gray-900 text-base">{meal.name}</h3>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="flex items-center gap-1 text-xs text-gray-500">
                          <Clock className="w-3 h-3" /> {meal.prepTime}
                        </span>
                        <span className="flex items-center gap-1 text-xs text-gray-500">
                          <Flame className="w-3 h-3" /> {meal.calories} kcal
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-1">
                    {meal.tags.map((tag) => (
                      <span key={tag} className="text-xs font-semibold px-2 py-0.5 rounded-full bg-white/60 text-gray-600">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Macros */}
                <div className="grid grid-cols-3 gap-3 mb-4">
                  {[
                    { label: "Protein", val: meal.protein, color: "#667EEA" },
                    { label: "Carbs", val: meal.carbs, color: "#F093FB" },
                    { label: "Fat", val: meal.fat, color: "#43E97B" },
                  ].map((m) => (
                    <div key={m.label} className="bg-white/60 rounded-xl p-3 text-center">
                      <div className="font-bold text-gray-900">{m.val}g</div>
                      <div className="text-xs text-gray-500">{m.label}</div>
                    </div>
                  ))}
                </div>

                {/* Steps preview */}
                <div className="space-y-1.5">
                  {meal.steps.slice(0, 2).map((step, j) => (
                    <div key={j} className="flex items-start gap-2 text-xs text-gray-600">
                      <span className="w-4 h-4 rounded-full bg-white/60 flex items-center justify-center text-[10px] font-bold text-gray-700 shrink-0 mt-0.5">
                        {j + 1}
                      </span>
                      {step}
                    </div>
                  ))}
                  <div className="flex items-center gap-1 text-xs text-[#667EEA] font-semibold mt-1">
                    View full recipe <ChevronRight className="w-3.5 h-3.5" />
                  </div>
                </div>

                <button className="mt-4 w-full gradient-primary text-white font-semibold py-2.5 rounded-xl text-sm hover:-translate-y-0.5 transition-all shadow-glow-primary">
                  Log this meal +20 pts
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
