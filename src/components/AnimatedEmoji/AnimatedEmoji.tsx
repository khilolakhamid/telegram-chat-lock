import { useLottieAnimation } from '@/hooks/useLottieAnimation';
import { cn } from '@/utils/classNames';
import styles from './AnimatedEmoji.module.css';

interface AnimatedEmojiProps {
  /** `.tgs` URL */
  src: string;
  /** Unicode equivalent, read by screen readers */
  label: string;
  className?: string;
}

/**
 * Animated custom emoji (TGS → lottie-web). While loading the slot is reserved
 * but empty; if loading fails the emoji is not rendered at all.
 */
export function AnimatedEmoji({ src, label, className }: AnimatedEmojiProps) {
  const { containerRef, status } = useLottieAnimation<HTMLSpanElement>(src);
  if (status === 'error') return null;

  return (
    <span
      ref={containerRef}
      className={cn(styles.emoji, status === 'loading' && styles.loading, className)}
      role="img"
      aria-label={label}
    />
  );
}
