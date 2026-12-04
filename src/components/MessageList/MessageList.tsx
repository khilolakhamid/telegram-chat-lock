import { DateSeparator } from '@/components/DateSeparator/DateSeparator';
import { DocumentMessage } from '@/components/DocumentMessage/DocumentMessage';
import { TextMessage } from '@/components/TextMessage/TextMessage';
import { useStickToBottom } from '@/hooks/useStickToBottom';
import type { Message } from '@/types/chat';
import { formatDayLabel } from '@/utils/formatTime';
import { getGroupPosition } from '@/utils/groupMessages';
import styles from './MessageList.module.css';

interface MessageListProps {
  messages: Message[];
  /** “Today” for the date separators; fixed to keep the render reproducible */
  now?: Date;
}

export function MessageList({ messages, now }: MessageListProps) {
  const scrollRef = useStickToBottom<HTMLDivElement>(messages.length);
  const dayLabel = messages.length ? formatDayLabel(messages[0].sentAt, now) : null;

  return (
    <div ref={scrollRef} className={styles.scroll}>
      <div className={styles.list} role="log" aria-live="polite">
        {dayLabel && <DateSeparator label={dayLabel} />}
        {messages.map((message, index) => {
          const position = getGroupPosition(messages, index);
          return message.kind === 'text' ? (
            <TextMessage key={message.id} message={message} position={position} />
          ) : (
            <DocumentMessage key={message.id} message={message} position={position} />
          );
        })}
      </div>
    </div>
  );
}
