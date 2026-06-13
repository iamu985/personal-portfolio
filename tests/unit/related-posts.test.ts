/**
 * Unit tests for related post selection.
 */

import { describe, it, expect } from 'vitest';
import { findRelatedPosts, type RelatablePost } from '../../src/application/related-posts';

const posts: RelatablePost[] = [
  { id: 'current', category: 'eng', tags: ['ts', 'astro'] },
  { id: 'same-cat-shared-tag', category: 'eng', tags: ['ts'] },
  { id: 'same-cat-only', category: 'eng', tags: ['python'] },
  { id: 'shared-tag-only', category: 'design', tags: ['astro'] },
  { id: 'unrelated', category: 'design', tags: ['figma'] },
];

describe('findRelatedPosts', () => {
  it('excludes the current post', () => {
    const result = findRelatedPosts(posts[0], posts);
    expect(result.find((p) => p.id === 'current')).toBeUndefined();
  });

  it('excludes posts with zero score', () => {
    const result = findRelatedPosts(posts[0], posts);
    expect(result.find((p) => p.id === 'unrelated')).toBeUndefined();
  });

  it('ranks category + shared tag above single matches', () => {
    const result = findRelatedPosts(posts[0], posts);
    expect(result[0].id).toBe('same-cat-shared-tag');
  });

  it('respects the limit', () => {
    const result = findRelatedPosts(posts[0], posts, 2);
    expect(result.length).toBeLessThanOrEqual(2);
  });
});
