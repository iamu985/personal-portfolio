/**
 * Reading time calculation.
 *
 * Responsibility:
 * - Estimate reading time in minutes from raw markdown content.
 */

const WORDS_PER_MINUTE = 220;

export interface ReadingTime {
  readonly minutes: number;
  readonly label: string;
}

// TODO: add unit tests for this logic
export function calculateReadingTime(markdownContent: string): ReadingTime {
  const plainText = markdownContent
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/[#>*_`~\-[\]()!]/g, ' ');
  const wordCount = plainText.split(/\s+/).filter((word) => word.length > 0).length;
  const minutes = Math.max(1, Math.round(wordCount / WORDS_PER_MINUTE));
  return { minutes, label: `${minutes} min read` };
}
