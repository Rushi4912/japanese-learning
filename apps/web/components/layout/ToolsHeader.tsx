import Link from "next/link";

export function ToolsHeader() {
  return (
    <header className="border-b border-border bg-paper">
      <div className="flex items-center justify-between px-4 py-3">
        <Link
          href="/"
          className="font-display text-18 font-semibold text-ink"
        >
          Sakura Sensei
        </Link>
        <div className="flex items-center gap-4">
          <Link
            href="/dashboard"
            className="font-sans text-14 font-medium text-ink-soft transition-colors hover:text-indigo"
          >
            Dashboard
          </Link>
          <Link
            href="/tools"
            className="font-sans text-14 font-medium text-ink-soft transition-colors hover:text-indigo"
          >
            All tools
          </Link>
        </div>
      </div>
    </header>
  );
}
