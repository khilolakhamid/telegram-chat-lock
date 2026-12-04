import { ChatBackground } from '@/components/ChatBackground/ChatBackground';
import { ChatHeader } from '@/components/ChatHeader/ChatHeader';
import { Composer } from '@/components/Composer/Composer';
import { MessageList } from '@/components/MessageList/MessageList';
import { ProgressiveBlur } from '@/components/ProgressiveBlur/ProgressiveBlur';
import { StatusBar } from '@/components/StatusBar/StatusBar';
import { peer } from '@/data/chat';
import type { Message } from '@/types/chat';
import styles from './ChatPage.module.css';

const REFERENCE_TODAY = new Date('2026-12-04T09:41:00');

interface ChatPageProps {
  messages: Message[];
  onSend: (text: string) => void;
  onOpenProfile: () => void;
  onBack: () => void;
}

export function ChatPage({ messages, onSend, onOpenProfile, onBack }: ChatPageProps) {

  return (
    <main className={styles.page}>
      <ChatBackground />
      <MessageList messages={messages} now={REFERENCE_TODAY} />
      <ProgressiveBlur edge="top" height={173} />
      <ProgressiveBlur edge="bottom" height={72} />
      <StatusBar />
      <ChatHeader peer={peer} onOpenProfile={onOpenProfile} onBack={onBack} />
      <Composer onSend={onSend} />
    </main>
  );
}
