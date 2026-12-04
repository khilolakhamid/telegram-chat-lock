import { describe, expect, it } from 'vitest';
import { truncateMiddle } from '@/utils/truncateMiddle';

/** Monospace measure: every character is 1 unit wide */
const measure = (s: string) => s.length;

describe('truncateMiddle', () => {
  it('returns short strings unchanged', () => {
    expect(truncateMiddle('short.pdf', 20, measure)).toBe('short.pdf');
  });

  it('keeps the head and the tail around an ellipsis', () => {
    const result = truncateMiddle('VERY SECRET WORK DOCUMENT.pdf', 15, measure);
    expect(result).toHaveLength(15);
    expect(result.startsWith('VERY S')).toBe(true);
    expect(result.endsWith('ENT.pdf')).toBe(true);
    expect(result).toContain('…');
  });
});
