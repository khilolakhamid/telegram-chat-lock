import type { ComponentType, Ref, SVGProps } from 'react';
import { BellSlashIcon, MoreIcon, PhoneIcon, SearchIcon, VideoIcon } from '@/components/icons';
import { cn } from '@/utils/classNames';
import styles from './ProfileActions.module.css';

interface Action {
  id: string;
  label: string;
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
  /** Icon size, pt */
  size: [number, number];
}

const ACTIONS: Action[] = [
  { id: 'call', label: 'call', Icon: PhoneIcon, size: [20, 20] },
  { id: 'video', label: 'video', Icon: VideoIcon, size: [25, 16] },
  { id: 'unmute', label: 'unmute', Icon: BellSlashIcon, size: [19.6, 22.6] },
  { id: 'search', label: 'search', Icon: SearchIcon, size: [20.67, 20.67] },
  { id: 'more', label: 'more', Icon: MoreIcon, size: [21, 5.73] },
];

/** Profile action row: call · video · unmute · search · more. */
interface ProfileActionsProps {
  onAction?: (id: string) => void;
  /** Button whose menu is open; the other buttons are dimmed */
  activeId?: string | null;
  moreRef?: Ref<HTMLButtonElement>;
}

export function ProfileActions({ onAction, activeId, moreRef }: ProfileActionsProps) {
  return (
    <div className={styles.row}>
      {ACTIONS.map(({ id, label, Icon, size: [w, h] }) => (
        <button
          key={id}
          ref={id === 'more' ? moreRef : undefined}
          type="button"
          className={cn(styles.tile, activeId && activeId !== id && styles.dimmed)}
          aria-expanded={id === 'more' ? activeId === 'more' : undefined}
          onClick={() => onAction?.(id)}
        >
          <span className={styles.iconSlot}>
            <Icon style={{ width: w, height: h }} />
          </span>
          <span className={styles.label}>{label}</span>
        </button>
      ))}
    </div>
  );
}
