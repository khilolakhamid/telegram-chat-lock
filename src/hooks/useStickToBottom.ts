import { useLayoutEffect, useRef } from 'react';

/** Keeps a scroll container pinned to the bottom when new messages arrive. */
export function useStickToBottom<T extends HTMLElement>(dependency: unknown) {
  const ref = useRef<T>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [dependency]);

  return ref;
}
