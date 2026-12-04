import documentPreview from '@/assets/images/document-preview.png';
import secretDocument from '@/assets/documents/VERY_SECRET_WORK_DOCUMENT.pdf';
import { telegramAsset } from '@/data/telegramAssets';
import type { ChatPeer, Message } from '@/types/chat';

export const peer: ChatPeer = {
  id: 'boss',
  title: 'BOSS',
  status: 'online',
  avatarUrl: telegramAsset('avatar.png'),
  emojiStatusUrl: telegramAsset('emoji-status.svg'),
  level: 3,
};

export const initialMessages: Message[] = [
  {
    id: 'm1',
    kind: 'text',
    direction: 'incoming',
    sentAt: '2026-12-04T09:41:00',
    text: 'Hey! :emoji-hey:\n\nTHIS IS A VERY SECRET WORK DOCUMENT!\n\nMake sure that unauthorized people don’t have access to it! :emoji-shush:',
  },
  {
    id: 'm2',
    kind: 'document',
    direction: 'incoming',
    sentAt: '2026-12-04T09:41:00',
    fileName: 'VERY SECRET WORK DOCUMENT.pdf',
    fileSizeBytes: 2_286_658,
    fileUrl: secretDocument,
    previewUrl: documentPreview,
  },
];
