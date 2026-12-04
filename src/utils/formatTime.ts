const pad = (n: number) => String(n).padStart(2, '0');

/** 24-hour HH:mm, as in the reference. */
export function formatTime(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return `${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

/** Date separator label: Today / Yesterday / date. */
export function formatDayLabel(date: Date | string, now: Date = new Date()): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  const startOf = (x: Date) => new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime();
  const diffDays = Math.round((startOf(now) - startOf(d)) / 86_400_000);
  if (diffDays === 0) return 'Today';
  if (diffDays === 1) return 'Yesterday';
  return d.toLocaleDateString('en-US', { month: 'long', day: 'numeric' });
}

/** File date in the profile: “Dec 4, 2026 at 09:41”. */
export function formatFileDate(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  const day = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  return `${day} at ${formatTime(d)}`;
}
