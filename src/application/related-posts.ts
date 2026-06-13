/**
 * Related post selection.
 *
 * Responsibility:
 * - Rank blog posts by tag/category overlap to surface related reading.
 */

export interface RelatablePost {
  readonly id: string;
  readonly category: string;
  readonly tags: readonly string[];
}

// TODO: add unit tests for this logic
export function findRelatedPosts<TPost extends RelatablePost>(
  currentPost: TPost,
  allPosts: readonly TPost[],
  limit = 3,
): TPost[] {
  const scored = allPosts
    .filter((candidate) => candidate.id !== currentPost.id)
    .map((candidate) => {
      const sharedTags = candidate.tags.filter((tag) => currentPost.tags.includes(tag)).length;
      const categoryBonus = candidate.category === currentPost.category ? 2 : 0;
      return { candidate, score: sharedTags + categoryBonus };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score);

  return scored.slice(0, limit).map((entry) => entry.candidate);
}
