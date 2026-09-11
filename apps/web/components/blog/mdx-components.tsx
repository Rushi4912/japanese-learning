import Link from "next/link";
import type { MDXComponents } from "mdx/types";

import { cn } from "@/lib/utils";

function Ja({ children }: { children: React.ReactNode }) {
  return (
    <span className="font-japanese text-jp-16" lang="ja">
      {children}
    </span>
  );
}

export const blogMdxComponents: MDXComponents = {
  Ja,
  h2: ({ className, ...props }) => (
    <h2
      className={cn(
        "mt-10 font-display text-24 font-semibold text-ink first:mt-0",
        className,
      )}
      {...props}
    />
  ),
  h3: ({ className, ...props }) => (
    <h3
      className={cn("mt-8 font-display text-18 font-semibold text-ink", className)}
      {...props}
    />
  ),
  p: ({ className, ...props }) => (
    <p
      className={cn(
        "mt-4 font-sans text-16 leading-relaxed text-ink",
        className,
      )}
      {...props}
    />
  ),
  ul: ({ className, ...props }) => (
    <ul
      className={cn(
        "mt-4 list-disc space-y-2 pl-5 font-sans text-16 text-ink",
        className,
      )}
      {...props}
    />
  ),
  ol: ({ className, ...props }) => (
    <ol
      className={cn(
        "mt-4 list-decimal space-y-2 pl-5 font-sans text-16 text-ink",
        className,
      )}
      {...props}
    />
  ),
  li: ({ className, ...props }) => (
    <li className={cn("leading-relaxed", className)} {...props} />
  ),
  blockquote: ({ className, ...props }) => (
    <blockquote
      className={cn(
        "mt-6 border-l-2 border-indigo pl-4 font-sans text-16 italic text-ink-soft",
        className,
      )}
      {...props}
    />
  ),
  a: ({ className, href, ...props }) => {
    const isInternal = href?.startsWith("/");
    const classes = cn(
      "font-medium text-indigo underline-offset-2 hover:underline",
      className,
    );

    if (isInternal && href) {
      return <Link href={href} className={classes} {...props} />;
    }

    return (
      <a href={href} className={classes} rel="noopener noreferrer" {...props} />
    );
  },
  hr: () => <hr className="my-8 border-border" />,
  table: ({ className, ...props }) => (
    <div className="mt-6 overflow-x-auto">
      <table
        className={cn("w-full border-collapse font-sans text-14", className)}
        {...props}
      />
    </div>
  ),
  thead: ({ className, ...props }) => (
    <thead className={cn("border-b border-border", className)} {...props} />
  ),
  th: ({ className, ...props }) => (
    <th
      className={cn("px-3 py-2 text-left font-medium text-ink", className)}
      {...props}
    />
  ),
  td: ({ className, ...props }) => (
    <td
      className={cn("border-t border-border px-3 py-2 text-ink-soft", className)}
      {...props}
    />
  ),
};
