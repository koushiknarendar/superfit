"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "./icon";

type Tab = { id: string; href: string; label: string; icon: string; center?: boolean };
const TABS: Tab[] = [
  { id: "home",    href: "/dashboard",  label: "Home",    icon: "home"  },
  { id: "feed",    href: "/feed",       label: "Feed",    icon: "feed"  },
  { id: "train",   href: "/train",      label: "Train",   icon: "play", center: true },
  { id: "coach",   href: "/coach",      label: "Coach",   icon: "pulse" },
  { id: "profile", href: "/profile",    label: "You",     icon: "user"  },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <div style={{
      position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 100,
      paddingBottom: 22, paddingTop: 8,
      background: "linear-gradient(180deg, transparent, var(--bg) 38%)",
    }}>
      <div style={{
        margin: "0 14px", height: 64, borderRadius: 26,
        background: "color-mix(in srgb, var(--bg-2) 86%, transparent)",
        backdropFilter: "blur(18px) saturate(160%)",
        WebkitBackdropFilter: "blur(18px) saturate(160%)",
        border: "1px solid var(--line)",
        display: "flex", alignItems: "center", justifyContent: "space-around",
        boxShadow: "0 12px 34px -14px rgba(0,0,0,.6)",
      }}>
        {TABS.map(tab => {
          if (tab.center) {
            return (
              <Link key={tab.id} href={tab.href} style={{
                width: 56, height: 56, borderRadius: 20, marginTop: -22,
                background: "var(--accent)", border: "4px solid var(--bg)",
                cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
                boxShadow: "0 10px 24px -8px color-mix(in srgb, var(--accent) 70%, transparent)",
                textDecoration: "none",
              }}>
                <Icon name={tab.icon as any} size={24} color="var(--accent-ink)" />
              </Link>
            );
          }
          const isActive = pathname === tab.href || (tab.href === "/dashboard" && pathname === "/");
          return (
            <Link key={tab.id} href={tab.href} style={{
              background: "none", border: "none", cursor: "pointer",
              display: "flex", flexDirection: "column", alignItems: "center", gap: 3,
              padding: "4px 10px", width: 64, textDecoration: "none",
              color: isActive ? "var(--text)" : "var(--text-3)",
            }}>
              <Icon name={tab.icon as any} size={23} color={isActive ? "var(--accent)" : "var(--text-3)"} sw={isActive ? 2.2 : 1.9} />
              <span style={{
                fontFamily: "var(--font-sans), system-ui",
                fontWeight: isActive ? 700 : 600, fontSize: 10.5,
                color: isActive ? "var(--text)" : "var(--text-3)",
              }}>{tab.label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
