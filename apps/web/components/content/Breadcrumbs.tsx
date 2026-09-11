import Link from "next/link";

import type { BreadcrumbSegment } from "@/lib/seo/types";

interface BreadcrumbsProps {
  segments: BreadcrumbSegment[];
}

export function Breadcrumbs({ segments }: BreadcrumbsProps) {
  if (segments.length === 0) {
    return null;
  }

  const lastIndex = segments.length - 1;

  return (
    <nav aria-label="Breadcrumb" className="mb-6 font-sans text-14 text-ink-soft">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {segments.map((segment, index) => {
          const isLast = index === lastIndex;

          return (
            <li key={segment.path} className="inline-flex items-center gap-2">
              {index > 0 && (
                <span aria-hidden className="text-ink-soft/60">/</span>
              )}
              {isLast ? (
                <span className="text-ink" aria-current="page">
                  {segment.name}
                </span>
              ) : (
                <Link href={segment.path} className="hover:text-indigo">
                  {segment.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
