import { MessageBubble } from '@/components/MessageBubble/MessageBubble';
import { MessageMeta } from '@/components/MessageMeta/MessageMeta';
import type { DocumentMessage as DocumentMessageModel, GroupPosition } from '@/types/chat';
import { formatFileSize } from '@/utils/formatFileSize';
import styles from './DocumentMessage.module.css';

interface DocumentMessageProps {
  message: DocumentMessageModel;
  position: GroupPosition;
}

export function DocumentMessage({ message, position }: DocumentMessageProps) {
  return (
    <MessageBubble direction={message.direction} position={position}>
      <a className={styles.document} href={message.fileUrl} target="_blank" rel="noreferrer noopener">
        <span className={styles.preview}>
          <img className={styles.previewImage} src={message.previewUrl} alt="" draggable={false} />
        </span>
        <span className={styles.info}>
          <span className={styles.name}>{message.fileName}</span>
          <span className={styles.size}>{formatFileSize(message.fileSizeBytes)}</span>
        </span>
        <MessageMeta
          className={styles.meta}
          sentAt={message.sentAt}
          direction={message.direction}
          read={message.read}
        />
      </a>
    </MessageBubble>
  );
}
