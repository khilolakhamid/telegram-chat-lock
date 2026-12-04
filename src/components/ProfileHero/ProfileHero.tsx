import { Avatar } from '@/components/Avatar/Avatar';
import { LevelBadgeIcon } from '@/components/icons';
import type { ChatPeer } from '@/types/chat';
import styles from './ProfileHero.module.css';

/** Profile header: avatar, name with emoji status, level badge and status. */
export function ProfileHero({ peer }: { peer: ChatPeer }) {
  return (
    <section className={styles.hero}>
      <Avatar src={peer.avatarUrl} initials={peer.title.charAt(0)} alt={peer.title} size={100} />
      <h1 className={styles.name}>
        {peer.title}
        {peer.emojiStatusUrl && <img className={styles.emojiStatus} src={peer.emojiStatusUrl} alt="" />}
      </h1>
      <p className={styles.status}>
        {peer.level !== undefined && (
          <LevelBadgeIcon className={styles.level} role="img" aria-label={`Level ${peer.level}`} />
        )}
        {peer.status}
      </p>
    </section>
  );
}
