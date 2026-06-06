import { Topbar } from "@/components/layout/topbar";
import { Lock, TrendingUp, Scale, Dumbbell, Camera } from "lucide-react";
import Link from "next/link";

const mockWeightData = [72.4, 72.1, 71.8, 71.5, 71.2, 70.9, 70.6];
const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const max = Math.max(...mockWeightData);
const min = Math.min(...mockWeightData);

export default function ProgressPage() {
  // In production: check subscription_tier — if not premium, show gate
  const isPremium = false;

  if (!isPremium) {
    return (
      <div className="min-h-full">
        <Topbar title="Progress" subtitle="Track your transformation" />
        <div className="p-6 max-w-4xl">
          {/* Blurred preview */}
          <div className="relative rounded-3xl overflow-hidden">
            {/* Fake content behind blur */}
            <div className="filter blur-sm pointer-events-none">
              <div className="grid grid-cols-3 gap-4 mb-6">
                {["Weight lost", "Muscle gained", "Workouts logged"].map((s, i) => (
                  <div key={i} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                    <div className="text-2xl font-extrabold gradient-text">{["3.2kg", "+1.1kg", "24"][i]}</div>
                    <div className="text-sm text-gray-500">{s}</div>
                  </div>
                ))}
              </div>
              <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 mb-4">
                <div className="font-bold text-gray-900 mb-4">Weight this week</div>
                <div className="flex items-end gap-3 h-32">
                  {mockWeightData.map((w, i) => {
                    const pct = ((w - min) / (max - min || 1)) * 60 + 20;
                    return (
                      <div key={i} className="flex-1 flex flex-col items-center gap-1">
                        <div className="w-full rounded-t-lg gradient-primary" style={{ height: `${pct}%` }} />
                        <span className="text-xs text-gray-400">{days[i]}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Gate overlay */}
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/70 backdrop-blur-sm rounded-3xl">
              <div className="text-center max-w-sm p-8">
                <div className="w-16 h-16 gradient-primary rounded-3xl flex items-center justify-center mx-auto mb-4 shadow-glow-primary">
                  <Lock className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-2xl font-extrabold text-gray-900 mb-2">Premium feature</h2>
                <p className="text-gray-500 text-sm mb-6">
                  Track your weight, body measurements, and workout history with beautiful charts. See your transformation over time.
                </p>
                <div className="space-y-2 text-left mb-6">
                  {[
                    { icon: Scale, label: "Weight & body fat tracking" },
                    { icon: TrendingUp, label: "Progress charts & analytics" },
                    { icon: Dumbbell, label: "Detailed workout history" },
                    { icon: Camera, label: "Progress photo timeline" },
                  ].map((f) => (
                    <div key={f.label} className="flex items-center gap-2 text-sm text-gray-600">
                      <f.icon className="w-4 h-4 text-[#667EEA]" />
                      {f.label}
                    </div>
                  ))}
                </div>
                <Link
                  href="/settings?tab=billing"
                  className="block w-full gradient-primary text-white font-bold py-3.5 rounded-full text-sm shadow-glow-primary hover:-translate-y-0.5 transition-all text-center"
                >
                  Upgrade to Premium — $9.99/mo
                </Link>
                <p className="text-xs text-gray-400 mt-3">Cancel anytime. No commitment.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-full">
      <Topbar title="Progress" subtitle="Track your transformation" />
      <div className="p-6 max-w-4xl">
        <p className="text-gray-500">Progress tracking content here (premium unlocked).</p>
      </div>
    </div>
  );
}
