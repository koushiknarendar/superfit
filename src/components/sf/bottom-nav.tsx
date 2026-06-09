"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "./icon";

type Tab = { id: string; href: string; label: string; icon: string; center?: boolean };
const TABS: Tab[] = [
  { id: "home",    href: "/dashboard", label: "Home",    icon: "home"     },
  { id: "plan",    href: "/plan",      label: "Plan",    icon: "calendar", center: true },
  { id: "profile", href: "/profile",   label: "Profile", icon: "user"     },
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
            const isActive = pathname === tab.href;
            return (
              <Link key={tab.id} href={tab.href} style={{
                width: 56, height: 56, borderRadius: 20, marginTop: -22,
                background: isActive ? "var(--accent)" : "var(--surface-2)",
                border: `4px solid var(--bg)`,
                cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
                boxShadow: isActive ? "0 10px 24px -8px color-mix(in srgb, var(--accent) 70%, transparent)" : "0 4px 12px rgba(0,0,0,.4)",
                textDecoration: "none",
                transition: "all .15s",
              }}>
                <Icon name={tab.icon as "calendar"} size={22} color={isActive ? "var(--accent-ink)" : "var(--text-2)"} />
              </Link>
            );
          }
          const isActive = pathname === tab.href || (tab.href === "/dashboard" && pathname === "/");
          return (
            <Link key={tab.id} href={tab.href} style={{
              background: "none", border: "none", cursor: "pointer",
              display: "flex", flexDirection: "column", alignItems: "center", gap: 3,
              padding: "4px 16px", textDecoration: "none",
              color: isActive ? "var(--text)" : "var(--text-3)",
            }}>
              <Icon name={tab.icon as "home" | "user"} size={23} color={isActive ? "var(--accent)" : "var(--text-3)"} sw={isActive ? 2.2 : 1.9} />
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
