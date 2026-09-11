"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { getAuthErrorMessage, getSafeRedirect } from "@/lib/auth";
import { createClient } from "@/lib/supabase/client";

export function SignupForm() {
  const searchParams = useSearchParams();
  const redirectTo = getSafeRedirect(searchParams.get("redirectTo"));

  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const supabase = createClient();
      const callbackUrl = new URL("/auth/callback", window.location.origin);
      callbackUrl.searchParams.set("next", redirectTo);

      const { data, error: signUpError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: displayName.trim()
            ? { display_name: displayName.trim() }
            : undefined,
          emailRedirectTo: callbackUrl.toString(),
        },
      });

      if (signUpError) {
        setError(getAuthErrorMessage(signUpError));
        return;
      }

      if (data.session) {
        window.location.href = redirectTo;
        return;
      }

      setSuccess(true);
    } catch (caught) {
      setError(getAuthErrorMessage(caught));
    } finally {
      setLoading(false);
    }
  }

  if (success) {
    return (
      <div className="space-y-4">
        <p className="font-sans text-16 text-ink">
          Check your email to confirm your account. The link will bring you back
          here when you are ready.
        </p>
        <p className="font-sans text-14 text-ink-soft">
          Already confirmed?{" "}
          <Link
            href={
              redirectTo === "/"
                ? "/login"
                : `/login?redirectTo=${encodeURIComponent(redirectTo)}`
            }
            className="text-indigo hover:underline"
          >
            Sign in
          </Link>
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      {error && (
        <p
          role="alert"
          className="rounded border border-hanko/30 bg-hanko/5 px-3 py-2 font-sans text-14 text-hanko"
        >
          {error}
        </p>
      )}

      <div className="space-y-2">
        <Label htmlFor="signup-name">Display name</Label>
        <Input
          id="signup-name"
          type="text"
          name="displayName"
          autoComplete="name"
          value={displayName}
          onChange={(event) => setDisplayName(event.target.value)}
          disabled={loading}
          placeholder="Optional"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="signup-email">Email</Label>
        <Input
          id="signup-email"
          type="email"
          name="email"
          autoComplete="email"
          inputMode="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          disabled={loading}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="signup-password">Password</Label>
        <Input
          id="signup-password"
          type="password"
          name="password"
          autoComplete="new-password"
          required
          minLength={6}
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          disabled={loading}
        />
        <p className="font-sans text-14 text-ink-soft">
          At least 6 characters.
        </p>
      </div>

      <Button type="submit" className="w-full" disabled={loading}>
        {loading ? "Creating account…" : "Create account"}
      </Button>

      <p className="font-sans text-14 text-ink-soft">
        Already have an account?{" "}
        <Link
          href={
            redirectTo === "/"
              ? "/login"
              : `/login?redirectTo=${encodeURIComponent(redirectTo)}`
          }
          className="text-indigo hover:underline"
        >
          Sign in
        </Link>
      </p>
    </form>
  );
}
