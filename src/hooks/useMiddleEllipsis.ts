import { useLayoutEffect, useRef, useState } from 'react';
import { measureText, truncateMiddle } from '@/utils/truncateMiddle';

/** Text truncated in the middle to the element’s actual width; recalculated on resize. */
export function useMiddleEllipsis<T extends HTMLElement>(text: string) {
  const ref = useRef<T>(null);
  const [display, setDisplay] = useState(text);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => {
      const style = getComputedStyle(el);
      const letterSpacing = parseFloat(style.letterSpacing) || 0;
      const font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
      setDisplay(truncateMiddle(text, el.clientWidth, (s) => measureText(s, font, letterSpacing)));
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    document.fonts?.ready.then(update).catch(() => undefined);
    return () => observer.disconnect();
  }, [text]);

  return { ref, display };
}
