"use client";

import { useState } from "react";
import { useUser } from "@clerk/nextjs";
import { Topbar } from "@/components/layout/topbar";
import { User, Bell, Shield, LogOut, ChevronRight } from "lucide-react";

interface BodyProfile {
  heightCm: number | null;
  weightKg: number | null;
  age: number | null;
  gender: string | null;
  bodyType: string | null;
  activityLevel: string | null;
}

interface Props {
  bodyProfile: BodyProfile | null;
}

const tabs = [
  { key: "profile", label: "Profile", icon: User },
  { key: "notifications", label: "Notifications", icon: Bell },
  { key: "security", label: "Security", icon: Shield },
];

function formatHeight(cm: number | null) {
  if (!cm) return "—";
  const totalInches = Math.round(cm / 2.54);
  return `${Math.floor(totalInches / 12)} ft ${totalInches % 12} in`;
}

function formatActivityLevel(level: string | null) {
  if (!level) return "—";
  return level.replace(/_/g, " ").replace(/\b\w/g, c => c.toUpperCase());
}

function ProfileTab({ bodyProfile }: { bodyProfile: BodyProfile | null }) {
  const { user } = useUser();
  const fullName = user?.fullName ?? "";
  const email = user?.primaryEmailAddress?.emailAddress ?? "";
  const initials = fullName
    ? fullName.split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase()
    : email[0]?.toUpperCase() ?? "U";

  const bodyFields = [
    { label: "Height",         value: formatHeight(bodyProfile?.heightCm ?? null) },
    { label: "Weight",         value: bodyProfile?.weightKg ? `${bodyProfile.weightKg} kg` : "—" },
    { label: "Age",            value: bodyProfile?.age ? String(bodyProfile.age) : "—" },
    { label: "Gender",         value: bodyProfile?.gender ? bodyProfile.gender.replace(/_/g, " ").replace(/\b\w/g, c => c.toUpperCase()) : "—" },
    { label: "Body type",      value: bodyProfile?.bodyType ? bodyProfile.bodyType.replace(/\b\w/g, c => c.toUpperCase()) : "—" },
    { label: "Activity level", value: formatActivityLevel(bodyProfile?.activityLevel ?? null) },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
        <h3 className="font-bold text-gray-900 mb-5">Personal information</h3>
        <div className="flex items-center gap-4 mb-6 pb-6 border-b border-gray-100">
          <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center text-white font-bold text-xl shadow-glow-primary">
            {initials}
          </div>
          <div>
            <div className="font-bold text-gray-900">{fullName || "—"}</div>
            <div className="text-sm text-gray-500">{email}</div>
          </div>
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          {[
            { label: "First name", placeholder: "Your first name", value: user?.firstName ?? "" },
            { label: "Last name",  placeholder: "Your last name",  value: user?.lastName ?? "" },
            { label: "Email",      placeholder: "your@email.com",  value: email },
            { label: "Phone",      placeholder: "+91 00000 00000", value: "" },
          ].map((f) => (
            <div key={f.label}>
              <label className="text-xs font-semibold text-gray-500 mb-1.5 block">{f.label}</label>
              <input
                defaultValue={f.value}
                placeholder={f.placeholder}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#667EEA] focus:ring-2 focus:ring-[#667EEA]/20"
              />
            </div>
          ))}
        </div>
        <button className="mt-5 gradient-primary text-white font-semibold px-6 py-2.5 rounded-full text-sm shadow-glow-primary hover:-translate-y-0.5 transition-all">
          Save changes
        </button>
      </div>

      <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
        <h3 className="font-bold text-gray-900 mb-5">Body profile</h3>
        {bodyProfile ? (
          <>
            <div className="grid md:grid-cols-3 gap-4">
              {bodyFields.map((f) => (
                <div key={f.label} className="bg-gray-50 rounded-xl p-3">
                  <div className="text-xs text-gray-400 mb-0.5">{f.label}</div>
                  <div className="font-semibold text-gray-800 text-sm">{f.value}</div>
                </div>
              ))}
            </div>
            <button className="mt-4 text-sm text-[#667EEA] font-semibold flex items-center gap-1 hover:underline">
              Edit body profile <ChevronRight className="w-4 h-4" />
            </button>
          </>
        ) : (
          <div className="text-sm text-gray-400 text-center py-6">
            Complete onboarding to set up your body profile.
          </div>
        )}
      </div>
    </div>
  );
}

export default function SettingsClient({ bodyProfile }: Props) {
  const [activeTab, setActiveTab] = useState("profile");

  const renderTab = () => {
    switch (activeTab) {
      case "profile": return <ProfileTab bodyProfile={bodyProfile} />;
      default: return (
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 text-center text-gray-400">
          Coming soon
        </div>
      );
    }
  };

  return (
    <div className="min-h-full">
      <Topbar title="Settings" subtitle="Manage your account and preferences" />
      <div className="p-6 max-w-4xl">
        <div className="flex flex-col md:flex-row gap-6">
          <div className="md:w-52 shrink-0">
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
              {tabs.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`w-full flex items-center gap-3 px-4 py-3.5 text-sm font-medium transition-colors border-b border-gray-50 last:border-0 ${
                    activeTab === tab.key ? "text-[#667EEA] bg-[#667EEA]/5" : "text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  <tab.icon className={`w-4 h-4 ${activeTab === tab.key ? "text-[#667EEA]" : "text-gray-400"}`} />
                  {tab.label}
                </button>
              ))}
              <button className="w-full flex items-center gap-3 px-4 py-3.5 text-sm font-medium text-red-400 hover:bg-red-50 transition-colors">
                <LogOut className="w-4 h-4" />
                Sign out
              </button>
            </div>
          </div>
          <div className="flex-1 min-w-0">{renderTab()}</div>
        </div>
      </div>
    </div>
  );
}
