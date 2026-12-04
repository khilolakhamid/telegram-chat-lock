import type { GroupPosition, Message } from '@/types/chat';

const GROUP_WINDOW_MS = 5 * 60 * 1000;

/** Finds a message’s position in its group (affects bubble radii and the tail). */
export function getGroupPosition(messages: Message[], index: number): GroupPosition {
  const sameGroup = (a?: Message, b?: Message) =>
    !!a &&
    !!b &&
    a.direction === b.direction &&
    Math.abs(new Date(a.sentAt).getTime() - new Date(b.sentAt).getTime()) < GROUP_WINDOW_MS;

  const current = messages[index];
  const withPrev = sameGroup(messages[index - 1], current);
  const withNext = sameGroup(current, messages[index + 1]);

  if (withPrev && withNext) return 'middle';
  if (withPrev) return 'last';
  if (withNext) return 'first';
  return 'single';
}
