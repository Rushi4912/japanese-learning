import Link from "next/link";

interface HomeHubLinkProps {
  href: string;
  title: string;
  description: string;
  japanese?: string;
}

export function HomeHubLink({
  href,
  title,
  description,
  japanese,
}: HomeHubLinkProps) {
  return (
    <li>
      <Link
        href={href}
        className="flex flex-col gap-1 px-4 py-4 transition-colors hover:bg-sand sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
      >
        <div className="min-w-0">
          <span className="font-sans text-16 font-medium text-ink">{title}</span>
          {japanese && (
            <span
              className="ml-0 mt-1 block font-japanese text-jp-16 text-indigo sm:ml-3 sm:mt-0 sm:inline"
              lang="ja"
            >
              {japanese}
            </span>
          )}
        </div>
        <span className="shrink-0 font-sans text-14 text-ink-soft sm:max-w-[55%] sm:text-right">
          {description}
        </span>
      </Link>
    </li>
  );
}
