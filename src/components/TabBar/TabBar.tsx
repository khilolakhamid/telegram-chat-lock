import type { ComponentType, SVGProps } from 'react';
import { Avatar } from '@/components/Avatar/Avatar';
import { GlassSurface } from '@/components/GlassSurface/GlassSurface';
import { CallsTabIcon, ChatsTabIcon, ContactsTabIcon } from '@/components/icons';
import { cn } from '@/utils/classNames';
import styles from './TabBar.module.css';

export type TabId = 'contacts' | 'calls' | 'chats' | 'settings';

const ICON_TABS: Array<{ id: TabId; label: string; Icon: ComponentType<SVGProps<SVGSVGElement>>; size: [number, number] }> = [
  { id: 'contacts', label: 'Contacts', Icon: ContactsTabIcon, size: [23.8, 23.8] },
  { id: 'calls', label: 'Calls', Icon: CallsTabIcon, size: [23.8, 23.8] },
  { id: 'chats', label: 'Chats', Icon: ChatsTabIcon, size: [27.4, 24.6] },
];

interface TabBarProps {
  active: TabId;
  avatarUrl?: string;
  /** Shown when there is no avatar image */
  avatarInitials: string;
  onSelect?: (id: TabId) => void;
}

/** iOS 26 tab bar: a glass capsule with the selected tab highlighted. */
export function TabBar({ active, avatarUrl, avatarInitials, onSelect }: TabBarProps) {
  return (
    <nav className={styles.wrap} aria-label="Tabs">
      <GlassSurface className={styles.bar}>
        {ICON_TABS.map(({ id, label, Icon, size: [w, h] }) => (
          <button
            key={id}
            type="button"
            className={cn(styles.tab, active === id && styles.active)}
            aria-current={active === id ? 'page' : undefined}
            onClick={() => onSelect?.(id)}
          >
            <span className={styles.iconSlot}>
              <Icon style={{ width: w, height: h }} />
            </span>
            <span className={styles.label}>{label}</span>
          </button>
        ))}
        <button
          type="button"
          className={cn(styles.tab, active === 'settings' && styles.active)}
          onClick={() => onSelect?.('settings')}
        >
          <span className={styles.iconSlot}>
            <Avatar src={avatarUrl} initials={avatarInitials} alt="" size={26} />
          </span>
          <span className={styles.label}>Settings</span>
        </button>
      </GlassSurface>
    </nav>
  );
}
