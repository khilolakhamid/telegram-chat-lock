import { Avatar } from '@/components/Avatar/Avatar';
import { GlassSurface } from '@/components/GlassSurface/GlassSurface';
import { BackIcon } from '@/components/icons';
import type { ChatPeer } from '@/types/chat';
import styles from './ChatHeader.module.css';

interface ChatHeaderProps {
  peer: ChatPeer;
  onBack?: () => void;
  onOpenProfile?: () => void;
}

/** Chat header: back button, name/status pill and avatar. */
export function ChatHeader({ peer, onBack, onOpenProfile }: ChatHeaderProps) {
  return (
    <header className={styles.header}>
      <GlassSurface as="button" type="button" shape="circle" className={styles.back} onClick={onBack} aria-label="Back">
        <BackIcon className={styles.backIcon} />
      </GlassSurface>

      <GlassSurface as="button" type="button" className={styles.titlePill} onClick={onOpenProfile}>
        <span className={styles.titleRow}>
          <span className={styles.title}>{peer.title}</span>
          {peer.emojiStatusUrl && <img className={styles.emojiStatus} src={peer.emojiStatusUrl} alt="" />}
        </span>
        <span className={styles.status}>{peer.status}</span>
      </GlassSurface>

      <GlassSurface
        as="button"
        type="button"
        shape="circle"
        className={styles.avatarButton}
        onClick={onOpenProfile}
        aria-label={`${peer.title} profile`}
      >
        <Avatar src={peer.avatarUrl} initials={peer.title.charAt(0)} alt="" size={38} zoom={1.25} offsetY={1.6} />
      </GlassSurface>
    </header>
  );
}
