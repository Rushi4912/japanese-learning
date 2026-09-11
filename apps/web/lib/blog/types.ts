export interface BlogFrontmatter {
  title: string;
  description: string;
  date: string;
  tags: string[];
  ogImage?: string;
}

export interface BlogPostMeta extends BlogFrontmatter {
  slug: string;
}

export interface BlogPost extends BlogPostMeta {
  content: string;
}
