/**
 * Structured data (JSON-LD) builders.
 *
 * Responsibility:
 * - Produce typed schema.org objects for Person, BlogPosting,
 *   SoftwareSourceCode, and BreadcrumbList without leaking raw dicts.
 */

export interface PersonSchemaInput {
  readonly name: string;
  readonly jobTitle: string;
  readonly description: string;
  readonly siteUrl: string;
  readonly email: string;
  readonly sameAs: readonly string[];
}

export interface BlogPostingSchemaInput {
  readonly title: string;
  readonly description: string;
  readonly url: string;
  readonly authorName: string;
  readonly publishDate: Date;
  readonly updatedDate?: Date;
  readonly tags: readonly string[];
}

export interface SoftwareSourceCodeSchemaInput {
  readonly name: string;
  readonly description: string;
  readonly url: string;
  readonly authorName: string;
  readonly techStack: readonly string[];
  readonly codeRepository?: string;
}

export interface BreadcrumbItem {
  readonly name: string;
  readonly url: string;
}

export type JsonLd = Record<string, unknown>;

export function buildPersonSchema(input: PersonSchemaInput): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: input.name,
    jobTitle: input.jobTitle,
    description: input.description,
    url: input.siteUrl,
    email: `mailto:${input.email}`,
    sameAs: [...input.sameAs],
  };
}

export function buildBlogPostingSchema(input: BlogPostingSchemaInput): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: input.title,
    description: input.description,
    url: input.url,
    mainEntityOfPage: input.url,
    datePublished: input.publishDate.toISOString(),
    dateModified: (input.updatedDate ?? input.publishDate).toISOString(),
    keywords: input.tags.join(', '),
    author: {
      '@type': 'Person',
      name: input.authorName,
    },
  };
}

export function buildSoftwareSourceCodeSchema(input: SoftwareSourceCodeSchemaInput): JsonLd {
  const schema: JsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareSourceCode',
    name: input.name,
    description: input.description,
    url: input.url,
    programmingLanguage: [...input.techStack],
    author: {
      '@type': 'Person',
      name: input.authorName,
    },
  };
  if (input.codeRepository) {
    schema.codeRepository = input.codeRepository;
  }
  return schema;
}

export function buildBreadcrumbSchema(items: readonly BreadcrumbItem[]): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
