"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, Dumbbell, Apple, TrendingUp, Trophy,
  Bell, Settings, Zap, Users, ChevronLeft, ChevronRight
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
  { icon: Zap, label: "My Plan", href: "/plan" },
  { icon: Dumbbell, label: "Exercises", href: "/exercises" },
  { icon: Apple, label: "Nutrition", href: "/nutrition" },
  { icon: TrendingUp, label: "Progress", href: "/progress", premium: true },
  { icon: Trophy, label: "Leaderboard", href: "/leaderboard" },
  { icon: Users, label: "Experts", href: "/experts" },
  { icon: Bell, label: "Reminders", href: "/reminders" },
  { icon: Settings, label: "Settings", href: "/settings" },
];

export function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={cn(
        "h-screen flex flex-col bg-[#0B1220] border-r border-white/8 transition-all duration-300 shrink-0",
        collapsed ? "w-16" : "w-60"
      )}
    >
      {/* Logo */}
      <div className={cn("flex items-center gap-3 px-4 py-5 border-b border-white/8", collapsed && "justify-center px-0")}>
        <div className="w-8 h-8 rounded-xl gradient-primary flex items-center justify-center shadow-glow-primary shrink-0">
          <Zap className="w-4 h-4 text-white fill-white" />
        </div>
        {!collapsed && (
          <span className="text-white font-bold text-base tracking-tight">Superfit</span>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 py-4 px-2 flex flex-col gap-1 overflow-y-auto">
        {navItems.map((item) => {
          const active = pathname === item.href || pathname.startsWith(item.href + "/");
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 group relative",
                active
                  ? "gradient-primary text-white shadow-glow-primary"
                  : "text-white/50 hover:text-white hover:bg-white/8",
                collapsed && "justify-center px-0"
              )}
            >
              <item.icon className="w-5 h-5 shrink-0" />
              {!collapsed && (
                <span className="truncate">{item.label}</span>
              )}
              {!collapsed && item.premium && (
                <span className="ml-auto text-[10px] font-bold px-1.5 py-0.5 rounded-full gradient-secondary text-white shrink-0">
                  PRO
                </span>
              )}
              {/* Tooltip when collapsed */}
              {collapsed && (
                <div className="absolute left-full ml-2 px-2 py-1 bg-[#1A2740] text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-50 transition-opacity">
                  {item.label}
                </div>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Upgrade banner */}
      {!collapsed && (
        <div className="mx-3 mb-4 p-4 rounded-2xl bg-gradient-card-purple">
          <div className="text-white font-semibold text-sm mb-1">Upgrade to Premium</div>
          <div className="text-white/50 text-xs mb-3">Unlock nutrition AI, progress tracking & wearable sync</div>
          <Link
            href="/settings?tab=billing"
            className="block text-center text-xs font-bold text-white gradient-primary py-2 rounded-full hover:-translate-y-0.5 transition-all"
          >
            Upgrade — $9.99/mo
          </Link>
        </div>
      )}

      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="flex items-center justify-center h-10 border-t border-white/8 text-white/30 hover:text-white/70 transition-colors"
      >
        {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
      </button>
    </aside>
  );
}
