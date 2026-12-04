import { cn } from '@/utils/classNames';
import styles from './PasscodeDots.module.css';

interface PasscodeDotsProps {
  length: number;
  filled: number;
  /** Play the “shake” animation (wrong passcode) */
  shake?: boolean;
  tone?: 'dark' | 'light';
}

/** Passcode progress indicator: empty and filled circles. */
export function PasscodeDots({ length, filled, shake, tone = 'dark' }: PasscodeDotsProps) {
  return (
    <div
      className={cn(styles.dots, shake && styles.shake, tone === 'light' && styles.light)}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={length}
      aria-valuenow={filled}
      aria-label={`${filled} of ${length} digits entered`}
    >
      {Array.from({ length }, (_, i) => (
        <span key={i} className={cn(styles.dot, i < filled && styles.filled)} />
      ))}
    </div>
  );
}
