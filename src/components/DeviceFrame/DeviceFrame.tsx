import type { CSSProperties, ReactNode } from 'react';
import { useFitScale } from '@/hooks/useFitScale';
import styles from './DeviceFrame.module.css';

const SCREEN = { width: 393, height: 852 };

/**
 * Full screen on phones. On desktop the 393×852 pt screen is centred
 * and scaled to fit the window height.
 */
export function DeviceFrame({ children }: { children: ReactNode }) {
  const scale = useFitScale(SCREEN.width, SCREEN.height, 48);
  return (
    <div className={styles.viewport}>
      <div className={styles.screen} style={{ '--fit-scale': scale } as CSSProperties}>
        {children}
      </div>
    </div>
  );
}
