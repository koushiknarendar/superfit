import { Check } from "lucide-react";

const steps = [
  { num: 1, label: "Body" },
  { num: 2, label: "Goals" },
  { num: 3, label: "Activity" },
  { num: 4, label: "Equipment" },
];

interface StepIndicatorProps {
  current: number;
}

export function StepIndicator({ current }: StepIndicatorProps) {
  return (
    <div className="flex items-center justify-center gap-0 mb-8">
      {steps.map((step, i) => (
        <div key={step.num} className="flex items-center">
          <div className="flex flex-col items-center gap-1.5">
            <div
              className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
                step.num < current
                  ? "gradient-primary text-white shadow-glow-primary"
                  : step.num === current
                  ? "bg-white text-[#667EEA] shadow-[0_0_0_3px_rgba(102,126,234,0.4)]"
                  : "bg-white/10 text-white/30"
              }`}
            >
              {step.num < current ? <Check className="w-4 h-4" /> : step.num}
            </div>
            <span
              className={`text-xs ${
                step.num === current ? "text-white font-semibold" : "text-white/30"
              }`}
            >
              {step.label}
            </span>
          </div>
          {i < steps.length - 1 && (
            <div
              className={`w-16 h-px mx-1 mb-5 transition-all ${
                step.num < current ? "gradient-primary opacity-80" : "bg-white/10"
              }`}
            />
          )}
        </div>
      ))}
    </div>
  );
}
