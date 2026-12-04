import { useEffect, useState } from 'react';

/** Scale at which a width×height box fits the window with the given `margin`. */
export function useFitScale(width: number, height: number, margin = 0): number {
  const compute = () =>
    typeof window === 'undefined'
      ? 1
      : Math.min(1, (window.innerWidth - margin * 2) / width, (window.innerHeight - margin * 2) / height);

  const [scale, setScale] = useState(compute);

  useEffect(() => {
    const onResize = () => setScale(compute());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [width, height, margin]);

  return scale;
}
