import type { ReactNode } from 'react';
import { BubbleTailIcon } from '@/components/icons';
import type { GroupPosition, MessageDirection } from '@/types/chat';
import { cn } from '@/utils/classNames';
import styles from './MessageBubble.module.css';

interface MessageBubbleProps {
  direction: MessageDirection;
  position: GroupPosition;
  className?: string;
  children: ReactNode;
}

/** Message bubble: corner radii depend on the group position; the last one gets a tail. */
export function MessageBubble({ direction, position, className, children }: MessageBubbleProps) {
  const hasTail = position === 'last' || position === 'single';
  const startsGroup = position === 'first' || position === 'single';

  return (
    <div className={cn(styles.row, styles[direction], startsGroup && styles.groupStart)}>
      <div className={cn(styles.bubble, styles[direction], styles[position], className)}>
        {children}
        {hasTail && <BubbleTailIcon className={styles.tail} />}
      </div>
    </div>
  );
}
