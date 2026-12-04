import { useCallback, useState } from 'react';
import type { Message } from '@/types/chat';

/** Local conversation state: the message list and sending new text messages. */
export function useChat(initial: Message[]) {
  const [messages, setMessages] = useState<Message[]>(initial);

  const sendText = useCallback((text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setMessages((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        kind: 'text',
        direction: 'outgoing',
        sentAt: new Date().toISOString(),
        text: trimmed,
        read: false,
      },
    ]);
  }, []);

  return { messages, sendText };
}
