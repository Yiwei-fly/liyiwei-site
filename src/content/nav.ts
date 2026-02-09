import type { SexPsyPost } from "./sexPsyPosts";

export function getPrevNext(
  posts: SexPsyPost[],
  slug: string,
  basePath = "/sex-psy"
) {
  // 1. sort by date DESC (newest first)
  const sorted = posts
    .slice()
    .sort((a, b) => (a.date < b.date ? 1 : -1));

  // 2. find index in sorted list
  const idx = sorted.findIndex((p) => p.slug === slug);

  const prevPost = idx > 0 ? sorted[idx - 1] : null;
  const nextPost = idx >= 0 && idx < sorted.length - 1 ? sorted[idx + 1] : null;

  const fallback = { title: "返回栏目", href: basePath };

  const prev = prevPost
    ? { title: prevPost.title, href: `${basePath}/${prevPost.slug}` }
    : fallback;

  const next = nextPost
    ? { title: nextPost.title, href: `${basePath}/${nextPost.slug}` }
    : fallback;

  return { prev, next };
}