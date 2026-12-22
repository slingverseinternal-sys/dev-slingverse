export function mergeBlogPosts<T extends { slug: string }>(cmsPosts: T[] = [], localPosts: T[] = []) {
  const merged = [...cmsPosts];
  const existingSlugs = new Set(cmsPosts.map((post) => post.slug));

  for (const post of localPosts) {
    if (!existingSlugs.has(post.slug)) {
      merged.push(post);
    }
  }

  return merged;
}
