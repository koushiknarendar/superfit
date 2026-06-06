"use client";

import { useState } from "react";
import { Topbar } from "@/components/layout/topbar";
import {
  User, CreditCard, Watch, Bell, Shield, LogOut,
  ChevronRight, Check, Crown, Zap, ExternalLink
} from "lucide-react";

const tabs = [
  { key: "profile", label: "Profile", icon: User },
  { key: "billing", label: "Billing", icon: CreditCard },
  { key: "wearables", label: "Wearables", icon: Watch },
  { key: "notifications", label: "Notifications", icon: Bell },
  { key: "security", label: "Security", icon: Shield },
];

function ProfileTab() {
  return (
    <div className="space-y-6">
      <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
        <h3 className="font-bold text-gray-900 mb-5">Personal information</h3>
        <div className="flex items-center gap-4 mb-6 pb-6 border-b border-gray-100">
          <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center text-white font-bold text-xl shadow-glow-primary">
            U
          </div>
          <div>
            <div className="font-bold text-gray-900">User Name</div>
            <div className="text-sm text-gray-500">teamgrowth@letstranzact.com</div>
            <button className="text-xs text-[#667EEA] font-semibold mt-1 hover:underline">Change photo</button>
          </div>
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          {[
            { label: "First name", placeholder: "Your first name" },
            { label: "Last name", placeholder: "Your last name" },
            { label: "Email", placeholder: "your@email.com" },
            { label: "Phone", placeholder: "+91 00000 00000" },
          ].map((f) => (
            <div key={f.label}>
              <label className="text-xs font-semibold text-gray-500 mb-1.5 block">{f.label}</label>
              <input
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
        <div className="grid md:grid-cols-3 gap-4">
          {[
            { label: "Height", value: "5 ft 10 in" },
            { label: "Weight", value: "75 kg" },
            { label: "Age", value: "28" },
            { label: "Gender", value: "Male" },
            { label: "Body type", value: "Mesomorph" },
            { label: "Activity level", value: "Moderately active" },
          ].map((f) => (
            <div key={f.label} className="bg-gray-50 rounded-xl p-3">
              <div className="text-xs text-gray-400 mb-0.5">{f.label}</div>
              <div className="font-semibold text-gray-800 text-sm">{f.value}</div>
            </div>
          ))}
        </div>
        <button className="mt-4 text-sm text-[#667EEA] font-semibold flex items-center gap-1 hover:underline">
          Edit body profile <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

function BillingTab() {
  return (
    <div className="space-y-5">
      {/* Current plan */}
      <div className="gradient-primary rounded-3xl p-6 shadow-glow-primary">
        <div className="flex items-start justify-between mb-4">
          <div>
            <div className="text-white/70 text-xs mb-1">Current plan</div>
            <div className="text-white font-extrabold text-2xl flex items-center gap-2">
              <Zap className="w-6 h-6 fill-white" /> Free Plan
            </div>
            <div className="text-white/60 text-sm mt-1">AI plan + exercise library included</div>
          </div>
          <div className="bg-white/20 rounded-full px-3 py-1 text-white text-xs font-bold">Active</div>
        </div>
        <div className="border-t border-white/20 pt-4">
          <div className="text-white/70 text-sm mb-3">Upgrade to unlock:</div>
          <div className="grid grid-cols-2 gap-2 mb-4">
            {["Daily nutrition AI", "Progress tracking", "Wearable sync", "Expert consultation"].map((f) => (
              <div key={f} className="flex items-center gap-2 text-white text-sm">
                <Check className="w-4 h-4 text-white/60" /> {f}
              </div>
            ))}
          </div>
          <button className="w-full bg-white text-[#667EEA] font-bold py-3 rounded-full hover:bg-white/90 transition-all text-sm">
            Upgrade to Premium — $9.99/mo
          </button>
        </div>
      </div>

      {/* Pro tier */}
      <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 gradient-secondary rounded-xl flex items-center justify-center shadow-glow-secondary">
            <Crown className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="font-bold text-gray-900">Pro Plan — $24.99/mo</div>
            <div className="text-sm text-gray-500">Everything in Premium + expert sessions</div>
          </div>
        </div>
        <ul className="space-y-2 mb-4">
          {["1-on-1 trainer sessions", "Custom nutrition plan from dietitian", "Video form review", "Priority booking"].map((f) => (
            <li key={f} className="flex items-center gap-2 text-sm text-gray-600">
              <Check className="w-4 h-4 text-[#667EEA]" /> {f}
            </li>
          ))}
        </ul>
        <button className="w-full gradient-secondary text-white font-bold py-3 rounded-full shadow-glow-secondary hover:-translate-y-0.5 transition-all text-sm">
          Upgrade to Pro
        </button>
      </div>

      <div className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100">
        <div className="font-bold text-gray-900 mb-3">Billing history</div>
        <div className="text-sm text-gray-400 text-center py-6">No billing history yet. You're on the free plan.</div>
      </div>
    </div>
  );
}

function WearablesTab() {
  const [googleConnected, setGoogleConnected] = useState(false);

  return (
    <div className="space-y-5">
      <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
        <h3 className="font-bold text-gray-900 mb-5">Connected devices</h3>

        {/* Google Fit */}
        <div className={`flex items-center justify-between p-5 rounded-2xl mb-3 ${googleConnected ? "bg-gradient-card-green" : "bg-gray-50"}`}>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm text-2xl shrink-0">
              🏃
            </div>
            <div>
              <div className="font-bold text-gray-900">Google Fit</div>
              <div className="text-xs text-gray-500">Steps, calories, heart rate</div>
              {googleConnected && (
                <div className="text-xs text-green-600 font-semibold mt-0.5 flex items-center gap-1">
                  <Check className="w-3 h-3" /> Synced today at 8:32 AM
                </div>
              )}
            </div>
          </div>
          <button
            onClick={() => setGoogleConnected(!googleConnected)}
            className={`px-4 py-2 rounded-full text-sm font-semibold transition-all hover:-translate-y-0.5 ${
              googleConnected
                ? "bg-white text-red-400 border border-red-200 hover:bg-red-50"
                : "gradient-green text-white shadow-glow-green"
            }`}
          >
            {googleConnected ? "Disconnect" : "Connect"}
          </button>
        </div>

        {/* Apple Health */}
        <div className="flex items-center justify-between p-5 rounded-2xl bg-gray-50">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm text-2xl shrink-0">
              ❤️
            </div>
            <div>
              <div className="font-bold text-gray-900">Apple Health</div>
              <div className="text-xs text-gray-500">Steps, workouts, sleep</div>
              <div className="text-xs text-amber-500 font-medium mt-0.5">Requires iOS Shortcuts setup</div>
            </div>
          </div>
          <button className="flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold gradient-primary text-white shadow-glow-primary hover:-translate-y-0.5 transition-all">
            Setup <ExternalLink className="w-3 h-3" />
          </button>
        </div>
      </div>

      {googleConnected && (
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 animate-fade-in">
          <div className="font-bold text-gray-900 mb-4">Today's data from Google Fit</div>
          <div className="grid grid-cols-3 gap-4">
            {[
              { label: "Steps", val: "8,420", goal: "10,000", icon: "🚶", pct: 84 },
              { label: "Calories", val: "1,840", goal: "2,200", icon: "🔥", pct: 84 },
              { label: "Active min", val: "42", goal: "60", icon: "⚡", pct: 70 },
            ].map((d) => (
              <div key={d.label} className="text-center">
                <div className="text-2xl mb-1">{d.icon}</div>
                <div className="font-extrabold text-gray-900">{d.val}</div>
                <div className="text-xs text-gray-400">{d.label}</div>
                <div className="mt-2 h-1.5 rounded-full bg-gray-100 overflow-hidden">
                  <div className="h-full gradient-green rounded-full" style={{ width: `${d.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("profile");

  const renderTab = () => {
    switch (activeTab) {
      case "profile": return <ProfileTab />;
      case "billing": return <BillingTab />;
      case "wearables": return <WearablesTab />;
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
          {/* Sidebar nav */}
          <div className="md:w-52 shrink-0">
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
              {tabs.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`w-full flex items-center gap-3 px-4 py-3.5 text-sm font-medium transition-colors border-b border-gray-50 last:border-0 ${
                    activeTab === tab.key
                      ? "text-[#667EEA] bg-[#667EEA]/5"
                      : "text-gray-600 hover:bg-gray-50"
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

          {/* Content */}
          <div className="flex-1 min-w-0">{renderTab()}</div>
        </div>
      </div>
    </div>
  );
}
