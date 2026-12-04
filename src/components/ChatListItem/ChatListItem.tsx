import { Avatar } from '@/components/Avatar/Avatar';
import { Spoiler } from '@/components/Spoiler/Spoiler';
import { customEmoji } from '@/data/customEmoji';
import type { ChatPeer, Message } from '@/types/chat';
import { formatTime } from '@/utils/formatTime';
import { stripEmojiTokens } from '@/utils/parseRichText';
import styles from './ChatListItem.module.css';

interface ChatListItemProps {
  peer: ChatPeer;
  lastMessage?: Message;
  onOpen: () => void;
  /** The chat is passcode-protected: hide the last message behind a spoiler */
  hidePreview?: boolean;
}

const previewOf = (message?: Message) =>
  !message ? '' : message.kind === 'document'
      ? message.fileName
      : stripEmojiTokens(message.text, (id) => customEmoji[id]?.label).replace(/\s+/g, ' ');

/** Chat list row: avatar, name with emoji status, time and last message. */
export function ChatListItem({ peer, lastMessage, onOpen, hidePreview = false }: ChatListItemProps) {
  return (
    <button type="button" className={styles.item} onClick={onOpen}>
      <Avatar src={peer.avatarUrl} initials={peer.title.charAt(0)} alt="" size={60} />
      <span className={styles.body}>
        <span className={styles.top}>
          <span className={styles.name}>
            {peer.title}
            {peer.emojiStatusUrl && <img className={styles.emojiStatus} src={peer.emojiStatusUrl} alt="" />}
          </span>
          {lastMessage && (
            <time className={styles.time} dateTime={lastMessage.sentAt}>
              {formatTime(lastMessage.sentAt)}
            </time>
          )}
        </span>
        {hidePreview ? (
          <Spoiler className={styles.previewSpoiler} text={previewOf(lastMessage)} />
        ) : (
          <span className={styles.preview}>{previewOf(lastMessage)}</span>
        )}
      </span>
    </button>
  );
}
