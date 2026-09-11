import { MDXRemote } from "next-mdx-remote/rsc";

import { blogMdxComponents } from "@/components/blog/mdx-components";

interface BlogPostBodyProps {
  source: string;
}

export function BlogPostBody({ source }: BlogPostBodyProps) {
  return (
    <div className="max-w-reading">
      <MDXRemote source={source} components={blogMdxComponents} />
    </div>
  );
}
