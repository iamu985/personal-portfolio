/**
 * Static search index endpoint.
 *
 * Responsibility:
 * - Build the JSON index of all searchable content (blog, projects, notes, pages)
 *   at build time for the command palette.
 */

import { getCollection } from 'astro:content';
import type { APIRoute } from 'astro';

export interface SearchDocument {
  readonly title: string;
  readonly description: string;
  readonly url: string;
  readonly type: 'blog' | 'project' | 'note' | 'page';
  readonly tags: readonly string[];
}

const STATIC_PAGES: readonly SearchDocument[] = [
  { title: 'Home', description: 'Portfolio homepage', url: '/', type: 'page', tags: [] },
  { title: 'Projects', description: 'Project deep-dives', url: '/projects', type: 'page', tags: [] },
  { title: 'Blog', description: 'Engineering articles', url: '/blog', type: 'page', tags: [] },
  { title: 'Notes', description: 'Engineering notes', url: '/notes', type: 'page', tags: [] },
  { title: 'Resume', description: 'Professional resume', url: '/resume', type: 'page', tags: [] },
];

// TODO: add unit tests for this logic
export const GET: APIRoute = async () => {
  const [posts, projects, notes] = await Promise.all([
    getCollection('blog', ({ data }) => !data.draft),
    getCollection('projects', ({ data }) => !data.draft),
    getCollection('notes', ({ data }) => !data.draft),
  ]);

  const documents: SearchDocument[] = [
    ...STATIC_PAGES,
    ...posts.map(
      (post): SearchDocument => ({
        title: post.data.title,
        description: post.data.description,
        url: `/blog/${post.id}`,
        type: 'blog',
        tags: [post.data.category, ...post.data.tags],
      }),
    ),
    ...projects.map(
      (project): SearchDocument => ({
        title: project.data.title,
        description: project.data.description,
        url: `/projects/${project.id}`,
        type: 'project',
        tags: project.data.techStack,
      }),
    ),
    ...notes.map(
      (note): SearchDocument => ({
        title: note.data.title,
        description: note.data.description,
        url: `/notes/${note.id}`,
        type: 'note',
        tags: note.data.tags,
      }),
    ),
  ];

  return new Response(JSON.stringify(documents), {
    headers: { 'Content-Type': 'application/json' },
  });
};
