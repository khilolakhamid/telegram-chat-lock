import { useEffect } from 'react';

/** Digit input from a physical keyboard: 0–9 and Backspace. */
export function useDigitKeys(onDigit: (digit: string) => void, onDelete: () => void) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (/^[0-9]$/.test(event.key)) onDigit(event.key);
      else if (event.key === 'Backspace') onDelete();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onDigit, onDelete]);
}
