"use client";
import React, { useState } from "react";
import { Icon } from "@/components/sf/icon";
import { SFCard, SFAvatar, Chip, RouteMap, SFButton } from "@/components/sf/ui";

const POSTS = [
  { id: 1, user: "Marcus Ray", time: "12 min ago", type: "run", title: "Morning 10K", dist: "10.4 km", dur: "51:23", pace: "4:56 /km", kcal: 682, likes: 24, comments: 6, seed: 1, color: "var(--accent)" },
  { id: 2, user: "Jess Kim",   time: "1 hr ago",   type: "ride", title: "Evening Ride", dist: "28.2 km", dur: "1:04:11", pace: "25.3 km/h", kcal: 540, likes: 18, comments: 3, seed: 2, color: "#FF6A3D" },
  { id: 3, user: "Dev P.",     time: "3 hr ago",   type: "lift", title: "Push Day PR", dist: "–", dur: "1:10:00", pace: "6 exercises", kcal: 390, likes: 41, comments: 12, seed: 3, color: "#8A6BFF" },
];

const LEADERBOARD = [
  { rank: 1, name: "Marcus Ray",  pts: 4820, badge: "👑" },
  { rank: 2, name: "Aria Vance",  pts: 4410, badge: "🥈", you: true },
  { rank: 3, name: "Jess Kim",    pts: 3995, badge: "🥉" },
  { rank: 4, name: "Sam Torres",  pts: 3740 },
  { rank: 5, name: "Dev P.",      pts: 3210 },
];

const CLUBS = [
  { name: "5AM Warriors",   members: 1284, icon: "bolt",     color: "#FFC83A" },
  { name: "Plant Fueled",   members: 892,  icon: "bowl",     color: "#18E39A" },
  { name: "NYC Runners",    members: 3471, icon: "run",      color: "#FF6A3D" },
  { name: "Home Gym Gang",  members: 2105, icon: "dumbbell", color: "#8A6BFF" },
];

function PostCard({ post }: { post: typeof POSTS[0] }) {
  const [liked, setLiked] = useState(false);
  const typeIcon = post.type === "run" ? "run" : post.type === "ride" ? "bike" : "dumbbell";
  return (
    <SFCard pad={0} style={{ overflow: "hidden" }}>
      <div style={{ padding: "14px 14px 0" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
          <SFAvatar name={post.user} size={38} />
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: 14, color: "var(--text)" }}>{post.user}</div>
            <div style={{ fontFamily: "var(--font-sans)", fontWeight: 500, fontSize: 12, color: "var(--text-3)" }}>{post.time}</div>
          </div>
          <div style={{ width: 32, height: 32, borderRadius: 10, background: `color-mix(in srgb, ${post.color} 18%, transparent)`, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Icon name={typeIcon as any} size={17} color={post.color} sw={1.8} />
          </div>
        </div>
        <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 18, color: "var(--text)", marginBottom: 10 }}>{post.title}</div>
        <div style={{ display: "flex", gap: 20, marginBottom: 12 }}>
          {[
            [post.dist, "Distance"],
            [post.dur, "Duration"],
            [post.pace, post.type === "lift" ? "Volume" : "Pace"],
            [`${post.kcal}`, "kcal"],
          ].map(([v, l], i) => (
            <div key={i}>
              <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 15, color: "var(--text)" }}>{v}</div>
              <div style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 11, color: "var(--text-3)" }}>{l}</div>
            </div>
          ))}
        </div>
      </div>
      {post.type !== "lift" && (
        <RouteMap height={130} seed={post.seed} color={post.color} style={{ borderRadius: 0, margin: "0 0 0 0" }} />
      )}
      <div style={{ padding: "10px 14px 12px", display: "flex", alignItems: "center", gap: 4, borderTop: "1px solid var(--line)" }}>
        <button onClick={() => setLiked(l => !l)} style={{ display: "flex", alignItems: "center", gap: 6, background: "none", border: "none", cursor: "pointer", padding: "6px 10px", borderRadius: 10 }}>
          <Icon name="heart" size={18} color={liked ? "#FF4D88" : "var(--text-3)"} fill={liked ? "#FF4D88" : "none"} sw={2} />
          <span style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 13, color: liked ? "#FF4D88" : "var(--text-3)" }}>{post.likes + (liked ? 1 : 0)}</span>
        </button>
        <button style={{ display: "flex", alignItems: "center", gap: 6, background: "none", border: "none", cursor: "pointer", padding: "6px 10px", borderRadius: 10 }}>
          <Icon name="comment" size={18} color="var(--text-3)" sw={1.8} />
          <span style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 13, color: "var(--text-3)" }}>{post.comments}</span>
        </button>
      </div>
    </SFCard>
  );
}

