import { Topbar } from "@/components/layout/topbar";
import { Zap, CheckCircle2, Circle, Dumbbell, Clock, ChevronRight, Calendar } from "lucide-react";

type PlanDay = { day: string; label: string; exercises: number; duration: number; done: boolean; today?: boolean };
type PlanWeek = { week: number; label: string; done: boolean; active?: boolean; days: PlanDay[] };

const weeks: PlanWeek[] = [
  {
    week: 1,
    label: "Foundation",
    done: true,
    days: [
      { day: "Mon", label: "Chest & Triceps", exercises: 5, duration: 45, done: true },
      { day: "Tue", label: "Rest / Walk", exercises: 0, duration: 30, done: true },
      { day: "Wed", label: "Back & Biceps", exercises: 5, duration: 50, done: true },
      { day: "Thu", label: "Legs & Glutes", exercises: 6, duration: 55, done: true },
      { day: "Fri", label: "Shoulders & Core", exercises: 5, duration: 40, done: true },
      { day: "Sat", label: "Active Rest", exercises: 0, duration: 20, done: true },
      { day: "Sun", label: "Rest", exercises: 0, duration: 0, done: true },
    ],
  },
  {
    week: 2,
    label: "Build",
    done: false,
    active: true,
    days: [
      { day: "Mon", label: "Upper Body Push", exercises: 5, duration: 50, done: true },
      { day: "Tue", label: "Lower Body", exercises: 6, duration: 55, done: true },
      { day: "Wed", label: "Upper Body Pull", exercises: 5, duration: 45, done: true },
      { day: "Thu", label: "Upper Body Strength", exercises: 5, duration: 50, done: false, today: true },
      { day: "Fri", label: "Core & Cardio", exercises: 4, duration: 40, done: false },
      { day: "Sat", label: "Full Body", exercises: 6, duration: 60, done: false },
      { day: "Sun", label: "Rest", exercises: 0, duration: 0, done: false },
    ],
  },
  {
    week: 3,
    label: "Intensity",
    done: false,
    days: [
      { day: "Mon", label: "Chest & Shoulders", exercises: 6, duration: 55, done: false },
      { day: "Tue", label: "Legs (Heavy)", exercises: 5, duration: 60, done: false },
      { day: "Wed", label: "Back & Arms", exercises: 6, duration: 55, done: false },
      { day: "Thu", label: "Push Day", exercises: 5, duration: 50, done: false },
      { day: "Fri", label: "Pull Day", exercises: 5, duration: 50, done: false },
      { day: "Sat", label: "Legs & Core", exercises: 6, duration: 55, done: false },
      { day: "Sun", label: "Rest", exercises: 0, duration: 0, done: false },
    ],
  },
  {
    week: 4,
    label: "Peak",
    done: false,
    days: [
      { day: "Mon", label: "Upper Body Max", exercises: 6, duration: 60, done: false },
      { day: "Tue", label: "Legs Max", exercises: 6, duration: 65, done: false },
      { day: "Wed", label: "Back Strength", exercises: 5, duration: 55, done: false },
      { day: "Thu", label: "Full Body Circuit", exercises: 8, duration: 60, done: false },
      { day: "Fri", label: "Shoulders & Arms", exercises: 5, duration: 50, done: false },
      { day: "Sat", label: "Active Recovery", exercises: 0, duration: 30, done: false },
      { day: "Sun", label: "Rest & Assess", exercises: 0, duration: 0, done: false },
    ],
  },
];

