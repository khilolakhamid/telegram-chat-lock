const UNITS = ['B', 'KB', 'MB', 'GB', 'TB'] as const;

/**
 * Formats a file size like Telegram iOS: binary units,
 * one truncated decimal with a comma (2 286 658 B → “2,1 MB”).
 */
export function formatFileSize(bytes: number, locale = 'ru-RU'): string {
  if (!Number.isFinite(bytes) || bytes < 0) return '';
  let value = bytes;
  let unit = 0;
  while (value >= 1024 && unit < UNITS.length - 1) {
    value /= 1024;
    unit += 1;
  }
  const truncated = unit === 0 ? value : Math.floor(value * 10) / 10;
  const formatted = new Intl.NumberFormat(locale, { maximumFractionDigits: 1 }).format(truncated);
  return `${formatted} ${UNITS[unit]}`;
}
