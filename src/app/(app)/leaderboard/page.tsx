"use client";

import { useState } from "react";
import { Topbar } from "@/components/layout/topbar";
import { Trophy, Crown, Flame, Zap, ArrowUp, ArrowDown, Minus, Users, Star } from "lucide-react";

const tabs = ["This Week", "This Month", "All Time", "Friends"];

const challenges = [
  {
    title: "10K Steps Challenge",
    emoji: "🏃",
    desc: "Hit 10,000 steps for 5 days this week",
    daysLeft: 3,
    participants: 842,
    reward: 200,
    progress: 3,
    target: 5,
    gradient: "bg-gradient-card-cyan",
    accent: "#4FACFE",
  },
  {
    title: "7-Day Streak",
    emoji: "🔥",
    desc: "Work out every day this week",
    daysLeft: 4,
    participants: 1204,
    reward: 300,
    progress: 3,
    target: 7,
    gradient: "bg-gradient-card-pink",
    accent: "#F093FB",
  },
  {
    title: "Hydration Hero",
    emoji: "💧",
    desc: "Hit your water goal 6 out of 7 days",
    daysLeft: 4,
    participants: 623,
    reward: 150,
    progress: 4,
    target: 6,
    gradient: "bg-gradient-card-green",
    accent: "#43E97B",
  },
];

const users = [
  { rank: 1, name: "Priya M.", handle: "@priyam", points: 2840, streak: 14, change: 0, avatar: "PM", badge: "🥇" },
  { rank: 2, name: "Arjun K.", handle: "@arjunk", points: 2650, streak: 11, change: 2, avatar: "AK", badge: "🥈" },
  { rank: 3, name: "You", handle: "@you", points: 2310, streak: 7, change: -1, avatar: "U", badge: "🥉", isYou: true },
  { rank: 4, name: "Sneha R.", handle: "@snehar", points: 2100, streak: 9, change: 1, avatar: "SR", badge: null },
  { rank: 5, name: "Rahul V.", handle: "@rahulv", points: 1980, streak: 5, change: -2, avatar: "RV", badge: null },
  { rank: 6, name: "Ananya B.", handle: "@ananyab", points: 1820, streak: 6, change: 3, avatar: "AB", badge: null },
  { rank: 7, name: "Dev S.", handle: "@devs", points: 1750, streak: 4, change: 0, avatar: "DS", badge: null },
  { rank: 8, name: "Meera T.", handle: "@meerat", points: 1600, streak: 8, change: -1, avatar: "MT", badge: null },
];

const badges = [
  { icon: "🔥", label: "7-Day Streak", earned: true },
  { icon: "🏋️", label: "First Workout", earned: true },
  { icon: "💧", label: "Hydration Hero", earned: true },
  { icon: "🥇", label: "Top 3", earned: false },
  { icon: "💯", label: "30-Day Streak", earned: false },
  { icon: "🎯", label: "Goal Crusher", earned: false },
];

function ChangeIndicator({ change }: { change: number }) {
  if (change === 0) return <Minus className="w-3 h-3 text-gray-400" />;
  if (change > 0) return (
    <span className="flex items-center gap-0.5 text-green-500 text-xs font-bold">
      <ArrowUp className="w-3 h-3" />{change}
    </span>
  );
  return (
    <span className="flex items-center gap-0.5 text-red-400 text-xs font-bold">
      <ArrowDown className="w-3 h-3" />{Math.abs(change)}
    </span>
  );
}

