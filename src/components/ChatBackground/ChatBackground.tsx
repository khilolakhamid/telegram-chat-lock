import { telegramAsset } from '@/data/telegramAssets';
import styles from './ChatBackground.module.css';

/** Chat wallpaper: optional local image over a gradient fallback. */
const wallpaper = telegramAsset('wallpaper.svg');

export function ChatBackground() {
  return (
    <div className={styles.background} aria-hidden="true">
      {wallpaper && <img className={styles.wallpaper} src={wallpaper} alt="" draggable={false} />}
    </div>
  );
}