export default function PlanPage() {
  return (
    <div className="min-h-full">
      <Topbar title="My Fitness Plan" subtitle="4-week AI-generated programme" />

      <div className="p-6 max-w-4xl space-y-6">
        {/* Plan header card */}
        <div className="gradient-primary rounded-3xl p-6 shadow-glow-primary">
          <div className="flex items-start justify-between mb-4">
            <div>
              <div className="text-white/70 text-xs font-medium mb-1">AI Generated · Upper Body Strength Focus</div>
              <h2 className="text-white font-extrabold text-xl mb-1">4-Week Muscle Building Plan</h2>
              <div className="text-white/70 text-sm">Based on your dumbbells + bodyweight setup</div>
            </div>
            <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center">
              <Zap className="w-6 h-6 text-white fill-white" />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 mt-4 pt-4 border-t border-white/20">
            {[
              { label: "Current week", val: "2 / 4" },
              { label: "Days done", val: "10 / 28" },
              { label: "Completion", val: "36%" },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-white font-extrabold text-lg">{s.val}</div>
                <div className="text-white/60 text-xs">{s.label}</div>
              </div>
            ))}
          </div>
          <div className="mt-3 h-2 rounded-full bg-white/20 overflow-hidden">
            <div className="h-full bg-white rounded-full w-[36%]" />
          </div>
        </div>

        {/* Week cards */}
        {weeks.map((week) => (
          <div
            key={week.week}
            className={`bg-white rounded-3xl shadow-sm border overflow-hidden ${
              week.active ? "border-[#667EEA] shadow-[0_0_0_1px_rgba(102,126,234,0.2)]" : "border-gray-100"
            }`}
          >
            {/* Week header */}
            <div className={`px-6 py-4 flex items-center justify-between ${week.active ? "bg-gradient-card-purple" : "bg-gray-50"}`}>
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-sm font-extrabold ${
                  week.done ? "gradient-primary text-white" :
                  week.active ? "bg-white text-[#667EEA] border-2 border-[#667EEA]" :
                  "bg-gray-200 text-gray-400"
                }`}>
                  {week.done ? <CheckCircle2 className="w-4 h-4" /> : week.week}
                </div>
                <div>
                  <div className="font-bold text-gray-900">Week {week.week} — {week.label}</div>
                  {week.active && <div className="text-xs text-[#667EEA] font-semibold">Current week</div>}
                </div>
              </div>
              {week.done && <span className="text-xs font-bold text-green-500 bg-green-50 px-2.5 py-1 rounded-full">Complete ✓</span>}
              {!week.done && !week.active && <span className="text-xs text-gray-400">Upcoming</span>}
            </div>

            {/* Day rows */}
            <div className="divide-y divide-gray-50">
              {week.days.map((day, i) => (
                <div
                  key={i}
                  className={`flex items-center gap-4 px-6 py-3.5 ${day.today ? "bg-[#667EEA]/4" : ""}`}
                >
                  {day.done ? (
                    <CheckCircle2 className="w-5 h-5 text-[#667EEA] shrink-0" />
                  ) : (
                    <Circle className={`w-5 h-5 shrink-0 ${day.today ? "text-[#667EEA]" : "text-gray-200"}`} />
                  )}

                  <div className={`w-8 text-xs font-bold shrink-0 ${day.today ? "text-[#667EEA]" : "text-gray-400"}`}>
                    {day.day}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className={`text-sm font-semibold truncate ${
                      day.done ? "text-gray-400 line-through" :
                      day.today ? "text-gray-900 font-bold" :
                      "text-gray-700"
                    }`}>
                      {day.label}
                      {day.today && (
                        <span className="ml-2 text-[10px] font-bold text-white bg-[#667EEA] px-2 py-0.5 rounded-full">TODAY</span>
                      )}
                    </div>
                    {day.exercises > 0 && (
                      <div className="flex items-center gap-3 mt-0.5 text-xs text-gray-400">
                        <span className="flex items-center gap-1"><Dumbbell className="w-3 h-3" />{day.exercises} exercises</span>
                        <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{day.duration} min</span>
                      </div>
                    )}
                  </div>

                  {day.today && (
                    <button className="flex items-center gap-1 text-xs font-bold text-[#667EEA] bg-[#667EEA]/10 px-3 py-1.5 rounded-full hover:bg-[#667EEA]/20 transition-colors">
                      Start <ChevronRight className="w-3 h-3" />
                    </button>
                  )}

                  {!day.today && day.exercises > 0 && !day.done && (
                    <Calendar className="w-4 h-4 text-gray-200 shrink-0" />
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Upgrade to expert plan */}
        <div className="rounded-3xl p-px gradient-animated">
          <div className="bg-white rounded-[calc(1.5rem-1px)] p-6 flex flex-col md:flex-row items-center gap-4">
            <div className="w-12 h-12 gradient-secondary rounded-2xl flex items-center justify-center shadow-glow-secondary shrink-0">
              <span className="text-2xl">👨‍💼</span>
            </div>
            <div className="flex-1 text-center md:text-left">
              <div className="font-bold text-gray-900 mb-0.5">Want a plan built just for you?</div>
              <div className="text-sm text-gray-500">Book a session with a certified trainer who'll design your custom programme after a 1-on-1 call.</div>
            </div>
            <button className="gradient-primary text-white font-semibold px-6 py-2.5 rounded-full text-sm shadow-glow-primary hover:-translate-y-0.5 transition-all whitespace-nowrap shrink-0">
              Browse experts
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
