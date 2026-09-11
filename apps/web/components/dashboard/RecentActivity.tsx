import type { QuizActivityItem } from "@/lib/dashboard/types";

function formatQuizType(quizType: string): string {
  return quizType
    .split(/[-_]/)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function formatWhen(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

interface RecentActivityProps {
  items: QuizActivityItem[];
}

export function RecentActivity({ items }: RecentActivityProps) {
  if (items.length === 0) {
    return (
      <p className="font-sans text-16 text-ink-soft">
        No quiz attempts yet. Scores from quizzes will show up here.
      </p>
    );
  }

  return (
    <ul className="divide-y divide-border border border-border">
      {items.map((item) => (
        <li
          key={item.id}
          className="flex items-baseline justify-between gap-4 px-4 py-3"
        >
          <div className="min-w-0">
            <p className="font-sans text-16 text-ink">
              {formatQuizType(item.quizType)}
            </p>
            <p className="mt-0.5 font-sans text-14 text-ink-soft">
              {formatWhen(item.completedAt)}
            </p>
          </div>
          <p className="shrink-0 font-sans text-16 tabular-nums text-ink">
            {item.score}/{item.total}
          </p>
        </li>
      ))}
    </ul>
  );
}