export default function FeedPage() {
  const [tab, setTab] = useState<"feed" | "leaders" | "clubs">("feed");

  return (
    <div>
      <div style={{ padding: "60px 18px 14px" }}>
        <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 28, letterSpacing: "-.03em", color: "var(--text)", marginBottom: 14 }}>Community</div>
        <div style={{ display: "flex", gap: 8 }}>
          {(["feed", "leaders", "clubs"] as const).map(t => (
            <Chip key={t} active={tab === t} onClick={() => setTab(t)} style={{ textTransform: "capitalize" }}>
              {t === "leaders" ? "Leaderboard" : t.charAt(0).toUpperCase() + t.slice(1)}
            </Chip>
          ))}
        </div>
      </div>

      <div style={{ padding: "0 16px", display: "flex", flexDirection: "column", gap: 12 }}>
        {tab === "feed" && (
          <>
            {POSTS.map(p => <PostCard key={p.id} post={p} />)}
            <div style={{ textAlign: "center", padding: "8px 0 4px" }}>
              <SFButton variant="ghost" size="sm">Load more</SFButton>
            </div>
          </>
        )}

        {tab === "leaders" && (
          <SFCard>
            <div style={{ fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: 13, color: "var(--text-3)", marginBottom: 12, textTransform: "uppercase", letterSpacing: ".1em" }}>This week</div>
            {/* Podium */}
            <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", gap: 10, marginBottom: 20, paddingBottom: 4 }}>
              {[LEADERBOARD[1], LEADERBOARD[0], LEADERBOARD[2]].map((u, i) => {
                const heights = [80, 104, 68];
                const colors = ["#C0C0C0", "#FFD700", "#CD7F32"];
                return (
                  <div key={u.rank} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
                    <SFAvatar name={u.name} size={40} ring={u.you ? "var(--accent)" : undefined} />
                    <div style={{ fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: 12, color: "var(--text)", textAlign: "center", maxWidth: 72, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{u.name.split(" ")[0]}</div>
                    <div style={{ width: 72, height: heights[i], borderRadius: "10px 10px 0 0", background: `color-mix(in srgb, ${colors[i]} 28%, var(--surface-2))`, border: `1px solid color-mix(in srgb, ${colors[i]} 40%, transparent)`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 22 }}>{u.badge || `#${u.rank}`}</span>
                    </div>
                  </div>
                );
              })}
            </div>
            {/* List */}
            <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
              {LEADERBOARD.map(u => (
                <div key={u.rank} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 8px", borderRadius: 12, background: u.you ? "color-mix(in srgb, var(--accent) 10%, transparent)" : "transparent", border: u.you ? "1px solid color-mix(in srgb, var(--accent) 22%, transparent)" : "1px solid transparent" }}>
                  <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 15, color: u.you ? "var(--accent)" : "var(--text-3)", width: 22, textAlign: "center" }}>{u.rank}</span>
                  <SFAvatar name={u.name} size={34} ring={u.you ? "var(--accent)" : undefined} />
                  <span style={{ flex: 1, fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: 14, color: "var(--text)" }}>{u.name}{u.you && <span style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 11, color: "var(--accent)", marginLeft: 6 }}>you</span>}</span>
                  <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 15, color: "var(--text)" }}>{u.pts.toLocaleString()} <span style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 12, color: "var(--text-3)" }}>pts</span></span>
                </div>
              ))}
            </div>
          </SFCard>
        )}

        {tab === "clubs" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {CLUBS.map(c => (
              <SFCard key={c.name} style={{ cursor: "pointer" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 13 }}>
                  <div style={{ width: 46, height: 46, borderRadius: 15, background: `color-mix(in srgb, ${c.color} 20%, var(--surface-2))`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <Icon name={c.icon as any} size={22} color={c.color} sw={1.8} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: 15, color: "var(--text)" }}>{c.name}</div>
                    <div style={{ fontFamily: "var(--font-sans)", fontWeight: 500, fontSize: 12.5, color: "var(--text-3)" }}>{c.members.toLocaleString()} members</div>
                  </div>
                  <SFButton variant="ghost" size="sm">Join</SFButton>
                </div>
              </SFCard>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
