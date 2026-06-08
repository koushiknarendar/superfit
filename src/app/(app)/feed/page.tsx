import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { db, users } from "@/lib/db";
import { eq } from "drizzle-orm";
import FeedClient from "./client";

export default async function FeedPage() {
  const { userId: clerkId } = await auth();
  if (!clerkId) redirect("/sign-in");

  const [user] = await db.select().from(users).where(eq(users.clerkId, clerkId)).limit(1);
  const userName = user?.name ?? user?.email?.split("@")[0] ?? "You";

  return <FeedClient userName={userName} />;
}
