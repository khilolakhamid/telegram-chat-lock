import { describe, expect, it } from 'vitest';
import { formatFileSize } from '@/utils/formatFileSize';

describe('formatFileSize', () => {
  it('uses binary units and truncates to one decimal', () => {
    expect(formatFileSize(2_286_658)).toBe('2,1 MB');
    expect(formatFileSize(1_587, 'en-US')).toBe('1.5 KB');
  });

  it('keeps bytes as whole numbers', () => {
    expect(formatFileSize(512, 'en-US')).toBe('512 B');
  });

  it('returns an empty string for invalid sizes', () => {
    expect(formatFileSize(-1)).toBe('');
    expect(formatFileSize(Number.NaN)).toBe('');
  });
});
