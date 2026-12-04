import { Fragment, useEffect, useRef, type ComponentType, type CSSProperties, type RefObject, type SVGProps } from 'react';
import { cn } from '@/utils/classNames';
import styles from './ContextMenu.module.css';

export interface ContextMenuItem {
  id: string;
  label: string;
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
  /** Icon size, pt (SF Symbols differ in optical size) */
  iconSize: number;
  destructive?: boolean;
  /** Draw a separator above the item */
  separatorBefore?: boolean;
}

interface ContextMenuProps {
  items: ContextMenuItem[];
  style?: CSSProperties;
  /** Button that opened the menu: clicks on it do not count as outside clicks */
  anchorRef?: RefObject<HTMLElement | null>;
  onSelect: (id: string) => void;
  onClose: () => void;
}

/** iOS 26 (Liquid Glass) pop-up menu. Closes on an outside click or Escape. */
export function ContextMenu({ items, style, anchorRef, onSelect, onClose }: ContextMenuProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (ref.current?.contains(target) || anchorRef?.current?.contains(target)) return;
      onClose();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('pointerdown', onPointerDown, true);
    document.addEventListener('keydown', onKeyDown);
    ref.current?.querySelector<HTMLButtonElement>('button')?.focus({ preventScroll: true });
    return () => {
      document.removeEventListener('pointerdown', onPointerDown, true);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose, anchorRef]);

  return (
    <div ref={ref} className={styles.menu} style={style} role="menu">
      {items.map(({ id, label, Icon, iconSize, destructive, separatorBefore }) => (
        <Fragment key={id}>
          {separatorBefore && <div className={styles.separator} role="separator" />}
          <button
            type="button"
            role="menuitem"
            className={cn(styles.item, destructive && styles.destructive)}
            onClick={() => onSelect(id)}
          >
            <span className={styles.iconSlot}>
              <Icon style={{ width: iconSize, height: iconSize }} />
            </span>
            <span className={styles.label}>{label}</span>
          </button>
        </Fragment>
      ))}
    </div>
  );
}
