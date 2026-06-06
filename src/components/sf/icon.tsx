// Superfit stroke icon set — matches the design's inline SVG icon library exactly
import React from "react";

type IconName =
  | "home" | "feed" | "pulse" | "train" | "user" | "plus" | "minus" | "x"
  | "drop" | "flame" | "steps" | "bolt" | "run" | "bike" | "walk" | "swim"
  | "dumbbell" | "kettlebell" | "band" | "bench" | "body" | "heart" | "comment"
  | "share" | "bell" | "chevR" | "chevL" | "chevD" | "chevU" | "check"
  | "checkC" | "lock" | "star" | "trophy" | "medal" | "watch" | "clock"
  | "target" | "camera" | "settings" | "calendar" | "pin" | "leaf" | "bowl"
  | "egg" | "search" | "filter" | "more" | "play" | "pause" | "skip" | "edit"
  | "scale" | "ruler" | "route" | "mountain" | "sun" | "moon" | "info"
  | "smile" | "apple" | "google" | "sparkle" | "arrowR" | "arrowU"
  | "arrowDownR" | "crown" | "gift" | "mic" | "heart2";

const PATHS: Record<IconName, React.ReactNode> = {
  home:       <><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M9.5 21v-6h5v6"/></>,
  feed:       <><path d="M4 7h16"/><path d="M4 12h16"/><path d="M4 17h10"/></>,
  pulse:      <path d="M3 12h4l2.5-7 5 14 2.5-7H21"/>,
  train:      <><circle cx="12" cy="12" r="9"/><path d="M10 8.5l5 3.5-5 3.5z" fill="currentColor" stroke="none"/></>,
  user:       <><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 5-6 8-6s6.5 2 8 6"/></>,
  plus:       <><path d="M12 5v14"/><path d="M5 12h14"/></>,
  minus:      <path d="M5 12h14"/>,
  x:          <><path d="M6 6l12 12"/><path d="M18 6 6 18"/></>,
  drop:       <path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>,
  flame:      <path d="M12 3c1 3-2 4-2 7a2 2 0 0 0 4 0c0-.7-.2-1.3-.4-1.8C15 10 17 12 17 15a5 5 0 0 1-10 0c0-4 5-6 5-12z"/>,
  steps:      <><path d="M8 4c1.5 0 2.5 1.4 2.5 3.5S9.5 13 8 13s-2.5-1.4-2.5-3.5S6.5 4 8 4z"/><path d="M6 14.5c2 0 3 1 3 2.7 0 1.6-1 2.8-2.6 2.8C5 20 4 19 4 17.3c0-1.2.6-2 2-2.8z"/><path d="M16 7c1.5 0 2.5 1.4 2.5 3.5S17.5 16 16 16s-2.5-1.4-2.5-3.5S14.5 7 16 7z"/></>,
  bolt:       <path d="M13 3 5 13h5l-1 8 8-11h-5z"/>,
  run:        <><circle cx="15" cy="5" r="2"/><path d="M5 20l3-4 2-3-1-4 4 2 1 3 3 1"/><path d="M9 9l-2 2"/></>,
  bike:       <><circle cx="6" cy="17" r="3.2"/><circle cx="18" cy="17" r="3.2"/><path d="M6 17l4-7h5l-2 7M9.5 7h3"/></>,
  walk:       <><circle cx="13" cy="4.5" r="1.8"/><path d="M11 9l-1.5 4 2 2 .5 5M11 9l3 1 2 3M9.5 13l-2 5"/></>,
  swim:       <><circle cx="8" cy="8" r="2"/><path d="M10 11l4-2 3 3"/><path d="M3 17c1.5-1.2 2.5-1.2 4 0s2.5 1.2 4 0 2.5-1.2 4 0 2.5 1.2 4 0"/></>,
  dumbbell:   <><path d="M3 9v6M6 7v10M18 7v10M21 9v6M6 12h12"/></>,
  kettlebell: <path d="M9 7a3 3 0 0 1 6 0c0 1-.6 1.6-1 2 2 1 3.5 3 3.5 5.5a5.5 5.5 0 0 1-11 0C6.5 12 8 10 10 9c-.4-.4-1-1-1-2z"/>,
  band:       <><path d="M5 6c5 4 9 4 14 0"/><path d="M5 6v3M19 6v3"/><path d="M7 18c3-3 7-3 10 0"/></>,
  bench:      <><path d="M3 9h18M5 9v8M19 9v8"/><path d="M9 9V7h6v2"/></>,
  body:       <><circle cx="12" cy="5" r="2"/><path d="M12 7v7M8 10h8M9 21l3-7 3 7"/></>,
  heart:      <path d="M12 20S4 14.5 4 9a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 5.5-8 11-8 11z"/>,
  comment:    <path d="M4 5h16v11H9l-4 4v-4H4z"/>,
  share:      <><circle cx="6" cy="12" r="2.5"/><circle cx="17" cy="6" r="2.5"/><circle cx="17" cy="18" r="2.5"/><path d="M8.2 11 15 7M8.2 13 15 17"/></>,
  bell:       <><path d="M6 9a6 6 0 0 1 12 0c0 5 2 6 2 6H4s2-1 2-6z"/><path d="M10 20a2 2 0 0 0 4 0"/></>,
  chevR:      <path d="M9 5l7 7-7 7"/>,
  chevL:      <path d="M15 5l-7 7 7 7"/>,
  chevD:      <path d="M5 9l7 7 7-7"/>,
  chevU:      <path d="M5 15l7-7 7 7"/>,
  check:      <path d="M4 12.5l5 5L20 6"/>,
  checkC:     <><circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.5 2.5L16 9.5"/></>,
  lock:       <><rect x="5" y="11" width="14" height="9" rx="2.2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></>,
  star:       <path d="M12 3.5l2.6 5.3 5.9.8-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L3.5 9.6l5.9-.8z"/>,
  trophy:     <><path d="M7 4h10v4a5 5 0 0 1-10 0z"/><path d="M7 6H4v1a3 3 0 0 0 3 3M17 6h3v1a3 3 0 0 1-3 3"/><path d="M10 13h4M12 13v4M9 20h6M9.5 20l.5-3h4l.5 3"/></>,
  medal:      <><circle cx="12" cy="14" r="5"/><path d="M9 9 7 3M15 9l2-6M11 13l1-1v4"/></>,
  watch:      <><rect x="7" y="6" width="10" height="12" rx="3"/><path d="M9 6l.5-3h5l.5 3M9 18l.5 3h5l.5-3"/><circle cx="12" cy="12" r="2"/></>,
  clock:      <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
  target:     <><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="0.6" fill="currentColor" stroke="none"/></>,
  camera:     <><path d="M4 8h3l1.5-2h7L17 8h3v11H4z"/><circle cx="12" cy="13" r="3.2"/></>,
  settings:   <><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2 2M17.8 17.8l2 2M2 12h3M19 12h3M4.2 19.8l2-2M17.8 6.2l2-2"/></>,
  calendar:   <><rect x="4" y="6" width="16" height="15" rx="2.5"/><path d="M4 10h16M8 3v4M16 3v4"/></>,
  pin:        <><path d="M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/></>,
  leaf:       <><path d="M5 19c0-9 6-14 14-14 0 9-5 14-14 14z"/><path d="M9 15c3-3 5-5 8-7"/></>,
  bowl:       <><path d="M3 11h18a9 9 0 0 1-18 0z"/><path d="M8 11c0-3 1.5-5 4-5s4 2 4 5"/></>,
  egg:        <path d="M12 3c3.5 0 6 5 6 9a6 6 0 0 1-12 0c0-4 2.5-9 6-9z"/>,
  search:     <><circle cx="11" cy="11" r="6"/><path d="M16 16l4 4"/></>,
  filter:     <path d="M4 6h16l-6 7v5l-4 2v-7z"/>,
  more:       <><circle cx="5" cy="12" r="1.6" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none"/><circle cx="19" cy="12" r="1.6" fill="currentColor" stroke="none"/></>,
  play:       <path d="M8 5l12 7-12 7z" fill="currentColor" stroke="none"/>,
  pause:      <><rect x="7" y="5" width="3.5" height="14" rx="1" fill="currentColor" stroke="none"/><rect x="13.5" y="5" width="3.5" height="14" rx="1" fill="currentColor" stroke="none"/></>,
  skip:       <><path d="M6 5l9 7-9 7z" fill="currentColor" stroke="none"/><path d="M18 5v14"/></>,
  edit:       <><path d="M5 19l-1 1 1-4L16 5l3 3L8 19z"/><path d="M14 7l3 3"/></>,
  scale:      <><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M8 9h8M12 9v3"/><circle cx="12" cy="14" r="1.2"/></>,
  ruler:      <><rect x="3" y="8" width="18" height="8" rx="1.5"/><path d="M7 8v3M11 8v4M15 8v3M19 8v4"/></>,
  route:      <><circle cx="6" cy="6" r="2.4"/><circle cx="18" cy="18" r="2.4"/><path d="M6 8.4V13a4 4 0 0 0 4 4h4a3 3 0 0 0 3-3 3 3 0 0 0-3-3H9"/></>,
  mountain:   <path d="M3 19l6-11 3.5 6 2-3L21 19z"/>,
  sun:        <><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M19 5l-1.5 1.5M6.5 17.5 5 19"/></>,
  moon:       <path d="M20 14a8 8 0 1 1-10-10 7 7 0 0 0 10 10z"/>,
  info:       <><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></>,
  smile:      <><circle cx="12" cy="12" r="9"/><path d="M8.5 14c1 1.3 2.2 2 3.5 2s2.5-.7 3.5-2"/><path d="M9 9.5h.01M15 9.5h.01"/></>,
  apple:      <path d="M16 12c0-2 1.6-3 1.7-3.1-1-1.4-2.4-1.6-3-1.6-1.3-.1-2.5.7-3.1.7-.6 0-1.7-.7-2.7-.7C7.5 7.4 6 8.5 6 11c0 1.6.6 3.3 1.4 4.4.7.9 1.4 2 2.5 2 1 0 1.4-.6 2.6-.6s1.5.6 2.6.6c1.1 0 1.8-1 2.5-2 .4-.6.7-1.2.9-1.6-1.7-.6-2-2-2-2.2zM13.5 6c.6-.7.9-1.6.8-2.5-.8 0-1.7.5-2.3 1.2-.5.6-.9 1.5-.8 2.4.9.1 1.7-.4 2.3-1.1z" fill="currentColor" stroke="none"/>,
  google:     <path d="M21 12.2c0-.7-.1-1.4-.2-2H12v3.8h5.1c-.2 1.2-.9 2.2-1.9 2.9v2.4h3.1c1.8-1.7 2.7-4.1 2.7-7.1z M12 21c2.4 0 4.5-.8 6-2.2l-3.1-2.4c-.8.6-1.9.9-2.9.9-2.3 0-4.2-1.5-4.9-3.6H3.9v2.5C5.4 19.1 8.5 21 12 21z M7.1 13.7c-.2-.6-.3-1.1-.3-1.7s.1-1.2.3-1.7V7.8H3.9C3.3 9 3 10.4 3 12s.3 3 .9 4.2z M12 6.6c1.3 0 2.5.5 3.4 1.3l2.6-2.6C16.5 3.9 14.4 3 12 3 8.5 3 5.4 4.9 3.9 7.8l3.2 2.5C7.8 8.1 9.7 6.6 12 6.6z" fill="currentColor" stroke="none"/>,
  sparkle:    <path d="M12 3l1.6 5.4L19 10l-5.4 1.6L12 17l-1.6-5.4L5 10l5.4-1.6z"/>,
  arrowR:     <path d="M5 12h14M13 6l6 6-6 6"/>,
  arrowU:     <path d="M12 19V5M6 11l6-6 6 6"/>,
  arrowDownR: <path d="M7 7l10 10M17 9v8H9"/>,
  crown:      <path d="M4 8l3.5 3L12 5l4.5 6L20 8l-1.5 9h-13z"/>,
  gift:       <><rect x="4" y="9" width="16" height="11" rx="1.5"/><path d="M4 13h16M12 9v11"/><path d="M12 9S10.5 4 8.5 5 9 9 12 9zM12 9s1.5-5 3.5-4-.5 4-3.5 4z"/></>,
  mic:        <><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M6 11a6 6 0 0 0 12 0M12 17v3"/></>,
  heart2:     <path d="M12 20S4 14.5 4 9a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 5.5-8 11-8 11z" fill="currentColor" stroke="none"/>,
};

interface IconProps {
  name: IconName;
  size?: number;
  sw?: number;
  fill?: string;
  color?: string;
  className?: string;
  style?: React.CSSProperties;
}

export function Icon({ name, size = 22, sw = 1.8, fill = "none", color, className, style }: IconProps) {
  const path = PATHS[name];
  if (!path) return null;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={fill}
      stroke={color || "currentColor"}
      strokeWidth={sw}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      style={{ display: "block", flexShrink: 0, ...style }}
    >
      {path}
    </svg>
  );
}
