import { Topbar } from "@/components/layout/topbar";
import { TrendingUp, Scale, Dumbbell, Camera } from "lucide-react";
import Link from "next/link";

export default function ProgressPage() {
  return (
    <div className="min-h-full">
      <Topbar title="Progress" subtitle="Track your transformation" />
      <div className="p-6 max-w-4xl">
        <div className="bg-white rounded-3xl p-10 shadow-sm border border-gray-100 text-center">
          <div className="w-16 h-16 gradient-primary rounded-3xl flex items-center justify-center mx-auto mb-4 shadow-glow-primary">
            <TrendingUp className="w-8 h-8 text-white" />
          </div>
          <h2 className="font-bold text-gray-900 text-xl mb-2">No progress data yet</h2>
          <p className="text-gray-500 text-sm mb-8 max-w-xs mx-auto">
            Start logging workouts and body measurements to see your transformation here.
          </p>
          <div className="space-y-3 text-left max-w-xs mx-auto mb-8">
            {[
              { icon: Dumbbell, label: "Log workouts in Coach" },
              { icon: Scale,    label: "Track weight & measurements" },
              { icon: Camera,   label: "Progress photos" },
              { icon: TrendingUp, label: "Charts & analytics" },
            ].map((f) => (
              <div key={f.label} className="flex items-center gap-3 text-sm text-gray-500">
                <f.icon className="w-4 h-4 text-[#667EEA] shrink-0" />
                {f.label}
              </div>
            ))}
          </div>
          <Link
            href="/coach"
            className="inline-block gradient-primary text-white font-semibold px-6 py-3 rounded-full text-sm shadow-glow-primary hover:-translate-y-0.5 transition-all"
          >
            Start today&apos;s workout
          </Link>
        </div>
      </div>
    </div>
  );
}
