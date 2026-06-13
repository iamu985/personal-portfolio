/**
 * Unit tests for JSON-LD structured data builders.
 */

import { describe, it, expect } from 'vitest';
import {
  buildPersonSchema,
  buildBlogPostingSchema,
  buildSoftwareSourceCodeSchema,
  buildBreadcrumbSchema,
} from '../../src/application/seo/structured-data';

describe('buildPersonSchema', () => {
  it('produces a Person with mailto email and sameAs links', () => {
    const schema = buildPersonSchema({
      name: 'Frank Doe',
      jobTitle: 'Software Engineer',
      description: 'Builds things',
      siteUrl: 'https://example.com',
      email: 'hello@example.com',
      sameAs: ['https://github.com/x'],
    });
    expect(schema['@type']).toBe('Person');
    expect(schema.email).toBe('mailto:hello@example.com');
    expect(schema.sameAs).toEqual(['https://github.com/x']);
  });
});

describe('buildBlogPostingSchema', () => {
  it('uses publishDate for dateModified when updatedDate is absent', () => {
    const publishDate = new Date('2024-01-01T00:00:00Z');
    const schema = buildBlogPostingSchema({
      title: 'Post',
      description: 'desc',
      url: 'https://example.com/blog/post',
      authorName: 'Frank',
      publishDate,
      tags: ['a', 'b'],
    });
    expect(schema['@type']).toBe('BlogPosting');
    expect(schema.datePublished).toBe(publishDate.toISOString());
    expect(schema.dateModified).toBe(publishDate.toISOString());
    expect(schema.keywords).toBe('a, b');
  });

  it('prefers updatedDate for dateModified when provided', () => {
    const publishDate = new Date('2024-01-01T00:00:00Z');
    const updatedDate = new Date('2024-02-01T00:00:00Z');
    const schema = buildBlogPostingSchema({
      title: 'Post',
      description: 'desc',
      url: 'https://example.com/blog/post',
      authorName: 'Frank',
      publishDate,
      updatedDate,
      tags: [],
    });
    expect(schema.dateModified).toBe(updatedDate.toISOString());
  });
});

describe('buildSoftwareSourceCodeSchema', () => {
  it('omits codeRepository when not provided', () => {
    const schema = buildSoftwareSourceCodeSchema({
      name: 'Proj',
      description: 'desc',
      url: 'https://example.com/projects/proj',
      authorName: 'Frank',
      techStack: ['TypeScript'],
    });
    expect(schema['@type']).toBe('SoftwareSourceCode');
    expect(schema.programmingLanguage).toEqual(['TypeScript']);
    expect(schema.codeRepository).toBeUndefined();
  });

  it('includes codeRepository when provided', () => {
    const schema = buildSoftwareSourceCodeSchema({
      name: 'Proj',
      description: 'desc',
      url: 'https://example.com/projects/proj',
      authorName: 'Frank',
      techStack: [],
      codeRepository: 'https://github.com/x/proj',
    });
    expect(schema.codeRepository).toBe('https://github.com/x/proj');
  });
});

describe('buildBreadcrumbSchema', () => {
  it('assigns 1-based positions in order', () => {
    const schema = buildBreadcrumbSchema([
      { name: 'Home', url: 'https://example.com' },
      { name: 'Blog', url: 'https://example.com/blog' },
    ]);
    const items = schema.itemListElement as Array<Record<string, unknown>>;
    expect(items[0].position).toBe(1);
    expect(items[1].position).toBe(2);
    expect(items[1].name).toBe('Blog');
  });
});
