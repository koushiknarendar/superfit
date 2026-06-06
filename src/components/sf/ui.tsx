"use client";
// Superfit shared UI primitives — mirrors the design's ui.jsx component library
import React from "react";
import { Icon } from "./icon";

// ── Progress Ring ────────────────────────────────────────────────
interface RingProps {
  size?: number; stroke?: number; value?: number;
  color?: string; track?: string; glow?: boolean; children?: React.ReactNode;
}
export function Ring({ size = 96, stroke = 9, value = 0.6, color = "var(--accent)", track = "var(--ring-track)", glow = false, children }: RingProps) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const off = c * (1 - Math.max(0, Math.min(1, value)));
  return (
    <div style={{ position: "relative", width: size, height: size, flexShrink: 0 }}>
      <svg width={size} height={size} style={{ transform: "rotate(-90deg)", filter: glow ? `drop-shadow(0 0 8px color-mix(in srgb, ${color} 60%, transparent))` : "none" }}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={track} strokeWidth={stroke} />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth={stroke}
          strokeDasharray={c} strokeDashoffset={off} strokeLinecap="round"
          style={{ transition: "stroke-dashoffset .8s cubic-bezier(.4,0,.2,1)" }} />
      </svg>
      {children && (
        <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 1 }}>
          {children}
        </div>
      )}
    </div>
  );
}

// ── Avatar ───────────────────────────────────────────────────────
const AV_COLORS = ["#C7FF3C","#FF6A3D","#3A82FF","#8A6BFF","#18E39A","#FF4D88","#FFC83A"];
interface AvatarProps { name?: string; size?: number; ring?: string; style?: React.CSSProperties; }
export function SFAvatar({ name = "?", size = 40, ring, style }: AvatarProps) {
  const init = name.split(" ").map(s => s[0]).slice(0, 2).join("").toUpperCase();
  const hue = AV_COLORS[(name.charCodeAt(0) + (name.charCodeAt(1) || 0)) % AV_COLORS.length];
  return (
    <div style={{
      width: size, height: size, borderRadius: "50%", flexShrink: 0,
      background: `color-mix(in srgb, ${hue} 22%, var(--surface-2))`,
      color: hue, display: "flex", alignItems: "center", justifyContent: "center",
      fontFamily: "var(--font-sans), system-ui", fontWeight: 700, fontSize: size * 0.36,
      border: ring ? `2px solid ${ring}` : "none",
      boxShadow: ring ? "0 0 0 2px var(--bg)" : "none",
      letterSpacing: ".01em", ...style,
    }}>{init}</div>
  );
}

// ── Button ───────────────────────────────────────────────────────
type ButtonVariant = "primary" | "dark" | "ghost" | "outline";
type ButtonSize = "sm" | "md" | "lg";
interface ButtonProps {
  children?: React.ReactNode; onClick?: () => void; variant?: ButtonVariant;
  size?: ButtonSize; icon?: string; iconR?: string; full?: boolean;
  disabled?: boolean; style?: React.CSSProperties;
}
export function SFButton({ children, onClick, variant = "primary", size = "md", icon, iconR, full, disabled, style }: ButtonProps) {
  const sizes = { sm: { h: 38, px: 14, fs: 14 }, md: { h: 50, px: 20, fs: 16 }, lg: { h: 58, px: 24, fs: 17 } };
  const s = sizes[size];
  const variants: Record<ButtonVariant, React.CSSProperties> = {
    primary: { background: "var(--accent)", color: "var(--accent-ink)", border: "none", boxShadow: "0 8px 24px -8px color-mix(in srgb, var(--accent) 70%, transparent)" },
    dark:    { background: "var(--text)", color: "var(--bg)", border: "none" },
    ghost:   { background: "var(--surface-2)", color: "var(--text)", border: "1px solid var(--line)" },
    outline: { background: "transparent", color: "var(--text)", border: "1.5px solid var(--line-strong)" },
  };
  return (
    <button onClick={onClick} disabled={disabled} style={{
      height: s.h, padding: `0 ${s.px}px`, borderRadius: 999, cursor: disabled ? "default" : "pointer",
      display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 9,
      fontFamily: "var(--font-sans), system-ui", fontWeight: 700, fontSize: s.fs, letterSpacing: "-.01em",
      width: full ? "100%" : undefined, opacity: disabled ? 0.4 : 1,
      transition: "transform .12s, filter .15s",
      ...variants[variant], ...style,
    }}>
      {icon && <Icon name={icon as any} size={s.fs + 4} sw={2} />}
      {children}
      {iconR && <Icon name={iconR as any} size={s.fs + 3} sw={2} />}
    </button>
  );
}

