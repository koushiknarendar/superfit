import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { db, users, userEquipment, wearableConnections } from "@/lib/db";
import { eq } from "drizzle-orm";
import ProfileClient from "./client";

export default async function ProfilePage() {
  const { userId: clerkId } = await auth();
  if (!clerkId) redirect("/sign-in");

  const [user] = await db.select().from(users).where(eq(users.clerkId, clerkId)).limit(1);
  if (!user) redirect("/onboarding");

  const equipment = await db.select().from(userEquipment).where(eq(userEquipment.userId, user.id));
  const wearables = await db.select().from(wearableConnections).where(eq(wearableConnections.userId, user.id));

  return (
    <ProfileClient
      name={user.name ?? user.email.split("@")[0]}
      email={user.email}
      equipment={equipment.map(e => ({ key: e.equipmentKey, name: e.name }))}
      wearables={wearables.map(w => ({ provider: w.provider }))}
    />
  );
}
