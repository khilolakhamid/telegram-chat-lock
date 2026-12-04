import { ChatListItem } from '@/components/ChatListItem/ChatListItem';
import { GlassSurface } from '@/components/GlassSurface/GlassSurface';
import { ComposeIcon, NewStoryIcon } from '@/components/icons';
import { StatusBar } from '@/components/StatusBar/StatusBar';
import { TabBar } from '@/components/TabBar/TabBar';
import type { ChatPeer, Message } from '@/types/chat';
import styles from './ChatListPage.module.css';

interface ChatListPageProps {
  peer: ChatPeer;
  lastMessage?: Message;
  onOpenChat: () => void;
  /** A chat passcode is set: hide the message preview behind a spoiler */
  locked?: boolean;
}

/** Home screen: chat list and tab bar. */
export function ChatListPage({ peer, lastMessage, onOpenChat, locked = false }: ChatListPageProps) {
  return (
    <main className={styles.page}>
      <StatusBar />

      <header className={styles.header}>
        <GlassSurface as="button" type="button" className={styles.edit}>
          Edit
        </GlassSurface>
        <h1 className={styles.title}>Chats</h1>
        <GlassSurface as="button" type="button" shape="circle" className={styles.story} aria-label="New story">
          <NewStoryIcon className={styles.storyIcon} />
        </GlassSurface>
        <button type="button" className={styles.compose} aria-label="New message">
          <ComposeIcon className={styles.composeIcon} />
        </button>
      </header>

      <div className={styles.list}>
        <ChatListItem peer={peer} lastMessage={lastMessage} onOpen={onOpenChat} hidePreview={locked} />
      </div>

      <TabBar active="chats" avatarUrl={peer.avatarUrl} avatarInitials={peer.title.charAt(0)} />
    </main>
  );
}