// ── Chip ─────────────────────────────────────────────────────────
interface ChipProps {
  children?: React.ReactNode; active?: boolean; onClick?: () => void;
  icon?: string; color?: string; style?: React.CSSProperties;
}
export function Chip({ children, active, onClick, icon, color, style }: ChipProps) {
  return (
    <button onClick={onClick} style={{
      display: "inline-flex", alignItems: "center", gap: 6, whiteSpace: "nowrap",
      height: 36, padding: "0 14px", borderRadius: 999, cursor: "pointer",
      fontFamily: "var(--font-sans), system-ui", fontWeight: 600, fontSize: 13.5, letterSpacing: "-.01em",
      background: active ? (color || "var(--accent)") : "var(--surface-2)",
      color: active ? (color ? "#fff" : "var(--accent-ink)") : "var(--text-2)",
      border: active ? "1px solid transparent" : "1px solid var(--line)",
      transition: "all .15s", ...style,
    }}>
      {icon && <Icon name={icon as any} size={15} sw={2} />}
      {children}
    </button>
  );
}

// ── Card ─────────────────────────────────────────────────────────
interface CardProps { children?: React.ReactNode; style?: React.CSSProperties; onClick?: () => void; pad?: number; glow?: boolean; }
export function SFCard({ children, style, onClick, pad = 16, glow }: CardProps) {
  return (
    <div onClick={onClick} style={{
      background: "var(--surface)", borderRadius: "var(--r)", padding: pad,
      border: "1px solid var(--line)", position: "relative",
      boxShadow: glow ? "0 1px 0 rgba(255,255,255,.03) inset, 0 18px 40px -24px rgba(0,0,0,.5)" : "none",
      cursor: onClick ? "pointer" : "default", ...style,
    }}>{children}</div>
  );
}

// ── Segmented control ─────────────────────────────────────────────
interface SegmentedProps { options: string[]; value: string; onChange: (v: string) => void; style?: React.CSSProperties; }
export function Segmented({ options, value, onChange, style }: SegmentedProps) {
  return (
    <div style={{ display: "flex", background: "var(--surface-2)", borderRadius: 999, padding: 4, gap: 2, border: "1px solid var(--line)", ...style }}>
      {options.map(o => {
        const on = o === value;
        return (
          <button key={o} onClick={() => onChange(o)} style={{
            flex: 1, height: 34, borderRadius: 999, cursor: "pointer", border: "none",
            fontFamily: "var(--font-sans), system-ui", fontWeight: 700, fontSize: 13, letterSpacing: "-.01em",
            background: on ? "var(--text)" : "transparent", color: on ? "var(--bg)" : "var(--text-2)",
            transition: "all .18s",
          }}>{o}</button>
        );
      })}
    </div>
  );
}

// ── Label ─────────────────────────────────────────────────────────
export function SFLabel({ children, style }: { children?: React.ReactNode; style?: React.CSSProperties }) {
  return (
    <div style={{
      fontFamily: "var(--font-sans), system-ui", fontWeight: 700, fontSize: 11,
      letterSpacing: ".12em", textTransform: "uppercase", color: "var(--text-3)", ...style
    }}>{children}</div>
  );
}

// ── Bars ─────────────────────────────────────────────────────────
interface BarsProps { data: number[]; height?: number; color?: string; gap?: number; highlight?: number; }
export function Bars({ data, height = 44, color = "var(--accent)", gap = 4, highlight }: BarsProps) {
  const max = Math.max(...data, 1);
  return (
    <div style={{ display: "flex", alignItems: "flex-end", gap, height }}>
      {data.map((d, i) => (
        <div key={i} style={{
          flex: 1, height: `${Math.max(8, (d / max) * 100)}%`, borderRadius: 4,
          background: highlight === i ? color : "var(--ring-track)",
          transition: "height .5s", minWidth: 4,
        }} />
      ))}
    </div>
  );
}

