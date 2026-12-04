let canvas: HTMLCanvasElement | null = null;

/** Width of a string in px for the CSS `font` (including letter-spacing). */
export function measureText(text: string, font: string, letterSpacing = 0): number {
  canvas ??= document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return text.length * 8;
  ctx.font = font;
  return ctx.measureText(text).width + letterSpacing * text.length;
}

/**
 * Truncates a string in the middle like Telegram iOS: “VERY SECRET W…DOCUMENT.pdf”.
 * The head and the tail are kept in equal parts.
 */
export function truncateMiddle(text: string, maxWidth: number, measure: (s: string) => number): string {
  if (measure(text) <= maxWidth) return text;
  const ellipsis = '…';
  let lo = 0;
  let hi = text.length;
  let best = ellipsis;
  while (lo <= hi) {
    const keep = Math.floor((lo + hi) / 2);
    const head = Math.ceil(keep / 2);
    const candidate = text.slice(0, head).trimEnd() + ellipsis + text.slice(text.length - (keep - head)).trimStart();
    if (measure(candidate) <= maxWidth) {
      best = candidate;
      lo = keep + 1;
    } else {
      hi = keep - 1;
    }
  }
  return best;
}
