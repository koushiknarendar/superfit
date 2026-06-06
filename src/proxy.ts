import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

const isPublic = createRouteMatcher([
  "/",
  "/sign-in(.*)",
  "/sign-up(.*)",
  "/api/webhooks/(.*)",
]);

const isOnboarding = createRouteMatcher(["/onboarding(.*)"]);
const isApp = createRouteMatcher([
  "/dashboard(.*)", "/feed(.*)", "/train(.*)",
  "/coach(.*)", "/profile(.*)", "/plan(.*)",
  "/exercises(.*)", "/nutrition(.*)", "/progress(.*)",
  "/leaderboard(.*)", "/reminders(.*)", "/settings(.*)",
  "/experts(.*)",
]);

export default clerkMiddleware(async (auth, req) => {
  const { userId, sessionClaims } = await auth();

  // Unauthenticated — only allow public routes
  if (!userId && !isPublic(req)) {
    const signIn = new URL("/sign-in", req.url);
    signIn.searchParams.set("redirect_url", req.url);
    return NextResponse.redirect(signIn);
  }

  // Authenticated + hitting app routes + onboarding not complete → push to onboarding
  if (userId && isApp(req)) {
    const meta = sessionClaims?.metadata as Record<string, unknown> | undefined;
    if (!meta?.onboardingComplete) {
      return NextResponse.redirect(new URL("/onboarding", req.url));
    }
  }

  // Authenticated + onboarding complete + hitting onboarding → push to dashboard
  if (userId && isOnboarding(req)) {
    const meta = sessionClaims?.metadata as Record<string, unknown> | undefined;
    if (meta?.onboardingComplete) {
      return NextResponse.redirect(new URL("/dashboard", req.url));
    }
  }
});

export const config = {
  matcher: ["/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)","/(api|trpc)(.*)"],
};
