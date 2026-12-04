export type MessageDirection = 'incoming' | 'outgoing';

interface BaseMessage {
  id: string;
  direction: MessageDirection;
  /** ISO date without offset, interpreted in the device’s local time */
  sentAt: string;
  read?: boolean;
}

export interface TextMessage extends BaseMessage {
  kind: 'text';
  /** May contain animated emoji as `:id:` tokens from `data/customEmoji.ts` */
  text: string;
}

export interface DocumentMessage extends BaseMessage {
  kind: 'document';
  fileName: string;
  fileSizeBytes: number;
  fileUrl: string;
  previewUrl: string;
}

export type Message = TextMessage | DocumentMessage;

export interface ChatPeer {
  id: string;
  title: string;
  status: string;
  avatarUrl?: string;
  emojiStatusUrl?: string;
  /** Profile level (badge next to the status) */
  level?: number;
}

/** Position of a message within a run of consecutive messages from the same sender */
export type GroupPosition = 'single' | 'first' | 'middle' | 'last';
