import { useCallback, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { ContextMenu } from '@/components/ContextMenu/ContextMenu';
import { GlassSurface } from '@/components/GlassSurface/GlassSurface';
import { BackIcon } from '@/components/icons';
import { ProfileActions } from '@/components/ProfileActions/ProfileActions';
import { ProfileHero } from '@/components/ProfileHero/ProfileHero';
import { SharedFileRow } from '@/components/SharedFileRow/SharedFileRow';
import { StatusBar } from '@/components/StatusBar/StatusBar';
import { profileMoreMenu } from '@/data/profileMenu';
import type { ChatPeer, DocumentMessage } from '@/types/chat';
import styles from './ProfilePage.module.css';

interface ProfilePageProps {
  peer: ChatPeer;
  files: DocumentMessage[];
  onBack: () => void;
  /** Called with the id of the selected “more” menu item */
  onMenuSelect?: (id: string) => void;
}

/** Contact profile (opened by tapping the name in the chat header). */
/** Gap between the “more” button and the menu, pt. */
const MENU_GAP = 6.33;

export function ProfilePage({ peer, files, onBack, onMenuSelect }: ProfilePageProps) {
  const pageRef = useRef<HTMLElement>(null);
  const moreRef = useRef<HTMLButtonElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuStyle, setMenuStyle] = useState<CSSProperties>();
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  // The menu is anchored below the “more” button, aligned to its right edge.
  // On desktop the screen is scaled (transform: scale), so viewport
  // coordinates are converted back to layout points.
  useLayoutEffect(() => {
    if (!menuOpen) return;
    const pageEl = pageRef.current;
    const anchorEl = moreRef.current;
    if (!pageEl || !anchorEl) return;
    const page = pageEl.getBoundingClientRect();
    const anchor = anchorEl.getBoundingClientRect();
    const scale = page.width / pageEl.offsetWidth || 1;
    setMenuStyle({
      top: (anchor.bottom - page.top) / scale + MENU_GAP,
      right: (page.right - anchor.right) / scale,
    });
  }, [menuOpen]);

  return (
    <main ref={pageRef} className={styles.page}>
      <StatusBar />

      <nav className={styles.nav}>
        <GlassSurface as="button" type="button" shape="circle" className={styles.back} onClick={onBack} aria-label="Back">
          <BackIcon className={styles.backIcon} />
        </GlassSurface>
        <GlassSurface as="button" type="button" className={styles.edit}>
          Edit
        </GlassSurface>
      </nav>

      <div className={styles.scroll}>
        <ProfileHero peer={peer} />
        <ProfileActions
          activeId={menuOpen ? 'more' : null}
          moreRef={moreRef}
          onAction={(id) => id === 'more' && setMenuOpen((open) => !open)}
        />

        <div className={styles.tabs}>
          <GlassSurface as="button" type="button" className={styles.tab} aria-pressed="true">
            Files
          </GlassSurface>
        </div>

        <div className={styles.files}>
          {files.map((file) => (
            <SharedFileRow key={file.id} file={file} />
          ))}
        </div>
      </div>

      {menuOpen && menuStyle && (
        <ContextMenu
          items={profileMoreMenu}
          style={menuStyle}
          anchorRef={moreRef}
          onSelect={(id) => {
            closeMenu();
            onMenuSelect?.(id);
          }}
          onClose={closeMenu}
        />
      )}
    </main>
  );
}
