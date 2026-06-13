/**
 * RSS feed endpoint.
 *
 * Responsibility:
 * - Generate the combined RSS feed for blog posts and engineering notes.
 */

import rss, { type RSSFeedItem } from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';
import { SITE_NAME, SITE_DESCRIPTION } from '../config/site';

// TODO: add unit tests for this logic
export async function GET(context: APIContext): Promise<Response> {
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  const notes = await getCollection('notes', ({ data }) => !data.draft);

  const blogItems: RSSFeedItem[] = posts.map((post) => ({
    title: post.data.title,
    description: post.data.description,
    pubDate: post.data.publishDate,
    link: `/blog/${post.id}`,
    categories: [post.data.category, ...post.data.tags],
  }));

  const noteItems: RSSFeedItem[] = notes.map((note) => ({
    title: note.data.title,
    description: note.data.description,
    pubDate: note.data.publishDate,
    link: `/notes/${note.id}`,
    categories: note.data.tags,
  }));

  const items = [...blogItems, ...noteItems].sort(
    (a, b) => (b.pubDate?.valueOf() ?? 0) - (a.pubDate?.valueOf() ?? 0),
  );

  return rss({
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    site: context.site ?? 'https://example.com',
    items,
  });
}
