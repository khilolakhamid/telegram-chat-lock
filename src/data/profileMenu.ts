import type { ContextMenuItem } from '@/components/ContextMenu/ContextMenu';
import {
  BlockHandIcon,
  ClearMessagesIcon,
  GiftIcon,
  KeyIcon,
  LockIcon,
  ReportIcon,
  TimerIcon,
  WallpaperIcon,
} from '@/components/icons';

/** Items of the profile “more” menu. */
export const profileMoreMenu: ContextMenuItem[] = [
  { id: 'wallpaper', label: 'Change Wallpaper', Icon: WallpaperIcon, iconSize: 25.5 },
  { id: 'passcode', label: 'Chat Passcode', Icon: KeyIcon, iconSize: 23 },
  { id: 'secret-chat', label: 'Start Secret Chat', Icon: LockIcon, iconSize: 22.5 },
  { id: 'gift', label: 'Send a Gift', Icon: GiftIcon, iconSize: 24 },
  { id: 'auto-delete', label: 'Enable Auto-Delete', Icon: TimerIcon, iconSize: 20.7, separatorBefore: true },
  { id: 'report', label: 'Report', Icon: ReportIcon, iconSize: 22.1 },
  { id: 'clear', label: 'Clear Messages', Icon: ClearMessagesIcon, iconSize: 25 },
  { id: 'block', label: 'Block User', Icon: BlockHandIcon, iconSize: 21.8, destructive: true },
];
