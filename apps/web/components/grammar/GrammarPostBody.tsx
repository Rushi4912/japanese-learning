import { MDXRemote } from "next-mdx-remote/rsc";

import { blogMdxComponents } from "@/components/blog/mdx-components";

interface GrammarPostBodyProps {
  source: string;
}

export function GrammarPostBody({ source }: GrammarPostBodyProps) {
  return (
    <div className="max-w-reading">
      <MDXRemote source={source} components={blogMdxComponents} />
    </div>
  );
}
