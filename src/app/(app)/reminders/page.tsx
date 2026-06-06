"use client";

import { useState } from "react";
import { Topbar } from "@/components/layout/topbar";
import { Bell, Droplets, Apple, Dumbbell, Plus, Trash2, ToggleLeft, ToggleRight } from "lucide-react";

type Reminder = {
  id: number;
  type: "water" | "meal" | "workout";
  time: string;
  label: string;
  enabled: boolean;
  days: string[];
};

const allDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const defaultReminders: Reminder[] = [
  { id: 1, type: "water", time: "08:00", label: "Morning hydration", enabled: true, days: ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"] },
  { id: 2, type: "water", time: "11:00", label: "Mid-morning water", enabled: true, days: ["Mon","Tue","Wed","Thu","Fri"] },
  { id: 3, type: "water", time: "14:00", label: "Afternoon hydration", enabled: true, days: ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"] },
  { id: 4, type: "meal", time: "08:30", label: "Breakfast time", enabled: true, days: ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"] },
  { id: 5, type: "meal", time: "13:00", label: "Lunch time", enabled: false, days: ["Mon","Tue","Wed","Thu","Fri"] },
  { id: 6, type: "workout", time: "07:00", label: "Morning workout", enabled: true, days: ["Mon","Wed","Fri"] },
];

const typeConfig = {
  water: { icon: Droplets, label: "Water", gradient: "gradient-cyan", cardClass: "bg-gradient-card-cyan", accent: "#4FACFE" },
  meal: { icon: Apple, label: "Meal", gradient: "gradient-secondary", cardClass: "bg-gradient-card-pink", accent: "#F093FB" },
  workout: { icon: Dumbbell, label: "Workout", gradient: "gradient-primary", cardClass: "bg-gradient-card-purple", accent: "#667EEA" },
};

export default function RemindersPage() {
  const [reminders, setReminders] = useState<Reminder[]>(defaultReminders);
  const [pushEnabled, setPushEnabled] = useState(false);

  const toggle = (id: number) => {
    setReminders((r) => r.map((rem) => rem.id === id ? { ...rem, enabled: !rem.enabled } : rem));
  };

  const remove = (id: number) => {
    setReminders((r) => r.filter((rem) => rem.id !== id));
  };

  const grouped = {
    water: reminders.filter((r) => r.type === "water"),
    meal: reminders.filter((r) => r.type === "meal"),
    workout: reminders.filter((r) => r.type === "workout"),
  };

  return (
    <div className="min-h-full">
      <Topbar title="Reminders" subtitle="Stay on track with smart notifications" />

      <div className="p-6 max-w-3xl space-y-6">
        {/* Push notification banner */}
        <div className={`rounded-3xl p-5 flex items-center gap-4 ${pushEnabled ? "bg-gradient-card-green" : "bg-white border border-gray-100 shadow-sm"}`}>
          <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${pushEnabled ? "gradient-green shadow-glow-green" : "bg-gray-100"}`}>
            <Bell className={`w-6 h-6 ${pushEnabled ? "text-white" : "text-gray-400"}`} />
          </div>
          <div className="flex-1">
            <div className="font-bold text-gray-900">{pushEnabled ? "Push notifications enabled ✓" : "Enable push notifications"}</div>
            <div className="text-sm text-gray-500">
              {pushEnabled
                ? "You'll receive reminders even when the app is in the background."
                : "Allow notifications to receive reminders on your device."}
            </div>
          </div>
          <button
            onClick={() => setPushEnabled(!pushEnabled)}
            className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all hover:-translate-y-0.5 ${
              pushEnabled
                ? "bg-white text-[#43E97B] border border-[#43E97B]/30"
                : "gradient-primary text-white shadow-glow-primary"
            }`}
          >
            {pushEnabled ? "Enabled" : "Enable"}
          </button>
        </div>

        {/* Reminder groups */}
        {(["water", "meal", "workout"] as const).map((type) => {
          const config = typeConfig[type];
          const items = grouped[type];
          return (
            <div key={type} className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-50 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-9 h-9 ${config.gradient} rounded-xl flex items-center justify-center`}>
                    <config.icon className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <div className="font-bold text-gray-900">{config.label} reminders</div>
                    <div className="text-xs text-gray-400">{items.length} reminder{items.length !== 1 ? "s" : ""} set</div>
                  </div>
                </div>
                <button
                  className="flex items-center gap-1.5 text-sm font-semibold px-3 py-1.5 rounded-full transition-colors"
                  style={{ color: config.accent, background: `${config.accent}15` }}
                >
                  <Plus className="w-3.5 h-3.5" /> Add
                </button>
              </div>

              <div className="divide-y divide-gray-50">
                {items.map((rem) => (
                  <div key={rem.id} className={`px-6 py-4 flex items-center gap-4 ${!rem.enabled ? "opacity-50" : ""}`}>
                    <div className="w-16 text-center">
                      <div className="font-bold text-gray-900 text-base">{rem.time}</div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-gray-800 text-sm">{rem.label}</div>
                      <div className="flex gap-1 mt-1 flex-wrap">
                        {allDays.map((d) => (
                          <span
                            key={d}
                            className={`text-[10px] font-bold px-1.5 py-0.5 rounded-md ${
                              rem.days.includes(d)
                                ? `text-white`
                                : "bg-gray-100 text-gray-300"
                            }`}
                            style={rem.days.includes(d) ? { background: config.accent } : {}}
                          >
                            {d[0]}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button onClick={() => toggle(rem.id)} className="text-gray-400 hover:text-gray-600 transition-colors">
                        {rem.enabled
                          ? <ToggleRight className="w-7 h-7" style={{ color: config.accent }} />
                          : <ToggleLeft className="w-7 h-7" />
                        }
                      </button>
                      <button onClick={() => remove(rem.id)} className="text-gray-300 hover:text-red-400 transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
                {items.length === 0 && (
                  <div className="px-6 py-8 text-center text-gray-400 text-sm">
                    No {config.label.toLowerCase()} reminders yet. Add one above.
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {/* Tip */}
        <div className="bg-gradient-card-purple rounded-2xl p-4 flex items-start gap-3">
          <span className="text-xl shrink-0">💡</span>
          <div className="text-sm text-gray-700">
            <span className="font-semibold">Pro tip:</span> Users who set water reminders drink 40% more water on average and hit their goals 2× faster.
          </div>
        </div>
      </div>
    </div>
  );
}
