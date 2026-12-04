import { cn } from '@/utils/classNames';
import styles from './ProgressiveBlur.module.css';

interface ProgressiveBlurProps {
  edge: 'top' | 'bottom';
  height: number;
}

/** Progressive blur of the content under the header and the composer (iOS 26). */
export function ProgressiveBlur({ edge, height }: ProgressiveBlurProps) {
  return (
    <div className={cn(styles.blur, styles[edge])} style={{ height }} aria-hidden="true">
      <div className={styles.layerSoft} />
      <div className={styles.layerStrong} />
    </div>
  );
}
