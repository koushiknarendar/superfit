import { Topbar } from "@/components/layout/topbar";
import { Search, Filter, ChevronRight } from "lucide-react";

const muscleGroups = ["All", "Chest", "Back", "Shoulders", "Arms", "Core", "Legs", "Glutes", "Cardio"];
const difficulties = ["All", "Beginner", "Intermediate", "Advanced"];

const exercises = [
  { name: "Push-ups", muscle: "Chest", difficulty: "Beginner", equipment: "Bodyweight", emoji: "💪", sets: "3", reps: "12-15" },
  { name: "Pull-ups", muscle: "Back", difficulty: "Intermediate", equipment: "Pull-up bar", emoji: "🏋️", sets: "3", reps: "8-10" },
  { name: "Barbell Squat", muscle: "Legs", difficulty: "Intermediate", equipment: "Barbell", emoji: "🔩", sets: "4", reps: "8-12" },
  { name: "Dumbbell Shoulder Press", muscle: "Shoulders", difficulty: "Beginner", equipment: "Dumbbells", emoji: "💪", sets: "3", reps: "10-12" },
  { name: "Deadlift", muscle: "Back", difficulty: "Advanced", equipment: "Barbell", emoji: "🔩", sets: "4", reps: "5-8" },
  { name: "Plank", muscle: "Core", difficulty: "Beginner", equipment: "Bodyweight", emoji: "🧘", sets: "3", reps: "30-60s" },
  { name: "Bulgarian Split Squat", muscle: "Legs", difficulty: "Intermediate", equipment: "Dumbbells", emoji: "🏋️", sets: "3", reps: "10 each" },
  { name: "Tricep Dips", muscle: "Arms", difficulty: "Beginner", equipment: "Bodyweight", emoji: "💪", sets: "3", reps: "12-15" },
  { name: "Bent-over Row", muscle: "Back", difficulty: "Intermediate", equipment: "Barbell", emoji: "🔩", sets: "4", reps: "8-10" },
  { name: "Lateral Raises", muscle: "Shoulders", difficulty: "Beginner", equipment: "Dumbbells", emoji: "💪", sets: "3", reps: "12-15" },
  { name: "Romanian Deadlift", muscle: "Glutes", difficulty: "Intermediate", equipment: "Barbell", emoji: "🔩", sets: "3", reps: "10-12" },
  { name: "Mountain Climbers", muscle: "Cardio", difficulty: "Beginner", equipment: "Bodyweight", emoji: "🏃", sets: "3", reps: "30s" },
];

const difficultyColor: Record<string, string> = {
  Beginner: "text-[#43E97B] bg-[#43E97B]/10",
  Intermediate: "text-[#4FACFE] bg-[#4FACFE]/10",
  Advanced: "text-[#F093FB] bg-[#F093FB]/10",
};

export default function ExercisesPage() {
  return (
    <div className="min-h-full">
      <Topbar title="Exercise Library" subtitle="100+ exercises with form guides" />

      <div className="p-6 max-w-7xl">
        {/* Search + filter bar */}
        <div className="flex flex-col md:flex-row gap-3 mb-6">
          <div className="flex-1 flex items-center gap-2 bg-white rounded-2xl px-4 py-3 shadow-sm border border-gray-100">
            <Search className="w-4 h-4 text-gray-400 shrink-0" />
            <input
              placeholder="Search exercises…"
              className="flex-1 text-sm text-gray-700 placeholder-gray-400 bg-transparent outline-none"
            />
          </div>
          <button className="flex items-center gap-2 bg-white rounded-2xl px-4 py-3 shadow-sm border border-gray-100 text-sm text-gray-600 hover:bg-gray-50 transition-colors">
            <Filter className="w-4 h-4" /> Filters
          </button>
        </div>

        {/* Muscle group tabs */}
        <div className="flex gap-2 overflow-x-auto pb-1 mb-6 scrollbar-hide">
          {muscleGroups.map((m, i) => (
            <button
              key={m}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all shrink-0 ${
                i === 0
                  ? "gradient-primary text-white shadow-glow-primary"
                  : "bg-white text-gray-600 border border-gray-200 hover:border-[#667EEA] hover:text-[#667EEA]"
              }`}
            >
              {m}
            </button>
          ))}
        </div>

        {/* Difficulty tabs */}
        <div className="flex gap-2 mb-6">
          {difficulties.map((d, i) => (
            <button
              key={d}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                i === 0
                  ? "bg-gray-900 text-white"
                  : "bg-gray-100 text-gray-500 hover:bg-gray-200"
              }`}
            >
              {d}
            </button>
          ))}
        </div>

        {/* Exercise grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {exercises.map((ex, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md hover:-translate-y-0.5 transition-all cursor-pointer group"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="w-12 h-12 gradient-primary rounded-2xl flex items-center justify-center text-2xl shadow-glow-primary">
                  {ex.emoji}
                </div>
                <div className="flex flex-col items-end gap-1">
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${difficultyColor[ex.difficulty]}`}>
                    {ex.difficulty}
                  </span>
                  <span className="text-xs text-gray-400">{ex.equipment}</span>
                </div>
              </div>
              <h3 className="font-bold text-gray-900 text-base mb-1">{ex.name}</h3>
              <div className="flex items-center gap-4 text-xs text-gray-500 mb-3">
                <span className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#667EEA]" />
                  {ex.muscle}
                </span>
                <span>{ex.sets} sets · {ex.reps} reps</span>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-gray-50">
                <span className="text-xs font-semibold text-[#667EEA]">View exercise</span>
                <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-[#667EEA] group-hover:translate-x-0.5 transition-all" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
