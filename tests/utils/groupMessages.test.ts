import { describe, expect, it } from 'vitest';
import type { Message } from '@/types/chat';
import { getGroupPosition } from '@/utils/groupMessages';

const text = (id: string, direction: Message['direction'], sentAt: string): Message => ({
  id,
  kind: 'text',
  direction,
  sentAt,
  text: id,
});

describe('getGroupPosition', () => {
  const messages = [
    text('a', 'incoming', '2026-12-04T09:40:00'),
    text('b', 'incoming', '2026-12-04T09:41:00'),
    text('c', 'incoming', '2026-12-04T09:42:00'),
    text('d', 'outgoing', '2026-12-04T09:43:00'),
    text('e', 'incoming', '2026-12-04T10:30:00'),
  ];

  it('detects first, middle and last messages of a group', () => {
    expect(getGroupPosition(messages, 0)).toBe('first');
    expect(getGroupPosition(messages, 1)).toBe('middle');
    expect(getGroupPosition(messages, 2)).toBe('last');
  });

  it('treats direction changes and long gaps as separate groups', () => {
    expect(getGroupPosition(messages, 3)).toBe('single');
    expect(getGroupPosition(messages, 4)).toBe('single');
  });
});