// ── Route Map (Strava-style) ──────────────────────────────────────
interface RouteMapProps { height?: number; seed?: number; color?: string; style?: React.CSSProperties; }
export function RouteMap({ height = 150, seed = 1, color = "var(--accent)", style }: RouteMapProps) {
  const rnd = (n: number) => { const x = Math.sin(seed * 99 + n * 12.9898) * 43758.5453; return x - Math.floor(x); };
  const pts: [number, number][] = [];
  let x = 30, y = height * 0.7;
  for (let i = 0; i < 8; i++) {
    x += 30 + rnd(i) * 22;
    y += (rnd(i + 5) - 0.5) * height * 0.7;
    y = Math.max(24, Math.min(height - 24, y));
    pts.push([x, y]);
  }
  const d = pts.map((p, i) => `${i ? "L" : "M"}${p[0]},${p[1]}`).join(" ");
  return (
    <div style={{ position: "relative", height, borderRadius: 14, overflow: "hidden", background: "var(--map-bg)", ...style }}>
      <svg width="100%" height={height} viewBox={`0 0 ${x + 30} ${height}`} preserveAspectRatio="none" style={{ position: "absolute", inset: 0 }}>
        {[...Array(7)].map((_, i) => <line key={"h"+i} x1="0" y1={i*height/6} x2={x+30} y2={i*height/6} stroke="var(--map-grid)" strokeWidth="1" />)}
        {[...Array(9)].map((_, i) => <line key={"v"+i} x1={i*(x+30)/8} y1="0" x2={i*(x+30)/8} y2={height} stroke="var(--map-grid)" strokeWidth="1" />)}
      </svg>
      <svg width="100%" height={height} viewBox={`0 0 ${x + 30} ${height}`} preserveAspectRatio="none" style={{ position: "absolute", inset: 0 }}>
        <path d={d} fill="none" stroke={color} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"
          style={{ filter: `drop-shadow(0 0 6px color-mix(in srgb, ${color} 60%, transparent))` }} />
        <circle cx={pts[0][0]} cy={pts[0][1]} r="5" fill="var(--map-bg)" stroke={color} strokeWidth="3" />
        <circle cx={pts[pts.length-1][0]} cy={pts[pts.length-1][1]} r="5" fill={color} />
      </svg>
    </div>
  );
}

// ── Pro Badge ─────────────────────────────────────────────────────
export function ProBadge({ style }: { style?: React.CSSProperties }) {
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 4, height: 20, padding: "0 8px",
      borderRadius: 999, background: "color-mix(in srgb, var(--accent) 18%, transparent)",
      color: "var(--accent)", fontFamily: "var(--font-sans), system-ui", fontWeight: 800,
      fontSize: 10, letterSpacing: ".08em", textTransform: "uppercase", ...style
    }}>
      <Icon name="sparkle" size={11} sw={2.2} />PRO
    </span>
  );
}

// ── Bottom Sheet ───────────────────────────────────────────────────
interface SheetProps { open: boolean; onClose: () => void; children?: React.ReactNode; title?: string; }
export function Sheet({ open, onClose, children, title }: SheetProps) {
  if (!open) return null;
  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, zIndex: 200, display: "flex", alignItems: "flex-end" }}>
      <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,.55)", backdropFilter: "blur(2px)", animation: "sf-fade .2s ease" }} />
      <div onClick={e => e.stopPropagation()} style={{
        position: "relative", width: "100%", maxHeight: "88%", overflowY: "auto",
        background: "var(--bg-2)", borderRadius: "26px 26px 0 0", padding: "10px 18px 30px",
        border: "1px solid var(--line)", borderBottom: "none", animation: "sf-up .28s cubic-bezier(.2,.8,.2,1)",
      }}>
        <div style={{ width: 38, height: 4, borderRadius: 99, background: "var(--line-strong)", margin: "4px auto 14px" }} />
        {title && <div style={{ fontFamily: "var(--font-display), system-ui", fontWeight: 700, fontSize: 22, marginBottom: 14, color: "var(--text)" }}>{title}</div>}
        {children}
      </div>
    </div>
  );
}
