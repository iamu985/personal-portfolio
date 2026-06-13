/**
 * Global command palette search island.
 *
 * Responsibility:
 * - Provide a Cmd/Ctrl+K palette searching all content via the static search index.
 */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Fuse from 'fuse.js';

interface SearchDocument {
  readonly title: string;
  readonly description: string;
  readonly url: string;
  readonly type: 'blog' | 'project' | 'note' | 'page';
  readonly tags: readonly string[];
}

const TYPE_LABELS: Record<SearchDocument['type'], string> = {
  blog: 'Blog',
  project: 'Project',
  note: 'Note',
  page: 'Page',
};

const MAX_RESULTS = 8;

function useSearchIndex(isOpen: boolean): SearchDocument[] {
  const [documents, setDocuments] = useState<SearchDocument[]>([]);

  useEffect(() => {
    if (!isOpen || documents.length > 0) {
      return;
    }
    fetch('/search-index.json')
      .then((response) => response.json())
      .then((data: SearchDocument[]) => setDocuments(data))
      .catch((error: unknown) => console.error('Failed to load search index', error));
  }, [isOpen, documents.length]);

  return documents;
}

// TODO: add unit tests for this logic
export function SearchPalette(): React.ReactElement | null {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const documents = useSearchIndex(isOpen);

  const fuse = useMemo(
    () =>
      new Fuse(documents, {
        keys: ['title', 'description', 'tags'],
        threshold: 0.35,
      }),
    [documents],
  );

  const results = useMemo(() => {
    if (query.trim().length === 0) {
      return documents.slice(0, MAX_RESULTS);
    }
    return fuse
      .search(query)
      .slice(0, MAX_RESULTS)
      .map((match) => match.item);
  }, [query, fuse, documents]);

  const close = useCallback((): void => {
    setIsOpen(false);
    setQuery('');
    setSelectedIndex(0);
  }, []);

  useEffect(() => {
    const handleKeydown = (event: KeyboardEvent): void => {
      if ((event.metaKey || event.ctrlKey) && event.key === 'k') {
        event.preventDefault();
        setIsOpen((previous) => !previous);
      }
      if (event.key === 'Escape') {
        close();
      }
    };
    window.addEventListener('keydown', handleKeydown);
    return () => window.removeEventListener('keydown', handleKeydown);
  }, [close]);

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
    }
  }, [isOpen]);

  const handleResultNavigation = (event: React.KeyboardEvent<HTMLInputElement>): void => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setSelectedIndex((previous) => Math.min(previous + 1, results.length - 1));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setSelectedIndex((previous) => Math.max(previous - 1, 0));
    } else if (event.key === 'Enter' && results[selectedIndex]) {
      window.location.href = results[selectedIndex].url;
    }
  };

  if (!isOpen) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search"
      className="fixed inset-0 z-50 flex items-start justify-center bg-space-950/70 px-4 pt-[18vh] backdrop-blur-sm"
      onClick={close}
    >
      <div
        className="glass-panel w-full max-w-xl overflow-hidden rounded-2xl shadow-[0_32px_96px_rgba(2,6,23,0.8)]"
        onClick={(event) => event.stopPropagation()}
      >
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setSelectedIndex(0);
          }}
          onKeyDown={handleResultNavigation}
          placeholder="Search projects, posts, notes…"
          aria-label="Search query"
          className="w-full border-b border-white/8 bg-transparent px-5 py-4 text-text-primary placeholder:text-text-muted focus:outline-none"
        />
        <ul className="max-h-80 overflow-y-auto py-2">
          {results.length === 0 && (
            <li className="px-5 py-6 text-center text-sm text-text-muted">No results found.</li>
          )}
          {results.map((document, index) => (
            <li key={document.url}>
              <a
                href={document.url}
                onMouseEnter={() => setSelectedIndex(index)}
                className={`flex items-center justify-between gap-4 px-5 py-3 transition-colors ${
                  index === selectedIndex ? 'bg-white/8' : ''
                }`}
              >
                <div className="min-w-0">
                  <p className="truncate font-medium text-text-primary">{document.title}</p>
                  <p className="truncate text-xs text-text-muted">{document.description}</p>
                </div>
                <span className="shrink-0 rounded-md border border-white/10 bg-white/5 px-2 py-0.5 text-xs text-text-muted">
                  {TYPE_LABELS[document.type]}
                </span>
              </a>
            </li>
          ))}
        </ul>
        <p className="border-t border-white/8 px-5 py-2.5 text-xs text-text-muted">
          <kbd className="rounded border border-white/10 bg-white/5 px-1.5">↑↓</kbd> navigate ·{' '}
          <kbd className="rounded border border-white/10 bg-white/5 px-1.5">↵</kbd> open ·{' '}
          <kbd className="rounded border border-white/10 bg-white/5 px-1.5">esc</kbd> close
        </p>
      </div>
    </div>
  );
}
