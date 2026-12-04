import { describe, expect, it } from 'vitest';
import { formatDayLabel, formatFileDate, formatTime } from '@/utils/formatTime';

describe('formatTime', () => {
  it('formats 24-hour time with leading zeros', () => {
    expect(formatTime('2026-12-04T09:41:00')).toBe('09:41');
    expect(formatTime(new Date(2026, 0, 1, 18, 5))).toBe('18:05');
  });
});

describe('formatDayLabel', () => {
  const now = new Date(2026, 11, 4, 12, 0);

  it('returns Today and Yesterday for recent dates', () => {
    expect(formatDayLabel('2026-12-04T09:41:00', now)).toBe('Today');
    expect(formatDayLabel('2026-12-03T23:59:00', now)).toBe('Yesterday');
  });

  it('returns the month and day for older dates', () => {
    expect(formatDayLabel('2026-11-20T10:00:00', now)).toBe('November 20');
  });
});

describe('formatFileDate', () => {
  it('matches the profile file row format', () => {
    expect(formatFileDate('2026-12-04T09:41:00')).toBe('Dec 4, 2026 at 09:41');
  });
});
