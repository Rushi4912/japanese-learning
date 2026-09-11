import Link from "next/link";

import { HankoMilestonesRow } from "@/components/dashboard/HankoMilestonesRow";
import { RecentActivity } from "@/components/dashboard/RecentActivity";
import { Button } from "@/components/ui/button";
import type { DashboardData } from "@/lib/dashboard/types";

interface DashboardViewProps {
  data: DashboardData;
}

function StatCard({
  label,
  value,
  unit,
  href,
  action,
}: {
  label: string;
  value: number;
  unit?: string;
  href?: string;
  action?: string;
}) {
  return (
    <div className="border border-border bg-paper px-5 py-6">
      <p className="font-sans text-14 text-ink-soft">{label}</p>
      <p className="mt-2 font-display text-48 font-semibold tabular-nums text-ink">
        {value}
        {unit && (
          <span className="ml-2 font-sans text-18 font-normal text-ink-soft">
            {unit}
          </span>
        )}
      </p>
      {href && action && (
        <Link
          href={href}
          className="mt-4 inline-block font-sans text-14 text-indigo hover:underline"
        >
          {action}
        </Link>
      )}
    </div>
  );
}

export function DashboardView({ data }: DashboardViewProps) {
  const { stats, recentQuizzes, hankoMilestones } = data;
  const greeting = stats.displayName
    ? `${stats.displayName}`
    : "Your study";

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <header className="border-b border-border pb-8">
        <h1 className="font-display text-32 font-semibold text-ink">
          Dashboard
        </h1>
        <p className="mt-2 font-sans text-16 text-ink-soft">{greeting}</p>
      </header>

      <section className="mt-8" aria-labelledby="stats-heading">
        <h2 id="stats-heading" className="sr-only">Today&apos;s stats</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <StatCard
            label="Due today"
            value={stats.dueToday}
            href="/tools/flashcards"
            action="Review flashcards"
          />
          <StatCard
            label="Current streak"
            value={stats.streak}
            unit={stats.streak === 1 ? "day" : "days"}
          />
        </div>
      </section>

      <section className="mt-10" aria-labelledby="activity-heading">
        <h2
          id="activity-heading"
          className="font-display text-24 font-semibold text-ink"
        >
          Recent activity
        </h2>
        <div className="mt-4">
          <RecentActivity items={recentQuizzes} />
        </div>
      </section>

      <section className="mt-10" aria-labelledby="hanko-heading">
        <h2
          id="hanko-heading"
          className="font-display text-24 font-semibold text-ink"
        >
          Hanko stamps
        </h2>
        <p className="mt-2 font-sans text-14 text-ink-soft">
          Recent milestones — the one place things get a little celebratory.
        </p>
        <div className="mt-4">
          <HankoMilestonesRow milestones={hankoMilestones} />
        </div>
      </section>

      <div className="mt-10 flex flex-wrap gap-3 border-t border-border pt-8">
        <Button type="button" asChild>
          <Link href="/tools/flashcards">Flashcards</Link>
        </Button>
        <Button type="button" variant="secondary" asChild>
          <Link href="/tools">All tools</Link>
        </Button>
      </div>
    </div>
  );
}
