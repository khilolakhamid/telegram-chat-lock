import type { CSSProperties } from 'react';
import { useLottieAnimation } from '@/hooks/useLottieAnimation';
import { cn } from '@/utils/classNames';
import styles from './AnimatedSticker.module.css';

interface AnimatedStickerProps {
  /** `.tgs` URL; without it an empty box of the same size keeps the layout */
  src?: string;
  /** Side of the square, pt */
  size: number;
  label?: string;
  loop?: boolean;
  className?: string;
  style?: CSSProperties;
}

/** Large animated sticker (TGS → lottie-web). Hidden if the file fails to load. */
export function AnimatedSticker({ src, size, label, loop = true, className, style }: AnimatedStickerProps) {
  const { containerRef, status } = useLottieAnimation<HTMLDivElement>(src, { loop });
  if (status === 'error') return null;

  return (
    <div
      ref={containerRef}
      className={cn(styles.sticker, status === 'loading' && styles.loading, className)}
      style={{ width: size, height: size, ...style }}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    />
  );
}
