import { cn } from '@/utils/classNames';
import styles from './Avatar.module.css';

interface AvatarProps {
  /** Image URL; without it the initials are shown on a gradient */
  src?: string;
  alt: string;
  /** Fallback text when there is no image (usually the first letter of the name) */
  initials?: string;
  size?: number;
  /** Zoom of the image inside the circle (center crop) */
  zoom?: number;
  /** Vertical shift of the image, px (before zoom) */
  offsetY?: number;
  className?: string;
}

export function Avatar({ src, alt, initials = '', size = 38, zoom = 1, offsetY = 0, className }: AvatarProps) {
  return (
    <span className={cn(styles.avatar, !src && styles.placeholder, className)} style={{ width: size, height: size }}>
      {src ? (
        <img
          className={styles.image}
          src={src}
          alt={alt}
          width={size}
          height={size}
          style={zoom !== 1 || offsetY ? { transform: `scale(${zoom}) translateY(${offsetY}px)` } : undefined}
          draggable={false}
        />
      ) : (
        <span className={styles.initials} style={{ fontSize: size * 0.42 }} role={alt ? 'img' : undefined} aria-label={alt || undefined}>
          {initials.toUpperCase()}
        </span>
      )}
    </span>
  );
}
