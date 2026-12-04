import { localAsset } from '@/data/localAssets';
import styles from './ChatBackground.module.css';

/** Chat wallpaper: optional local image over a gradient fallback. */
const wallpaper = localAsset('wallpaper.svg');

export function ChatBackground() {
  return (
    <div className={styles.background} aria-hidden="true">
      {wallpaper && <img className={styles.wallpaper} src={wallpaper} alt="" draggable={false} />}
    </div>
  );
}
