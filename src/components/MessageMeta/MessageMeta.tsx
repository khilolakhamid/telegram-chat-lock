import { ReadChecksIcon } from '@/components/icons';
import type { MessageDirection } from '@/types/chat';
import { cn } from '@/utils/classNames';
import { formatTime } from '@/utils/formatTime';
import styles from './MessageMeta.module.css';

interface MessageMetaProps {
  sentAt: string;
  direction: MessageDirection;
  read?: boolean;
  className?: string;
}

/** Send time (plus read checks for outgoing messages). */
export function MessageMeta({ sentAt, direction, read, className }: MessageMetaProps) {
  return (
    <span className={cn(styles.meta, styles[direction], className)}>
      <time dateTime={sentAt}>{formatTime(sentAt)}</time>
      {direction === 'outgoing' && <ReadChecksIcon className={cn(styles.checks, read && styles.read)} />}
    </span>
  );
}
