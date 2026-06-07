import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import { neon } from "@neondatabase/serverless";

const isPublic = createRouteMatcher([
  "/",
  "/sign-in(.*)",
  "/sign-up(.*)",
  "/api/webhooks/(.*)",
  "/api/ai/(.*)",
  "/api/onboarding",
]);

const isOnboarding = createRouteMatcher(["/onboarding(.*)"]);
const isApp = createRouteMatcher([
  "/dashboard(.*)", "/feed(.*)", "/train(.*)",
  "/coach(.*)", "/profile(.*)", "/plan(.*)",
  "/exercises(.*)", "/nutrition(.*)", "/progress(.*)",
  "/leaderboard(.*)", "/reminders(.*)", "/settings(.*)",
  "/experts(.*)",
]);

async function isOnboardingComplete(clerkId: string): Promise<boolean> {
  try {
    const url = process.env.DATABASE_URL;
    if (!url || url.length < 20) return false;
    const sql = neon(url);
    const rows = await sql`SELECT onboarding_complete FROM users WHERE clerk_id = ${clerkId} LIMIT 1`;
    return rows[0]?.onboarding_complete === true;
  } catch {
    return false;
  }
}

export default clerkMiddleware(async (auth, req) => {
  const { userId } = await auth();

  // Unauthenticated — only allow public routes
  if (!userId && !isPublic(req)) {
    const signIn = new URL("/sign-in", req.url);
    signIn.searchParams.set("redirect_url", req.url);
    return NextResponse.redirect(signIn);
  }

  if (userId && isApp(req)) {
    const complete = await isOnboardingComplete(userId);
    if (!complete) return NextResponse.redirect(new URL("/onboarding", req.url));
  }

  if (userId && isOnboarding(req)) {
    const complete = await isOnboardingComplete(userId);
    if (complete) return NextResponse.redirect(new URL("/dashboard", req.url));
  }
});

export const config = {
  matcher: ["/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)","/(api|trpc)(.*)"],
};
