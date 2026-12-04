import { StatusIndicatorsIcon, StatusTimeIcon } from '@/components/icons';
import { cn } from '@/utils/classNames';
import styles from './StatusBar.module.css';

/** Static iPhone mockup status bar: 9:41, cellular, Wi‑Fi, battery. */
export function StatusBar({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
  return (
    <div className={cn(styles.statusBar, tone === 'light' && styles.light)} role="presentation">
      <StatusTimeIcon className={styles.time} />
      <StatusIndicatorsIcon className={styles.indicators} />
    </div>
  );
}
