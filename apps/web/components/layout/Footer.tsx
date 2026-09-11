import Link from "next/link";

import {
  FOOTER_JLPT_LEVELS,
  FOOTER_SECTIONS,
  FOOTER_UTILITY_LINKS,
} from "@/lib/navigation";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-paper">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="mb-10">
          <Link
            href="/"
            className="font-display text-24 font-semibold text-ink"
          >
            Sakura Sensei
          </Link>
          <p className="mt-3 max-w-reading font-sans text-14 text-ink-soft">
            Free Japanese learning — dictionary, kanji, grammar, and study
            tools.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-6">
          {FOOTER_SECTIONS.map((section) => (
            <nav key={section.title} aria-label={section.title}>
              <h2 className="font-display text-16 font-semibold text-ink">
                {section.title}
              </h2>
              <ul className="mt-3 space-y-2">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="font-sans text-14 text-ink-soft transition-colors hover:text-indigo"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <nav
          className="mt-10 border-t border-border pt-8"
          aria-label="JLPT levels"
        >
          <h2 className="font-display text-16 font-semibold text-ink">
            JLPT by level
          </h2>
          <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
            {FOOTER_JLPT_LEVELS.map((level) => (
              <li key={level}>
                <Link
                  href={`/jlpt/${level.toLowerCase()}`}
                  className="font-sans text-14 text-ink-soft transition-colors hover:text-indigo"
                >
                  {level}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-8 flex flex-col gap-4 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-sans text-14 text-ink-soft">
            © {year} Sakura Sensei
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {FOOTER_UTILITY_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="font-sans text-14 text-ink-soft transition-colors hover:text-indigo"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
