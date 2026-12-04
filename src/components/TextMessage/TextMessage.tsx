import { Fragment, useMemo } from 'react';
import { AnimatedEmoji } from '@/components/AnimatedEmoji/AnimatedEmoji';
import { MessageBubble } from '@/components/MessageBubble/MessageBubble';
import { MessageMeta } from '@/components/MessageMeta/MessageMeta';
import { customEmoji } from '@/data/customEmoji';
import type { GroupPosition, TextMessage as TextMessageModel } from '@/types/chat';
import { cn } from '@/utils/classNames';
import { parseRichText } from '@/utils/parseRichText';
import styles from './TextMessage.module.css';

interface TextMessageProps {
  message: TextMessageModel;
  position: GroupPosition;
}

/** Animated emoji when its file is available, otherwise the plain Unicode emoji. */
function EmojiToken({ id }: { id: string }) {
  const { src, label } = customEmoji[id];
  return src ? <AnimatedEmoji src={src} label={label} /> : <>{label}</>;
}

export function TextMessage({ message, position }: TextMessageProps) {
  const tokens = useMemo(() => parseRichText(message.text, (id) => id in customEmoji), [message.text]);

  return (
    <MessageBubble direction={message.direction} position={position}>
      <div className={styles.content}>
        <p className={styles.text}>
          {tokens.map((token, i) =>
            token.type === 'text' ? (
              <Fragment key={i}>{token.value}</Fragment>
            ) : (
              <EmojiToken key={i} id={token.id} />
            ),
          )}
          {/* reserves room for the timestamp on the last line */}
          <span className={cn(styles.metaSpacer, styles[message.direction])} aria-hidden="true" />
        </p>
        <MessageMeta
          className={styles.meta}
          sentAt={message.sentAt}
          direction={message.direction}
          read={message.read}
        />
      </div>
    </MessageBubble>
  );
}
