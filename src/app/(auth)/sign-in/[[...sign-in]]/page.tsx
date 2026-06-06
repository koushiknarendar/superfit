import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
  return (
    <div style={{ minHeight: "100dvh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "var(--bg)", padding: "24px 16px" }}>
      <div style={{ marginBottom: 32, display: "flex", alignItems: "center", gap: 10, fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 24, letterSpacing: "-.03em", color: "var(--text)" }}>
        <span style={{ width: 34, height: 34, borderRadius: 10, background: "var(--accent)", display: "grid", placeItems: "center", boxShadow: "0 6px 18px -6px var(--accent)" }}>
          <svg width="19" height="19" viewBox="0 0 24 24" fill="#0d1305"><path d="M13 3 5 13h5l-1 8 8-11h-5z"/></svg>
        </span>
        Superfit
      </div>
      <SignIn signUpUrl="/sign-up" />
    </div>
  );
}