export default function LeaderboardPage() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="min-h-full">
      <Topbar title="Leaderboard" subtitle="Compete, earn points, and climb the ranks" />

      <div className="p-6 max-w-6xl">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left: rankings */}
          <div className="lg:col-span-2 space-y-4">
            {/* Tabs */}
            <div className="flex gap-1 bg-white rounded-2xl p-1.5 shadow-sm border border-gray-100">
              {tabs.map((tab, i) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(i)}
                  className={`flex-1 py-2 px-3 rounded-xl text-sm font-semibold transition-all ${
                    activeTab === i
                      ? "gradient-primary text-white shadow-glow-primary"
                      : "text-gray-500 hover:text-gray-700"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Top 3 podium */}
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-end justify-center gap-4 mb-6">
                {/* 2nd */}
                <div className="flex flex-col items-center gap-2">
                  <div className="w-14 h-14 rounded-full bg-gray-100 flex items-center justify-center font-bold text-gray-600">
                    {users[1].avatar}
                  </div>
                  <div className="text-center">
                    <div className="text-sm font-bold text-gray-800">{users[1].name}</div>
                    <div className="text-xs text-gray-400">{users[1].points.toLocaleString()} pts</div>
                  </div>
                  <div className="w-20 h-16 gradient-primary opacity-60 rounded-t-xl flex items-end justify-center pb-2">
                    <span className="text-white font-black text-xl">2</span>
                  </div>
                </div>

                {/* 1st */}
                <div className="flex flex-col items-center gap-2 -translate-y-4">
                  <Crown className="w-6 h-6 text-yellow-400 fill-yellow-400" />
                  <div className="w-16 h-16 rounded-full gradient-primary flex items-center justify-center font-bold text-white text-lg shadow-glow-primary">
                    {users[0].avatar}
                  </div>
                  <div className="text-center">
                    <div className="text-sm font-bold text-gray-900">{users[0].name}</div>
                    <div className="text-xs font-bold text-[#667EEA]">{users[0].points.toLocaleString()} pts</div>
                  </div>
                  <div className="w-20 h-24 gradient-primary rounded-t-xl flex items-end justify-center pb-2">
                    <span className="text-white font-black text-xl">1</span>
                  </div>
                </div>

                {/* 3rd */}
                <div className="flex flex-col items-center gap-2">
                  <div className="w-14 h-14 rounded-full gradient-primary flex items-center justify-center font-bold text-white shadow-glow-primary">
                    {users[2].avatar}
                  </div>
                  <div className="text-center">
                    <div className="text-sm font-bold text-[#667EEA]">{users[2].name} <span className="text-[10px]">(you)</span></div>
                    <div className="text-xs text-gray-400">{users[2].points.toLocaleString()} pts</div>
                  </div>
                  <div className="w-20 h-10 rounded-t-xl flex items-end justify-center pb-2" style={{ background: "linear-gradient(135deg,#F093FB,#F5576C)" }}>
                    <span className="text-white font-black text-xl">3</span>
                  </div>
                </div>
              </div>

              {/* Full list */}
              <div className="space-y-1">
                {users.map((user) => (
                  <div
                    key={user.rank}
                    className={`flex items-center gap-3 px-4 py-3 rounded-2xl transition-colors ${
                      user.isYou ? "bg-gradient-card-purple" : "hover:bg-gray-50"
                    }`}
                  >
                    <div className="w-7 text-center">
                      {user.badge ? (
                        <span className="text-lg">{user.badge}</span>
                      ) : (
                        <span className="text-sm font-bold text-gray-400">{user.rank}</span>
                      )}
                    </div>
                    <div
                      className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold shrink-0 ${
                        user.isYou ? "gradient-primary text-white" : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {user.avatar}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-sm text-gray-900 truncate">
                        {user.name}
                        {user.isYou && <span className="ml-1.5 text-xs text-[#667EEA] font-bold">you</span>}
                      </div>
                      <div className="text-xs text-gray-400 flex items-center gap-2">
                        <span className="flex items-center gap-0.5">
                          <Flame className="w-3 h-3 text-orange-400" />{user.streak}d
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <ChangeIndicator change={user.change} />
                      <div className="text-sm font-bold text-gray-700">{user.points.toLocaleString()}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right column */}
          <div className="space-y-4">
            {/* Your stats */}
            <div className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100">
              <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Zap className="w-4 h-4 text-[#667EEA]" /> Your stats
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: "Rank", val: "#3", sub: "↑2 from last week", color: "gradient-primary" },
                  { label: "Points", val: "2,310", sub: "this week", color: "gradient-secondary" },
                  { label: "Streak", val: "7 🔥", sub: "days", color: "gradient-green" },
                  { label: "Badges", val: "3", sub: "earned", color: "gradient-cyan" },
                ].map((s) => (
                  <div key={s.label} className="bg-gray-50 rounded-2xl p-3 text-center">
                    <div className="font-extrabold text-xl text-gray-900">{s.val}</div>
                    <div className="text-xs text-gray-500 mt-0.5">{s.label}</div>
                    <div className="text-[10px] text-gray-400">{s.sub}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Active challenges */}
            <div className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100">
              <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Trophy className="w-4 h-4 text-[#667EEA]" /> Active challenges
              </h3>
              <div className="space-y-3">
                {challenges.map((c, i) => (
                  <div key={i} className={`${c.gradient} rounded-2xl p-4`}>
                    <div className="flex items-start gap-2 mb-2">
                      <span className="text-xl">{c.emoji}</span>
                      <div className="flex-1">
                        <div className="font-bold text-gray-900 text-sm">{c.title}</div>
                        <div className="text-xs text-gray-500">{c.desc}</div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-xs text-gray-500 mb-1.5">
                      <span>{c.progress}/{c.target} done</span>
                      <span className="font-bold" style={{ color: c.accent }}>+{c.reward} pts</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-white/50 overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{ width: `${(c.progress / c.target) * 100}%`, background: c.accent }}
                      />
                    </div>
                    <div className="flex items-center justify-between mt-2 text-[10px] text-gray-400">
                      <span className="flex items-center gap-1"><Users className="w-3 h-3" />{c.participants.toLocaleString()} joined</span>
                      <span>{c.daysLeft}d left</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Badges */}
            <div className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100">
              <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" /> Badges
              </h3>
              <div className="grid grid-cols-3 gap-2">
                {badges.map((b, i) => (
                  <div
                    key={i}
                    className={`flex flex-col items-center gap-1 p-3 rounded-2xl ${
                      b.earned ? "bg-gradient-card-purple" : "bg-gray-50 opacity-40"
                    }`}
                  >
                    <span className="text-2xl">{b.icon}</span>
                    <span className="text-[10px] text-center text-gray-600 font-medium leading-tight">{b.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
