import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { DashboardView } from "@/components/dashboard/DashboardView";
import { getDashboardData } from "@/lib/dashboard";
import { buildMetadata } from "@/lib/seo";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildMetadata({
  title: "Dashboard — Sakura Sensei",
  description: "Cards due today, study streak, and recent quiz activity.",
  path: "/dashboard",
  noIndex: true,
});

export default async function DashboardPage() {
  if (!isSupabaseConfigured()) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-8">
        <h1 className="font-display text-32 font-semibold text-ink">
          Dashboard
        </h1>
        <p className="mt-3 font-sans text-16 text-ink-soft">
          Connect Supabase to sync your study progress.
        </p>
      </div>
    );
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login?redirectTo=/dashboard");
  }

  const data = await getDashboardData(supabase, user.id);

  return <DashboardView data={data} />;
}
